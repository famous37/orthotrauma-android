"""Validate the widget's XML, translations, and route bindings without Android packaging."""
from pathlib import Path
from xml.etree import ElementTree as ET
import re

src = Path(__file__).resolve().parents[1] / 'app/src/main'
res = src / 'res'
android = '{http://schemas.android.com/apk/res/android}'
widget = (src / 'java/com/drshlemko/orthotrauma/QuickWidget.kt').read_text(encoding='utf8')
manifest = ET.parse(src / 'AndroidManifest.xml')
receivers = [node for node in manifest.iter('receiver') if node.get(android + 'name') == '.QuickWidget']
assert len(receivers) == 1
receiver = receivers[0]
assert receiver.get(android + 'exported') == 'false'
assert receiver.find('meta-data').get(android + 'resource') == '@xml/quick_widget_info'
assert {entry.get(android + 'name') for entry in receiver.iter('action')} == {
    'android.appwidget.action.APPWIDGET_UPDATE', 'android.intent.action.LOCALE_CHANGED',
    'android.intent.action.MY_PACKAGE_REPLACED'}
provider = ET.parse(res / 'xml/quick_widget_info.xml').getroot()
modern = ET.parse(res / 'xml-v31/quick_widget_info.xml').getroot()
assert provider.tag == modern.tag == 'appwidget-provider'
assert provider.get(android + 'initialLayout') == '@layout/quick_widget'
assert provider.get(android + 'updatePeriodMillis') == '0'
assert provider.get(android + 'widgetCategory') == 'home_screen'
extra = {android + 'targetCellWidth': '4', android + 'targetCellHeight': '2',
         android + 'previewLayout': '@layout/quick_widget'}
assert provider.attrib.keys().isdisjoint(extra)
assert modern.attrib == {**provider.attrib, **extra}

def values(qualifier, element):
    return {node.get('name'): node.text for node in
            ET.parse(res / qualifier / 'quick_widget.xml').iter(element)}

english, ukrainian = [values(locale, 'string') for locale in ('values', 'values-uk')]
assert set(english) == set(ukrainian) and len(english) == 10
for key in english:
    assert re.search('[А-Яа-яІіЄєҐґЇї]', ukrainian[key]), key
    assert english[key].strip() and english[key] != ukrainian[key], key
assert values('values', 'color').keys() == values('values-night', 'color').keys()
layout = ET.parse(res / 'layout/quick_widget.xml')
assert all(node.tag in {'LinearLayout', 'TextView', 'ImageView'} for node in layout.iter())
cells = {node.get(android + 'id'): node for node in layout.iter() if node.get('style') == '@style/QuickWidgetTile'}
assert len(cells) == 4
for route in ('duty', 'atlas', 'calculators', 'articles'):
    tile = cells['@+id/quick_action_' + route]
    assert tile.get(android + 'contentDescription') == '@string/quick_' + route + '_full'
    assert tile.find('TextView').get(android + 'text') == '@string/quick_' + route
    background = 'quick_feature' if route == 'duty' else 'quick_tile'
    assert tile.get(android + 'background') == '@drawable/' + background
    symbol = tile.find('ImageView')
    assert symbol.get(android + 'contentDescription') == '@null'
    icon = symbol.get(android + 'src').split('/')[-1]
    assert (res / 'drawable' / (icon + '.xml')).exists()
    assert f'QuickTile(QuickTarget.{route.upper()}, R.id.quick_action_{route}' in widget
    for item in ('symbol', 'text'):
        assert f'R.id.quick_{item}_{route}' in widget
for fname in res.glob('drawable/quick_*.xml'):
    assert ET.parse(fname).getroot().tag in {'shape', 'ripple'}
assert 'PendingIntent.FLAG_IMMUTABLE' in widget
assert 'FLAG_ACTIVITY_SINGLE_TOP' in widget and 'FLAG_ACTIVITY_CLEAR_TASK' not in widget
assert 'putExtra(' not in widget and 'setData(' not in widget
assert 'setContentDescription(tile.button, strings.getString(tile.description))' in widget
assert 'setViewVisibility(tile.caption, if (size == QuickSize.ICONS) View.GONE else View.VISIBLE)' in widget
assert 'reportShortcutUsed(' not in widget and 'pushDynamicShortcut(' not in widget
build = (src.parents[1] / 'build.gradle.kts').read_text(encoding='utf8')
assert re.search(r'\bbundle\s*\{\s*language\s*\{\s*enableSplit\s*=\s*false\b', build)
assert set(re.findall(r'getString\("([a-z_]+)",', widget)) == {'language', 'theme'}
print('PASS four quick actions, two languages, day/night resources, local immutable widget intents')

import json
shortcuts = json.loads((src.parents[2]/'web/site/manifest.webmanifest').read_bytes())['shortcuts']
assert len(shortcuts) == 5
assert {s['url'] for s in shortcuts} == {'./#atlas', './#duty', './#exam', './#calculators', './#library'}
activity = (src / 'java/com/drshlemko/orthotrauma/MainActivity.kt').read_text()
assert 'QuickTarget.fromAction(source.action)' in activity
assert 'QuickWidget.refresh(app)' in activity
assert 'source.data != null' in activity and 'FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY' in activity
assert 'onNewIntent(intent: Intent)' in activity and 'if (savedInstanceState == null) acceptQuick(intent)' in activity
print('PASS launcher integration and five local PWA shortcuts')
