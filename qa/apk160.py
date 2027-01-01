"""Verify the downloaded internal.30 against its signed identity and checked-in assets."""
import hashlib
import io
import os
from pathlib import Path
import re
import subprocess
import sys
from xml.etree import ElementTree as ET
from zipfile import ZipFile

import assets_permissions11 as permissions
from internal12 import NS, SRC, verify_manifest, require

CERT = '5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e'
DIGEST = '1f562660a20cab6e2def9162855e78bc9554172364b83121a97cd60a2011ec4a'


def check(apk):
    sdk = Path(os.environ['ANDROID_HOME'])
    tools = sdk / 'build-tools/36.0.0'
    analyzer = os.environ.get('APKANALYZER', sdk / 'cmdline-tools/latest/bin/apkanalyzer')

    def dump(*args):
        return subprocess.check_output([*args, apk], text=True)

    require(hashlib.sha256(apk.read_bytes()).hexdigest() == DIGEST, 'Unexpected APK checksum')
    signature = dump(tools/'apksigner', 'verify', '--verbose', '--print-certs')
    require(re.findall(r'certificate SHA-256 digest: (\w+)', signature) == [CERT], 'Signer mismatch')
    for scheme in ('v2', 'v3'):
        require(re.search(rf'Verified using {scheme} scheme .*: true', signature), scheme)
    xml = ET.fromstring(dump(analyzer, 'manifest', 'print'))
    verify_manifest(xml)
    app = xml.find('application')
    require(app.get(NS+'debuggable', 'false') == 'false', 'Debug APK')
    sdk_versions = xml.find('uses-sdk')
    require((sdk_versions.get(NS+'minSdkVersion'), sdk_versions.get(NS+'targetSdkVersion')) == ('26', '37'),
            'Unexpected Android SDK levels')
    # Binary XML stores signature as 0x2 and shrinkResources changes the XML file paths.
    declaration = xml.find('permission')
    if declaration.get(NS+'protectionLevel') == '0x2':
        declaration.set(NS+'protectionLevel', 'signature')
    resources = dump(tools/'aapt2', 'dump', 'resources')
    rules = re.search(r'resource (0x[0-9a-f]+) xml/data_extraction_rules\s+\(\) \(file\) (\S+)', resources)
    require(rules and app.get(NS+'dataExtractionRules') == '@ref/'+rules[1], 'Unexpected backup resource')
    actual = ET.fromstring(dump(analyzer, 'resources', 'xml', '--file', rules[2]))
    expected = ET.parse(SRC/'res/xml/data_extraction_rules.xml').getroot()
    def structure(node):
        return node.tag, node.attrib, [structure(item) for item in node]
    require(structure(actual) == structure(expected), 'Backup exclusions changed')
    app.set(NS+'dataExtractionRules', '@xml/data_extraction_rules')
    permissions.manifest(io.BytesIO(ET.tostring(xml)), merged=True)
    with ZipFile(apk) as archive:
        require(archive.testzip() is None and len(archive.namelist()) == len(set(archive.namelist())),
                'Damaged APK or duplicate entries')
        files = [p for p in (SRC/'assets').rglob('*') if p.is_file()]
        for path in files:
            require(archive.read(path.relative_to(SRC).as_posix()) == path.read_bytes(), str(path))
    print('PASS signed internal.30 APK, v2/v3, components, backup exclusions and', len(files), 'assets')
    print(DIGEST, apk.name)


if __name__ == '__main__':
    check(Path(sys.argv[1]))
