"""Offline regression tests for the two --merged checks. No Gradle outputs needed."""
from io import StringIO
import unittest
from xml.etree import ElementTree as ET

if __package__:
    from . import assets_permissions11 as assets, internal12
else:
    import assets_permissions11 as assets
    import internal12


PRIVATE = 'com.drshlemko.orthotrauma.internal.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'
DECLARATION = f'<permission a:name="{PRIVATE}" a:protectionLevel="signature"/>'
USE = f'<uses-permission a:name="{PRIVATE}"/>'
PROFILE = '''<receiver a:name="androidx.profileinstaller.ProfileInstallReceiver"
    a:directBootAware="false" a:enabled="true" a:exported="true" a:permission="android.permission.DUMP">
    <intent-filter><action a:name="androidx.profileinstaller.action.INSTALL_PROFILE"/></intent-filter>
    <intent-filter><action a:name="androidx.profileinstaller.action.SKIP_FILE"/></intent-filter>
    <intent-filter><action a:name="androidx.profileinstaller.action.SAVE_PROFILE"/></intent-filter>
    <intent-filter><action a:name="androidx.profileinstaller.action.BENCHMARK_OPERATION"/></intent-filter>
</receiver>'''
MERGED = f'''<manifest xmlns:a="http://schemas.android.com/apk/res/android"
    package="com.drshlemko.orthotrauma.internal" a:versionCode="163" a:versionName="1.3.0-internal.33">
    <uses-permission a:name="android.permission.INTERNET"/>
    <uses-permission a:name="android.permission.POST_NOTIFICATIONS"/>
    {DECLARATION}
    {USE}
    <application a:label="OrthoTrauma Test" a:allowBackup="false" a:fullBackupContent="false"
        a:usesCleartextTraffic="false" a:dataExtractionRules="@xml/data_extraction_rules">
        <activity a:name="com.drshlemko.orthotrauma.MainActivity" a:exported="true"/>
        <receiver a:name="com.drshlemko.orthotrauma.DutyAlarmReceiver" a:exported="false"/>
        <receiver a:name="com.drshlemko.orthotrauma.QuickWidget" a:exported="false"/>
        <provider a:name="androidx.startup.InitializationProvider" a:exported="false"
            a:authorities="com.drshlemko.orthotrauma.internal.androidx-startup"/>
        {PROFILE}
    </application>
</manifest>'''


def check_permissions(xml):
    assets.manifest(StringIO(xml), merged=True)


def check_components(xml):
    internal12.verify_manifest(ET.fromstring(xml))


class MergedManifestTests(unittest.TestCase):
    def reject(self, check, changes):
        for original, replacement in changes:
            with self.subTest(original=original, replacement=replacement):
                xml = MERGED.replace(original, replacement)
                self.assertNotEqual(xml, MERGED)
                with self.assertRaises(ValueError):
                    check(xml)

    def test_reviewed_manifest(self):
        check_permissions(MERGED)
        check_components(MERGED)

    def test_androidx_pair_not_allowed_in_source(self):
        with self.assertRaisesRegex(ValueError, 'source permission declarations'):
            assets.manifest(StringIO(MERGED))

    def test_private_permission(self):
        self.reject(check_permissions, [
            (DECLARATION, ''), (DECLARATION, DECLARATION * 2),
            (USE, ''), (USE, USE * 2),
            ('signature', 'normal'), ('signature', 'signature|privileged'),
            (PRIVATE, 'other.app.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'),
            (USE, USE.replace('uses-permission', 'uses-permission-sdk-23')),
            (USE, USE.replace('/>', ' a:maxSdkVersion="30"/>')),
        ])

    def test_platform_permissions_and_backup(self):
        self.reject(check_permissions, [
            (USE, USE + '<uses-permission a:name="android.permission.DUMP"/>'),
            ('android.permission.INTERNET', 'android.permission.CAMERA'),
            ('allowBackup="false"', 'allowBackup="true"'),
            ('fullBackupContent="false"', 'fullBackupContent="true"'),
            ('usesCleartextTraffic="false"', 'usesCleartextTraffic="true"'),
            ('@xml/data_extraction_rules', '@xml/other'),
        ])

    def test_profile_receiver(self):
        self.reject(check_components, [
            (PROFILE, ''), (PROFILE, PROFILE * 2),
            ('a:permission="android.permission.DUMP"', ''),
            ('android.permission.DUMP', 'android.permission.INTERNET'),
            ('SKIP_FILE', 'SAVE_PROFILE'), ('INSTALL_PROFILE', 'UNKNOWN'),
            ('</intent-filter>', '<data a:scheme="https"/></intent-filter>'),
            ('androidx.profileinstaller.ProfileInstallReceiver', 'other.ProfileInstallReceiver'),
        ])

    def test_other_components(self):
        self.reject(check_components, [
            ('QuickWidget" a:exported="false"', 'QuickWidget" a:exported="true"'),
            ('InitializationProvider" a:exported="false"', 'InitializationProvider" a:exported="true"'),
            ('internal.androidx-startup', 'internal.other'),
            (PROFILE, PROFILE + '<service a:name="other.Service" a:exported="true"/>'),
            ('MainActivity" a:exported="true"', 'MainActivity" a:exported="false"'),
        ])


if __name__ == '__main__':
    unittest.main()
