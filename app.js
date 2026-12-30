// The address of the app in the store. While it is empty the page says that it
// is coming and has no download link. See docs/RELEASE.md.
const STORE_URL = '';

// The file of the trial version next to this page. It is offered only while
// there is no store address. The file itself lives on the gh-pages branch.
const TRIAL_URL = 'Adhkari.apk';

// The version of that file, shown beside the button. store/render_site.js copies
// it here from pubspec.yaml, so that it is changed in one place.
const VERSION = '1.9.0';

// The code of a wird sent by a friend comes after "#w=", so it never reaches a
// server. Nothing but these characters is accepted.
const WIRD = /^#w=([A-Za-z0-9_-]{1,6000})$/;

const english = {
  skip: 'Skip to the content',
  appName: 'Adhkari',
  name: 'Adhkari app',
  promise: 'A calm place for your adhkar, with no ads, and it works offline.',
  soon: 'Coming soon to Google Play',
  get: 'Get it on Google Play',
  trial: 'Download now',
  trialNote: 'A trial version: a qualified reviewer has not checked its texts yet.',
  version: 'Version',
  latest: 'always the latest',
  device: 'Android, about 70 MB',
  installTitle: 'How to install it',
  s1t: 'Download the file',
  s1: 'Press “Download now” on your Android phone.',
  s2t: 'Open it',
  s2: 'From the download notification, or from the Downloads folder.',
  s3t: 'Install it',
  s3: 'If Android asks, allow your browser to install it, then press “Install”.',
  featuresTitle: 'What is in it',
  f1t: 'Adhkar with their sources',
  f1: 'Morning, evening, sleep, waking and after-prayer adhkar, each with its source.',
  f2t: 'A picture ready to share',
  f2: 'Choose a look and send a dhikr to someone you love, as a picture or as text.',
  f3t: 'Your own wird',
  f3: 'Put your wird together, and send it to your family to open on their phones.',
  f4t: 'Prayer and qibla',
  f4: 'Prayer times and the qibla, worked out on your phone.',
  f5t: 'Reminders if you want them',
  f5: 'Reminders for adhkar and prayers; turn on only what you like.',
  f6t: 'Easy for every age',
  f6: 'A tasbih counter, help with memorizing and a large-text mode for older people.',
  picturesTitle: 'Inside the app',
  altHome: 'The home screen',
  altSession: 'Reading a dhikr with a counter',
  altLibrary: 'The library of adhkar',
  altPrayer: 'Prayer times',
  capHome: 'Home',
  capSession: 'Reading',
  capLibrary: 'Library',
  capPrayer: 'Prayer times',
  privacyTitle: 'Your privacy',
  privacy: 'Adhkar, prayer times and the qibla work without the internet. Only the library uses it, to fetch its content, with no account and no tracking. Your data stays on your phone. Finding your location for prayer times and the qibla is optional, stays on your phone and is not sent to anyone.',
  sendTitle: 'Do you like the app?',
  sendBody: 'Send this page to someone you love, to download it from here.',
  send: 'Send the app to someone',
  linkCopied: 'The link is copied',
  linkFailed: 'Copy this link:',
  shareText: 'Adhkari app: a calm place for your adhkar, with no ads, and it works offline.',
  tilawaKicker: 'Our other program',
  tilawaTitle: 'Quran reading and memorizing',
  tilawaBody: 'Reading in large text, listening, memorizing and reciting, and tajweed lessons.',
  tilawaOpen: 'Open the recitation program',
  tilawaNote: 'It opens in a new tab and needs the internet.',
  altTilawa: 'The home screen of the recitation program',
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
  soon: 'قريبًا على Google Play',
  trialNote: 'نسخة تجريبية: لسه مفيش مراجع مؤهل راجع نصوصها.',
  version: 'الإصدار',
  latest: 'دايمًا أحدث نسخة',
  device: 'أندرويد، حوالي 70 ميجا',
  copied: 'اتنسخ',
  copyFailed: 'حدّد الكود اللي تحت وانسخه.',
  linkCopied: 'اللينك اتنسخ',
  linkFailed: 'انسخ اللينك ده:',
  shareText: 'تطبيق أذكاري: مكان هادي لأذكارك، من غير إعلانات، وشغّال من غير نت.',
};
for (const el of all('[data-t]')) arabic[el.dataset.t] = el.textContent;
for (const el of all('[data-t-alt]')) arabic[el.dataset.tAlt] = el.alt;
for (const el of all('[data-t-label]')) {
  arabic[el.dataset.tLabel] = el.getAttribute('aria-label');
}

let language = 'ar';
const t = (key) => (language === 'ar' ? arabic : english)[key];

// An element with a class and, when given, its text.
function make(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}

// One of the drawings at the top of the page.
function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'i');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', `#i-${name}`);
  svg.append(use);
  return svg;
}

function showDownload() {
  for (const box of all('.download')) {
    if (!STORE_URL && !TRIAL_URL) {
      box.replaceChildren(make('span', 'button soon', t('soon')));
      continue;
    }
    const button = make('a', 'button big');
    button.append(make('span', '', t(STORE_URL ? 'get' : 'trial')));
    if (STORE_URL) {
      button.href = STORE_URL;
      box.replaceChildren(button);
      continue;
    }
    // The version in the address keeps a browser from giving an older file.
    button.href = `${TRIAL_URL}?v=${VERSION}`;
    button.download = TRIAL_URL.replace('.apk', `-${VERSION}.apk`);
    button.prepend(icon('download'));
    const meta = make('p', 'meta');
    const number = make('bdi', '', VERSION);
    number.dir = 'ltr';
    const version = make('span', '', `${t('version')} `);
    version.append(number);
    meta.append(version, make('span', '', t('latest')), make('span', '', t('device')));
    box.replaceChildren(button, meta, make('p', 'trial-note', t('trialNote')));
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
  $('#shared').textContent = '';
  showDownload();
});

// Sends the address of the page, without the wird that may come after it.
$('#share').addEventListener('click', async () => {
  // WhatsApp keeps the preview of an address for days, so each version has
  // an address of its own. It is the same page.
  const url = `${location.origin}${location.pathname}?v=${VERSION}`;
  $('#shared').textContent = '';
  if (navigator.share) {
    try {
      await navigator.share({ title: t('name'), text: t('shareText'), url });
      return;
    } catch (error) {
      // The person closed the sheet.
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    $('#shared').textContent = t('linkCopied');
  } catch {
    $('#shared').textContent = `${t('linkFailed')} ${url}`;
  }
});

addEventListener('hashchange', showWird);
showDownload();
showWird();
