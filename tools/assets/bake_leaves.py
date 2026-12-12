"""Fotografiert Blattbüschel eines Baum-Scans für den Atlas der Blattkarten.
Aufruf: python3 bake_leaves.py blaetter.glb '<shots json>' atlas.png <atlasgröße>
shots: [{c:[x,y,z], r:radius, yaw:winkel}, ...] (vier Stück, ergibt einen 2x2-Atlas)
Braucht Chromium und Playwright; three.js kommt aus node_modules."""
import asyncio, base64, io, json, os, sys
import numpy as np
from playwright.async_api import async_playwright
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
THREE = os.path.join(HERE, 'node_modules/three/build/three.min.js')
LOADER = os.path.join(HERE, 'node_modules/three/examples/js/loaders/GLTFLoader.js')
glb, shots, out, size = sys.argv[1], json.loads(sys.argv[2]), sys.argv[3], int(sys.argv[4])
TILE = 512  # gerendert wird groß, verkleinert wird danach (weiche Kanten)

PAGE = """<!DOCTYPE html><html><body><canvas id=c width=%d height=%d></canvas><script>%s</script><script>%s</script><script>
const T=THREE,r=new T.WebGLRenderer({canvas:document.getElementById('c'),alpha:true,antialias:false,preserveDrawingBuffer:true});
r.setClearColor(0,0);
window.bake=async(url,shots)=>{const g=await new Promise((ok,no)=>new T.GLTFLoader().load(url,ok,undefined,no));
 const s=new T.Scene();const mats=[];
 g.scene.traverse(o=>{if(!o.isMesh)return;const map=o.material.map;
  const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{map:{value:map},cen:{value:new T.Vector3()},rad:{value:1},view:{value:new T.Vector3()}},
   vertexShader:'varying vec2 vUv;varying vec3 vW;varying vec3 vN;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:'uniform sampler2D map;uniform vec3 cen;uniform float rad;uniform vec3 view;varying vec2 vUv;varying vec3 vW;varying vec3 vN;void main(){float d=distance(vW,cen)/rad;if(d>1.0)discard;vec4 t=texture2D(map,vUv);if(t.a<0.5)discard;float f=abs(dot(normalize(vN),view));float depth=clamp(dot(vW-cen,view)/rad*0.5+0.5,0.0,1.0);gl_FragColor=vec4(t.rgb*(0.62+0.25*f+0.28*depth),1.0);}'});
  o.material=m;mats.push(m);});
 s.add(g.scene);const out=[];
 for(const sh of shots){const c=new T.Vector3(...sh.c),dir=new T.Vector3(Math.sin(sh.yaw),0.25,Math.cos(sh.yaw)).normalize();
  for(const m of mats){m.uniforms.cen.value.copy(c);m.uniforms.rad.value=sh.r;m.uniforms.view.value.copy(dir);}
  const cam=new T.OrthographicCamera(-sh.r,sh.r,sh.r,-sh.r,sh.r*1.0,sh.r*5);cam.position.copy(c).addScaledVector(dir,sh.r*3);cam.lookAt(c);
  r.render(s,cam);out.push(r.domElement.toDataURL('image/png'));}
 return out;};
</script></body></html>"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'])
        pg = await b.new_page()
        page = os.path.join(os.path.dirname(os.path.abspath(glb)), '_bake.html')
        open(page, 'w').write(PAGE % (TILE, TILE, open(THREE).read(), open(LOADER).read()))
        await pg.goto('file://' + page)
        urls = await pg.evaluate('(s)=>bake(%s,s)' % json.dumps('file://' + os.path.abspath(glb)), shots)
        await b.close()
    half = size // 2
    atlas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    for i, u in enumerate(urls):
        im = Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
        # Farbe in durchsichtige Pixel ziehen, damit beim Verkleinern keine dunklen Ränder entstehen
        arr = np.asarray(im); m = arr[..., 3] > 0
        avg = tuple(int(v) for v in arr[m][:, :3].mean(0)) if m.any() else (60, 90, 40)
        bg = Image.new('RGBA', im.size, avg + (0,))
        bg.paste(im, (0, 0), im)
        rgb = bg.convert('RGB').resize((half, half), Image.LANCZOS)
        a = im.getchannel('A').resize((half, half), Image.LANCZOS)
        rgb.putalpha(a)
        atlas.paste(rgb, ((i % 2) * half, (i // 2) * half))
    atlas.save(out)
    print('Atlas', out, 'Deckung', round(float((np.asarray(atlas)[..., 3] > 128).mean()), 2))

asyncio.run(main())
