import re, subprocess
W = '/home/claude/helleroid.space/world/'
s = open(W + 'index.html').read()
mod = re.findall(r'<script type="module">(.*?)</script>', s, re.S)[-1]
mod += re.findall(r'<script type="module">(.*?)</script>', open(W + 'outside/index.html').read(), re.S)[-1]   # the harbour uses the same bundle
mod += re.findall(r'<script type="module">(.*?)</script>', open(W + 'darkness/index.html').read(), re.S)[-1]   # so does the darkness
mod += re.findall(r'<script type="module">(.*?)</script>', open(W + 'feld/index.html').read(), re.S)[-1]   # and the feld
mod += re.findall(r'<script type="module">(.*?)</script>', open(W + '../studio/index.html').read(), re.S)[-1]   # and the studio twin
names = sorted(set(re.findall(r'THREE\.([A-Za-z_][A-Za-z0-9_]*)', mod)))
entry = "export { " + ", ".join(names) + " } from '" + W + "lib/three.module.js';\n"
for n, f in [('EffectComposer', 'postprocessing/EffectComposer.js'), ('RenderPass', 'postprocessing/RenderPass.js'), ('UnrealBloomPass', 'postprocessing/UnrealBloomPass.js'), ('OutputPass', 'postprocessing/OutputPass.js'), ('ShaderPass', 'postprocessing/ShaderPass.js')]:
    entry += "export { %s } from '%slib/addons/%s';\n" % (n, W, f)
open('/home/claude/work/three-entry.js', 'w').write(entry)
subprocess.run(['/opt/npm-tools/node_modules/.bin/esbuild', '/home/claude/work/three-entry.js', '--bundle', '--minify', '--format=esm', '--legal-comments=inline', '--log-level=warning', '--outfile=' + W + 'lib/three.lite.js'], check=True)
print(len(names), 'three.js names bundled')
