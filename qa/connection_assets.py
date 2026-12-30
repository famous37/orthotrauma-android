"""Send validated shared JSON test vectors to the Android-independent JVM check."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'web'))
from connections import catalogue
from dictionaries import dictionaries

for item in catalogue()['items']:
    for guide in item['guides']:
        for selection in ('uk', 'en'):
            lang = selection if selection in item['urls'] else 'uk'
            link = item['urls'][lang]
            anchor = item.get('anchors', {}).get(guide, '')
            expected = link + (f'#{lang}-{anchor}' if anchor else '')
            print('route', item['source'], link, lang, anchor, expected, sep='\t')

for pack in dictionaries()['packs']:
    print('pack', pack['id'], pack['version'], pack['bytes'], pack['sha256'], pack['count'], sep='\t')
