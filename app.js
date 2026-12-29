// The address of the app in the store. While it is empty the page says that it
// is coming and has no download link. See docs/RELEASE.md.
const STORE_URL = '';

// The file of the trial version next to this page. It is offered only while
// there is no store address. The file itself lives on the gh-pages branch.
const TRIAL_URL = 'Adhkari.apk';

// The code of a wird sent by a friend comes after "#w=", so it never reaches a
// server. Nothing but these characters is accepted.
const WIRD = /^#w=([A-Za-z0-9_-]{1,6000})$/;

const english = {
  skip: 'Skip to the content',
  name: 'Adhkari',
  promise: 'A calm place for your adhkar, with no ads, and it works offline.',
  soon: 'Coming soon to Google Play',
  get: 'Get it on Google Play',
  trial: 'Download now',
  trialNote: 'For Android, about 70 MB. A trial version: a qualified reviewer has not checked its texts yet. After the download open the file, and allow the installation if Android asks.',
  featuresTitle: 'What is in it',
  f1: 'Morning, evening, sleep, waking and after-prayer adhkar, each with its source.',
  f2: 'Prayer times and the qibla, worked out on your phone.',
  f3: 'Reminders if you want them, and a wird that you put together.',
  f4: 'A tasbih counter, help with memorizing and a large-text mode for older people.',
  f5: 'Send a dhikr as a picture or as text to someone you love.',
  picturesTitle: 'Inside the app',
  altHome: 'The home screen',
  altSession: 'Reading a dhikr with a counter',
  altLibrary: 'The library of adhkar',
  altPrayer: 'Prayer times',
  privacy: 'The app does not even ask for internet access: no account, no tracking, and your data stays on your phone.',
  footer: 'This page has no cookies and no tracking.',
  fontLicense: 'Font license',
  wirdTitle: 'Someone sent you a wird',
  wirdBody: 'Open it in the Adhkari app, or copy its code.',
  open: 'Open in Adhkari',
  androidOnly: 'To open it in the app, open this link on an Android phone.',
  copy: 'Copy the code',
  copied: 'Copied',
  copyFailed: 'Select the code below and copy it.',
  codeLabel: 'The code of the wird',
  noApp: 'Do not have the app yet?',
  broken: 'This wird link is not complete. Ask whoever sent it to send it again.',
};

const $ = (selector) => document.querySelector(selector);
const all = (selector) => document.querySelectorAll(selector);

// The Arabic words are those of the page itself.
const arabic = {
  get: 'نزّله من Google Play',
  trial: 'تحميل الآن',
  trialNote: 'لموبايلات أندرويد، حوالي 70 ميجا. نسخة تجريبية: لسه مفيش مراجع مؤهل راجع نصوصها. بعد التنزيل افتح الملف، ولو أندرويد طلب اسمح بالتثبيت.',
  copied: 'اتنسخ',
  copyFailed: 'حدّد الكود اللي تحت وانسخه.',
};
for (const el of all('[data-t]')) arabic[el.dataset.t] = el.textContent;
for (const el of all('[data-t-alt]')) arabic[el.dataset.tAlt] = el.alt;
for (const el of all('[data-t-label]')) {
  arabic[el.dataset.tLabel] = el.getAttribute('aria-label');
}

let language = 'ar';
const t = (key) => (language === 'ar' ? arabic : english)[key];

function showDownload() {
  for (const box of all('.download')) {
    const address = STORE_URL || TRIAL_URL;
    const button = document.createElement(address ? 'a' : 'span');
    button.className = address ? 'button' : 'button soon';
    if (address) button.href = address;
    button.textContent = t(STORE_URL ? 'get' : TRIAL_URL ? 'trial' : 'soon');
    box.replaceChildren(button);
    if (STORE_URL || !TRIAL_URL) continue;
    button.download = TRIAL_URL;
    button.classList.add('big');
    // An arrow into a tray, drawn here so that nothing else is loaded.
    const ns = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(ns, 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M12 3v12M7 10.5l5 5 5-5M4 16v4h16v-4');
    icon.append(path);
    button.prepend(icon);
    const note = document.createElement('p');
    note.className = 'trial-note';
    note.textContent = t('trialNote');
    box.append(note);
  }
}

let code = null;

function showWird() {
  const match = WIRD.exec(location.hash);
  code = match ? match[1] : null;
  $('#wird').hidden = !code;
  $('#broken').hidden = !!code || !location.hash.startsWith('#w=');
  $('#copied').textContent = '';
  $('#code').hidden = true;
  if (!code) return;
  const android = /Android/i.test(navigator.userAgent);
  $('#open').hidden = !android;
  $('#android-only').hidden = android;
  // Only the checked characters go into the address, and nowhere as markup.
  // The trial version is another package than the one of the store.
  const app = STORE_URL ? 'app.adhkari.android' : 'app.adhkari.android.dev';
  $('#open').href = `intent://wird/${code}#Intent;scheme=adhkari;package=${app};end`;
  $('#code').value = code;
}

$('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(code);
    $('#copied').textContent = t('copied');
  } catch {
    $('#code').hidden = false;
    $('#code').select();
    $('#copied').textContent = t('copyFailed');
  }
});

$('#language').addEventListener('click', () => {
  language = language === 'ar' ? 'en' : 'ar';
  const root = document.documentElement;
  root.lang = language;
  root.dir = language === 'ar' ? 'rtl' : 'ltr';
  const other = $('#language');
  other.textContent = language === 'ar' ? 'English' : 'العربية';
  other.lang = language === 'ar' ? 'en' : 'ar';
  other.dir = language === 'ar' ? 'ltr' : 'rtl';
  for (const el of all('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of all('[data-t-alt]')) el.alt = t(el.dataset.tAlt);
  for (const el of all('[data-t-label]')) el.setAttribute('aria-label', t(el.dataset.tLabel));
  document.title = t('name');
  $('#copied').textContent = '';
  showDownload();
});

addEventListener('hashchange', showWird);
showDownload();
showWird();
