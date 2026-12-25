# a trimmed three.js for studio/ (the twin needs skinned meshes, which the world bundle leaves out)
import re, subprocess
R = '/home/claude/helleroid.space/'
mod = re.findall(r'<script type="module">(.*?)</script>', open(R + 'studio/index.html').read(), re.S)[-1]
names = sorted(set(re.findall(r'THREE\.([A-Za-z_][A-Za-z0-9_]*)', mod)))
addons = {'EffectComposer': 'postprocessing/EffectComposer.js', 'RenderPass': 'postprocessing/RenderPass.js', 'UnrealBloomPass': 'postprocessing/UnrealBloomPass.js', 'OutputPass': 'postprocessing/OutputPass.js'}
entry = "export { " + ", ".join(n for n in names if n not in addons) + " } from '" + R + "world/lib/three.module.js';\n"
for n, f in addons.items(): entry += "export { %s } from '%sworld/lib/addons/%s';\n" % (n, R, f)
open('/home/claude/work/three-studio-entry.js', 'w').write(entry)
subprocess.run(['/opt/npm-tools/node_modules/.bin/esbuild', '/home/claude/work/three-studio-entry.js', '--bundle', '--minify', '--format=esm', '--legal-comments=inline', '--log-level=warning',
                '--alias:three=' + R + 'world/lib/three.module.js', '--outfile=' + R + 'studio/lib/three.studio.js'], check=True)
print(len(names), 'three.js names bundled for the studio')
