# OrthoTrauma 1.2.0-internal.1

## Українська

Внутрішній випуск для Android і браузера. Обидві версії працюють українською й англійською. Код версії Android — 120.

| Файл | Як перевірити |
| --- | --- |
| OrthoTrauma-1.2.0-internal.apk | Встановіть поверх OrthoTrauma Test 1.1 без видалення. Стабільний застосунок залишається окремо. |
| OrthoTrauma-1.2.0-offline.html | Завантажте й відкрийте в браузері. Статті та розрахунки доступні без мережі. Збереження закладок для локальних файлів залежить від браузера. |
| OrthoTrauma-1.2.0-PWA.zip | Розпакуйте на тестовому HTTPS-сайті або localhost. Після першого завантаження дочекайтеся встановлення сервісного воркера й перевірте повторне відкриття без мережі. |
| OrthoTrauma-1.2.0-Play-internal.aab | Окремий пакет для внутрішнього каналу Google Play. Його не встановлюють як APK. |

У файлі OrthoTrauma-1.2.0-QA.zip зібрано знімки екрана з тестовими даними, звіт і відомості про підпис.

### Що нового

- **Чергування** об’єднує 12 невідкладних алгоритмів, пошук і швидкий доступ до шести розрахунків. Додано політравму, нестабільну травму таза, ампутації, синдром тривалого стиснення, вивихи, травму хребта, септичний артрит і некротизувальну інфекцію м’яких тканин.
- **Нейроваскулярний огляд** охоплює обидві кінцівки. Є 16 показників для кожної верхньої та 17 для кожної нижньої кінцівки. Програма показує час запису й зміни між сусідніми оглядами. Порожні поля не заповнюються автоматично.
- **П’ять нових інструментів** доповнюють набір до 21. Це шоковий індекс SI, індекс артеріального тиску при травмі API, кісточково-плечовий індекс у спокої ABI, різниця тисків ΔP і переглянута шкала травми RTS із сортувальним та зваженим результатами.

### Як перевірити

1. На головній сторінці відкрийте «Чергування» → «Нейроваскулярний огляд». Виберіть ліву верхню кінцівку й первинний огляд. Позначте пульс на променевій артерії як такий, що чітко пальпується. Запишіть неповний огляд.
2. Виберіть «Повторний огляд» → «Після репозиції». У тому самому полі вкажіть «Ослаблений». Перевірте позначку зміни під час перемикання мови. Переконайтеся, що незаповнені поля залишилися порожніми. Окремо перевірте варіант «Неможливо оцінити».
3. Виберіть «Новий випадок» і підтвердьте очищення. Для перевірки розрахунків введіть у SI 120 і 100, а в API 98 і 109. Очікувані результати — 1,20 і 0,8991.

Використовуйте вигадані дані. У формі немає ідентифікаторів пацієнта. Огляди зберігаються лише в пам’яті поточного сеансу. Закриття процесу Android або перезавантаження вкладки очищає їх. Перед зміною випадку очистіть форму вручну. Зовнішні посилання потребують мережі. Перед клінічним використанням потрібна незалежна фахова рецензія та звірення з місцевими протоколами.

## English

Internal Android and browser build, version code 120. Both editions support Ukrainian and English. Install the APK over OrthoTrauma Test 1.1 without uninstalling it. The stable app has a separate package ID. Open the standalone HTML file locally for immediate offline use. Local-file bookmark persistence depends on the browser. Serve the PWA on HTTPS or localhost and allow its service worker to install before going offline. The AAB is for a separate Google Play internal track.

The OrthoTrauma-1.2.0-QA.zip archive contains screenshots with synthetic data, the test report and signing information.

### Changes

- **On call** brings together 12 emergency pathways, search and six quick tools. New guides cover polytrauma, unstable pelvic trauma, traumatic amputation, crush syndrome, dislocations, spinal injury, septic arthritis and necrotising soft tissue infection.
- **Neurovascular exam** supports serial bilateral findings, with 16 fields per upper limb and 17 per lower limb. The app timestamps each record, compares consecutive exams and leaves unentered fields blank.
- **Five additional tools** bring the total to 21. These are the shock index, trauma arterial pressure index, resting ankle–brachial index, compartment pressure differential and Revised Trauma Score with both triage and weighted values.

### Test sequence

1. Open On call → Neurovascular exam. Select the left upper limb and Initial examination. Record a clearly palpable radial pulse, then save the partial exam.
2. Select Repeat exam → After reduction. Enter a diminished radial pulse on the same side. Check the change marker across languages. Confirm that missing values stay blank and that Unable to assess is a distinct option.
3. Start a new case and confirm clearing. Check SI with 120 and 100 and API with 98 and 109. Expect 1.20 and 0.8991 respectively.

Use synthetic data. The form has no patient identifiers. Findings are held in session memory only. Android process termination or a browser reload clears them. Clear the case before moving on. External links require connectivity. Independent clinical review and checks against local protocols remain necessary.

## Signing

- Internal APK — `com.drshlemko.orthotrauma.internal`
- Play bundle — `com.drshlemko.orthotrauma`
- Certificate SHA-256 — `5de203fe3edd88344108d5889698418a588648f87bb8379c301f4c29619b4c6e`
