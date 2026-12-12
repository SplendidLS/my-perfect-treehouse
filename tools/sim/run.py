"""Lässt den Testspieler (bot.js) im echten Spiel laufen und schreibt die Ökonomie-Kurve.
Aufruf: python3 run.py <repo> <minuten> <ausgabe.json>"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
REPO, MIN, OUT = sys.argv[1], float(sys.argv[2]), sys.argv[3]
THREE = os.environ.get('THREE', '/home/claude/tools/node_modules/three/build/three.min.js')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 800, 'height': 600})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        async def route(r):
            u = r.request.url
            if 'three.min.js' in u: await r.fulfill(path=THREE, content_type='application/javascript')
            elif u.startswith('http://local/'):
                f = os.path.join(REPO, u[13:].split('?')[0])
                if os.path.exists(f) and '/assets/' not in u: await r.fulfill(path=f)
                else: await r.fulfill(status=404)
            else: await r.abort()
        await pg.route('**/*', route)
        await pg.goto('http://local/index.html')
        await pg.wait_for_function('window.__tree', timeout=60000)
        await pg.add_script_tag(path=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bot.js'))
        res = await pg.evaluate('(m)=>window.__bot(m,{skipForest:true})', MIN)
        res['errors'] = errs[:10]
        json.dump(res, open(OUT, 'w'), indent=0)
        await b.close()
asyncio.run(main())
