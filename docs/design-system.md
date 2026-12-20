# Native design system — Alpha 26

All native screen type styles derive from OrthoUi.typography; body text 16sp, secondary text 14sp, list titles 17sp, chip and button labels 15sp, app-bar titles 21sp and screen headings 23sp. System scaling and in-app font settings remain supported. App platform theme uses sans-serif.

All home and calculator list entries share OrthoListRow and OrthoListDivider, including the highlighted calculator entry, with identical medical icon sizing (30dp), 40dp slot, 12dp gap and common title/subtitle style. App navigation/actions/radio controls 24dp, supplementary icons and chevrons 20dp, 48dp touch targets. The 48 vector assets and 1.8-unit outline standard from Alpha 25 are preserved, and their XML parameters are checked in CI. All choice chips use OrthoChoiceChip. The brand mark remains separate. Website author styles and OS-owned dialogs/controls can differ; the WebView default font is sans-serif and zoom remains synchronized.

Clinical formulas and datasets are unchanged.

## Version 1.0.0

The five bottom navigation resources use dedicated `nav_bottom_*` vectors at 2.1-unit stroke. The 48 original 1.8-unit functional icons remain unchanged elsewhere. All 53 resources are checked in CI. Daily update checks run in the foreground; auto checks can be disabled, manual checks remain available. Stable builds exclude prereleases. Play builds use Play-managed updates.

## Version 1.0.1

Chrome uses theme-relative translucent surfaces (light 76%, dark/AMOLED 80%), with zero elevation. Native catalog/home/settings/history/bookmark lists use shared OrthoScrollPadding so they rest clear of bars and scroll behind them. Calculator detail header remains fixed below the app bar; the form scrolls under bottom navigation and reserves bottom clearance, avoiding duplicate bottom clearance while the keyboard is open. WebView fallback uses both measured top and bottom clearance; trusted site overlay remains intact. Native system bars remain edge-to-edge with contrast scrims disabled. Physical-device verification is required.

## Version 1.0.2

Own-site WebView uses fixed edge-to-edge geometry immediately on WebView implementations supporting DOCUMENT_START_SCRIPT. Safe-area CSS is registered before loadUrl, restricted to exact HTTPS own-site origins and the main frame. No onPageFinished-driven layout switch or progress-bar reflow. On older WebViews and external AO pages, retain inset layout throughout loading. No changes to native typography, icons, chrome opacity or clinical content. Network loading time is not eliminated; physical device first-frame behavior needs verification.


## 1.3 · Clinical tools and reading

The home screen uses four modules with a single reading order. On wide screens the Android layout changes to two columns and makes room for system text scaling. The atlas exposes age and region before the list. A revision discards the changed response and all subsequent choices. Incomplete observations retain their own state and never generate a grade. The article, calculation and exam routes remain separate.

The 72 shared resources include 68 outline vectors with a 1.8-unit stroke and four solid selected-tab states. Bottom and inline navigation assets are checked for exact equality. Web icons are generated from the same vector paths, coloured through CSS masks and hidden from screen readers when the adjacent label supplies the name. The launcher, author mark and remote web content retain their own artwork.

Native browser controls keep a 48 dp target. The title supports horizontal history gestures, while the page handles its own scroll, pinch and selection. Swipes within the atlas act only on the text panel. The serial exam number allows adjacent records to be selected without touching clinical inputs. On-screen buttons remain available. The native bars use 91% opacity in light mode, 92% in dark mode and 93% in AMOLED mode. An explicit exit control is drawn above the offline message in full screen.


## 1.3 internal.7 · Responsive controls

The [current interface audit](ui-1.3/review-136/README.md) records the tested screens and remaining device checks. OrthoUi defines 48 dp targets, 26 dp medical and navigation icons, 42 dp list slots, 16 dp outer gutters and an 820 dp maximum content width. The compact reader is capped at 560 dp. When a central display cutout would leave insufficient space for both button groups, the reader moves below it. The browser uses safe-area environment values, fits the visual viewport and honors reduced motion and reduced transparency where supported.
