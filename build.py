from pathlib import Path
root = Path(__file__).resolve().parent
def read(name):
    return (root / name).read_text(encoding='utf8')
html = read('page.html').replace('/*planner*/',read('planner.js')).replace('{{sample}}',read('sample.txt').strip())
(root / 'index.html').write_text(html,encoding='utf8')
