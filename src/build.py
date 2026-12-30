# Puts the page together. python3 src/build.py writes en/index.html
import json,pathlib
D=pathlib.Path(__file__).resolve().parent;read=lambda n:(D/n).read_text(encoding='utf8')
page=read('page.html');script='{\n'+read('head.js').lstrip().lstrip('{').lstrip()+''.join(read(n) for n in('themes.js','faces.js','engine.js','app.js'))
for k,v in json.loads(read('numbers.json')).items():page=page.replace('@'+k+'@',v)      # results of the tests that the page quotes
page=page.replace('\n@SCRIPT@\n',script)
for k,v in json.loads(read('paths.json')).items():page=page.replace('@'+k.upper()+'@',v)  # the logo
out=D.parent/'en'/'index.html';out.write_text(page,encoding='utf8');print(out,len(page))
