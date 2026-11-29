<p align="center"><img src="icons/icon128.png" width="80" alt="QuickNotes icon"></p>

# QuickNotes

A quick local notebook with colored paper notes and checklists, automatic saves, pinning, search, and backup. A paper-like grid rather than a conventional dashboard.

مفكرة محلية سريعة بأوراق ملونة وقوائم مهام، وحفظ تلقائي وتثبيت وبحث ونسخ احتياطي. تصميم مستوحى من الملاحظات الورقية.

**v0.1.0 · First GitHub release**

**[Latest release](https://github.com/AliAl-ojeely/QuickNotes/releases/latest)**

[Download installation ZIP](https://github.com/AliAl-ojeely/QuickNotes/releases/download/v0.1.0/QuickNotes-v0.1.0.zip) · [Illustrated installation guide](docs/install/README.md)

## AI development disclosure | الإفصاح عن الذكاء الاصطناعي

**100% AI-generated using ChatGPT Plus** — implementation, initial artwork, tests, and documentation were produced by ChatGPT through user-directed prompts. The project owner directs design choices and performs local acceptance tests before publishing.

**تم توليد الكود والتصميم والاختبارات والتوثيق بالكامل باستخدام ChatGPT Plus**، بناءً على أفكار ومتطلبات وتوجيهات صاحب المشروع، مع المراجعة والتجربة على جهازه قبل النشر.

## Features

- Create text notes and separate checklists.
- Automatic save on input with visible saving/error status and retry.
- Add, edit, check off and remove tasks.
- Pin important notes, choose paper colors, search text and tasks.
- Copy text, download a note as TXT, export and merge JSON backups.
- English and Arabic with LTR/RTL support.
- Offline operation, no account, no analytics, no CDN.
- Original local artwork and subtle motion with reduced-motion support.

## Interface

<p align="center"><img src="docs/screenshots/popup-en.png" width="340" alt="English popup"> <img src="docs/screenshots/popup-ar.png" width="340" alt="Arabic popup"></p>

Screenshots from the actual popup rendered in Chromium with simulated extension APIs and synthetic example content. First launch is empty.

## Installation | التثبيت

1. Extract the named installation ZIP to a permanent folder. The folder must contain `manifest.json`. For local development select this project folder directly.
2. Open `chrome://extensions`, `brave://extensions` or `edge://extensions`.
3. Enable Developer mode, select **Load unpacked**, and choose the folder.
4. Pin the extension. Keep the same folder for future updates and press Reload after updating.

فك الضغط في مجلد ثابت، ثم افتح صفحة إضافات المتصفح وفعّل وضع المطور، واختر Load unpacked وحدد المجلد الذي يحتوي على manifest.json. ثبّت الأيقونة في الشريط. لا يلزم تثبيت Python أو Node.js لتشغيل الإضافة.

## Privacy | الخصوصية

Only `storage` is requested. No access to websites, tabs, history, or host permissions. Copying is explicitly initiated by the user. No external network client. Data is stored in this browser profile, not encrypted by the extension. Backups contain private content; protect them. See [PRIVACY.md](PRIVACY.md).

## Development and verification

```sh
node --test
python scripts/package_release.py
```

The packaging script creates `dist/QuickNotes-v0.1.0.zip` and a SHA-256 sidecar. Node tests: 28/28 passed on Windows after the icon update. Chromium UI checks: 25/25, simulated browser APIs. The owner confirmed installation and the updated icon; wider native acceptance remains to be documented. See [test report](docs/TEST_REPORT.md) and [acceptance](docs/ACCEPTANCE.md).

## Limitations

Text and checklists are plain text, not rich text. Wait for the saved indicator before closing the popup. Edits already acknowledged by storage persist; a sudden shutdown or unacknowledged failed write may lose the latest input. Concurrent changes to the same field are last-write-wins. Clipboard behavior depends on browser permission and user gesture. Up to 200 saved notes and 100 tasks per checklist, with a shared local-data limit of about 5 MB. Export backups before uninstalling or clearing extension data.

## Roadmap

Expand native Chrome/Brave/Edge compatibility checks and improve usability based on feedback. The initial GitHub release and illustrated guide are provided here.
