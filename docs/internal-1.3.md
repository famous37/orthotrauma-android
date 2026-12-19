# OrthoTrauma 1.3.0-internal.1

## Українська

Тестова версія для Android і браузера українською та англійською. Код версії Android — 130.

| Файл | Як користуватися |
| --- | --- |
| OrthoTrauma-1.3.0-internal.apk | Встановіть поверх OrthoTrauma Test 1.2 без видалення попередньої версії. Стабільний застосунок залишиться окремо. |
| OrthoTrauma-1.3.0-offline.html | Збережіть файл і відкрийте його у браузері. Мережа потрібна для зовнішніх джерел. Збереження закладок локального HTML залежить від браузера. |
| OrthoTrauma-1.3.0-PWA.zip | Розпакуйте на тестовому сайті з HTTPS або на localhost. Автономний режим доступний після першого завантаження й активації сервісного воркера. |
| OrthoTrauma-1.3.0-Play-internal.aab | Окремий пакет для внутрішнього каналу Google Play. Не призначений для прямого встановлення. |
| OrthoTrauma-1.3.0-QA.zip | Знімки екрана з тестовими даними, звіт, відомості про підпис та результати Android Lint. |

### Атлас класифікацій

Виберіть вікову групу й ділянку або введіть назву в пошуку. Доступні дев’ять схем для дорослих і вісім дитячих. Кожна містить критерії застосування, проєкції, анатомічні орієнтири, контрольні запитання, типові помилки й посилання. Після вибору програма пояснює висновок і пропонує наступну перевірку. Користувач самостійно оцінює знімки.

- Спробуйте Garden. Оберіть «Варус або зміщення відламків» і «Частковий контакт». Після результату III поверніться на крок та виберіть «Контакт утрачено». Перевірте результат IV.
- Якщо ознаку не видно, виберіть «Не можу визначити». Програма покаже, що саме уточнити. Після редагування відповіді залежні кроки скидаються.
- Перемкніть мову на екрані результату. Додайте схему до обраного, вийдіть і знову відкрийте закладку. Вона зберігає лише посилання на схему без попередніх відповідей.

### Навігація і жести

- В атласі проведіть праворуч по запитанню або висновку для повернення на крок. Для переходу між записаними нейроваскулярними оглядами проведіть по номеру огляду в Android або по блоку порівняння у браузері.
- У вбудованому браузері Android проведіть праворуч або ліворуч по заголовку сторінки для переходу назад або вперед в історії. На самій сторінці доступні прокручування та масштабування двома пальцями. У меню дій є кнопки масштабування й довідка про жести.
- Якщо сторінка не завантажилася, повторіть спробу або відкрийте автономний розділ. Поворот екрана чи зміна розділу може відновити історію, але не гарантує точного положення сторінки або вмісту вебформ.

Для тестування використовуйте вигадані дані. Не вводьте ідентифікаторів пацієнтів. До клінічного впровадження потрібна незалежна фахова рецензія й перевірка за місцевими протоколами.

## English

This is a bilingual internal release for Android and the browser. Install the APK over OrthoTrauma Test 1.2 without uninstalling it. The stable app uses a separate package. Open the portable HTML file locally or serve the extracted PWA over HTTPS or localhost. Local bookmark support varies by browser. The PWA needs a successful first visit. External references require a connection. The AAB is reserved for the Google Play internal track.

### Fracture atlas

Choose an age group and anatomical region or search by name. Nine adult and eight paediatric pathways cover scope, views, landmarks, decision criteria, common pitfalls and sources. The user interprets the images. The atlas explains the chosen pattern and identifies the next check.

- Open Garden and select Varus or translation, then Partial contact. Expect III. Return one step, select No contact and verify IV.
- Choose Cannot determine when the finding is unclear. The app offers checks without assigning a grade. Editing an earlier observation discards downstream choices.
- Switch languages on the result screen. Bookmark the system, leave and reopen it. No prior answers should be stored in the bookmark.

### Navigation and gestures

Swipe right on a question or outcome to go back one step. Swipe across the exam number on Android or the comparison panel in the browser to change serial exams. Controls remain available alongside gestures.

In the Android browser, swipe the page title right for back or left for forward. Scroll and pinch on the page itself. The actions menu includes zoom controls and gesture help. If the page fails, retry or open the offline library or atlas. Tab changes and rotation can restore navigation history. Exact scrolling position and web form state are not guaranteed.

Use synthetic data only. Independent clinical review and local protocol checks remain outstanding. The internal build has not been submitted to Google Play.

## Android

- APK — `com.drshlemko.orthotrauma.internal`
- Play bundle — `com.drshlemko.orthotrauma`
- Certificate SHA-256 — `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e`
