import json, os, sys

www = sys.argv[1] if len(sys.argv) > 1 else '.'
idx = json.load(open(os.path.join(www, 'idx.json'), encoding='utf-8'))
os.makedirs(os.path.join(www, 'img'), exist_ok=True)
bufs = {}
for name, (b, off, ln) in idx.items():
    if b not in bufs:
        bufs[b] = open(os.path.join(www, 'b%d.bin' % b), 'rb').read()
    open(os.path.join(www, 'img', name), 'wb').write(bufs[b][off:off + ln])
for f in list(os.listdir(www)):
    if f.endswith('.bin') or f == 'idx.json':
        os.remove(os.path.join(www, f))
print('expanded images', len(os.listdir(os.path.join(www, 'img'))))
