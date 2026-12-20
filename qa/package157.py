"""Collect release assets from verified GitHub Actions artifacts."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from hashlib import sha256
from shutil import copyfile

out = Path('publish')
out.mkdir(exist_ok=True)
notes = Path('release/1.3.0')
def pack(name, entries):
    dst=out/name
    with ZipFile(dst,"w",compression=ZIP_DEFLATED,compresslevel=9) as z:
        for src,attr in entries:
            z.write(src,attr)
    with ZipFile(dst) as z:
        assert z.testzip() is None
        assert z.namelist()==[a for _,a in entries]

for suffix,filename in [('apk','OrthoTrauma-157.apk'),('aab','OrthoTrauma-Play-157.aab')]:
    src=Path('android157/OrthoTrauma-1.3.0.'+suffix)
    assert sha256(src.read_bytes()).hexdigest() in Path('android157/SHA256SUMS.txt').read_text()
    with ZipFile(src) as z:assert z.testzip() is None
    copyfile(src,out/filename)

web,=Path('offline157').glob('*.html')
assert "OrthoTrauma 1.3.0" in web.read_text()
pack('OrthoTrauma-Web-1.3.0.zip',[(web,web.name)])
pack('OrthoTrauma-157.zip',[(out/'OrthoTrauma-157.apk','OrthoTrauma-157.apk')])
entries=[]
for lang,locale in [('uk','uk-UA'),('en','en-US')]:
    images=sorted((Path('screens')/lang).glob('*.png'))
    assert len(images)==8,images
    for image in images:
        b=image.read_bytes()
        assert b[:8]==b'\x89PNG\r\n\x1a\n' and len(b)<8000000
        assert int.from_bytes(b[16:20],'big')==1080 and int.from_bytes(b[20:24],'big')==1920
        assert b[24:26]==bytes([8,2])
        entries.append((image,locale+'/'+image.name))
    txt=notes/(locale+'.txt')
    assert len(txt.read_text().strip())<=500
    entries.append((txt,locale+'/release.txt'))
entries.append((notes/'play.txt','play.txt'))
pack('OrthoTrauma-Play-screenshots.zip',entries)
pack('OrthoTrauma-Play-157.zip',entries+[(out/'OrthoTrauma-Play-157.aab','OrthoTrauma-Play-157.aab')])
(out/'SHA256SUMS.txt').write_text(''.join(sha256(f.read_bytes()).hexdigest()+'  '+f.name+'\n' for f in sorted(out.glob('*')) if f.name!='SHA256SUMS.txt'))
print((out/'SHA256SUMS.txt').read_text())
