# Native design system — Alpha 26

All native screen type styles derive from OrthoUi.typography; body text 16sp, secondary text 14sp, list titles 17sp, chip and button labels 15sp, app-bar titles 21sp and screen headings 23sp. System scaling and in-app font settings remain supported. App platform theme uses sans-serif.

All home and calculator list entries share OrthoListRow and OrthoListDivider, including the highlighted calculator entry, with identical medical icon sizing (30dp), 40dp slot, 12dp gap and common title/subtitle style. App navigation/actions/radio controls 24dp, supplementary icons and chevrons 20dp, 48dp touch targets. The 48 vector assets and 1.8-unit outline standard from Alpha 25 are preserved, and their XML parameters are checked in CI. All choice chips use OrthoChoiceChip. The brand mark remains separate. Website author styles and OS-owned dialogs/controls can differ; the WebView default font is sans-serif and zoom remains synchronized.

Clinical formulas and datasets are unchanged.

## Version 1.0.0

The five bottom navigation resources use dedicated `nav_bottom_*` vectors at 2.1-unit stroke. The 48 original 1.8-unit functional icons remain unchanged elsewhere. All 53 resources are checked in CI. Daily update checks run in the foreground; auto checks can be disabled, manual checks remain available. Stable builds exclude prereleases. Play builds use Play-managed updates.

## Version 1.0.1

Chrome uses theme-relative translucent surfaces (light 76%, dark/AMOLED 80%), with zero elevation. Native catalog/home/settings/history/bookmark lists use shared OrthoScrollPadding so they rest clear of bars and scroll behind them. Calculator detail header remains fixed below the app bar; the form scrolls under bottom navigation and reserves bottom clearance, avoiding duplicate bottom clearance while the keyboard is open. WebView fallback uses both measured top and bottom clearance; trusted site overlay remains intact. Native system bars remain edge-to-edge with contrast scrims disabled. Physical-device verification is required.
