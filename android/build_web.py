"""Fut lojën e web-it (../index.html) brenda aplikacionit Android: app/src/main/assets/www/index.html.
Përdor të njëjtin hap si TV-ja (make_base.py: Firebase brenda faqes, pa kontrollin e versionit të ri,
pa PWA), por e mban pamjen e telefonit. Nise sa herë ndryshon loja: python3 android/build_web.py"""
import os, shutil, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
repo = os.path.dirname(here)
www = os.path.join(here, 'app', 'src', 'main', 'assets', 'www')
os.makedirs(www, exist_ok=True)
tmp = os.path.join(www, 'index.html')
subprocess.run([sys.executable, os.path.join(repo, 'tv', 'make_base.py'), repo, '--web-layout', '--out=' + tmp], check=True, cwd=here)
s = open(tmp, encoding='utf-8').read()
js = open(os.path.join(here, 'android.js'), encoding='utf-8').read()
assert s.count('</body>') == 1
s = s.replace('</body>', '<script id="android">\n' + js + '</script>\n</body>')
open(tmp, 'w', encoding='utf-8').write(s)
shutil.copy(os.path.join(repo, 'icon-192.png'), os.path.join(www, 'icon.png'))
print('assets/www gati:', sorted(os.listdir(www)))
