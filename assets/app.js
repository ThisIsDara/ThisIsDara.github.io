/* ---------- reveal on scroll ---------- */

const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- release pills ---------- */

// The version in the markup is the last release this page was edited for; it
// stays visible if the API is unreachable or rate-limited. When the request
// succeeds the pill follows the repository's latest release, so a new tag shows
// up here without a site edit.
const tagPattern = /^v\d+(\.\d+){1,3}$/;

for (const pill of document.querySelectorAll("[data-latest-release]")) {
  const repo = pill.dataset.latestRelease;
  fetch(`https://api.github.com/repos/${repo}/releases/latest`)
    .then((res) => (res.ok ? res.json() : null))
    .then((release) => {
      if (release && tagPattern.test(release.tag_name)) {
        pill.textContent = release.tag_name;
      }
    })
    .catch(() => {});
}

/* ---------- language ---------- */

// English stays in the markup so the page is complete without JavaScript.
// Every entry below replaces the element carrying the matching data-i18n key;
// the English value is cached first and restored when switching back.
const faCopy = {
  docTitle: 'دارا | ابزارهای بومی برای ویندوز',
  docDescription:
    'ابزارهای کوچک و دقیق ویندوز، ساخته‌شده با C++ و Qt. Whisper، یک کلاینت بومی چت Kick، و Wisp، یک لانچر فوری برنامه.',
  navPrimary: 'اصلی',
  navProjects: 'پروژه‌ها',
  navAbout: 'درباره',
  navSupport: 'حمایت',
  navSupportTitle: 'حمایت از من',
  heroTitle: 'ابزارهای کوچک،<br>ساخته‌شده برای <span class="accent">استفاده</span>',
  heroLede:
    'من اپ‌های بومی ویندوز را برای چیزهایی می‌سازم که هر روز از آن‌ها استفاده می‌کنم. نه Electron، نه مرورگر توکار — فقط C++ و QML؛ سریع شروع می‌شود و سر راهتان نمی‌ایستد.',
  heroBrowse: 'مشاهدهٔ پروژه‌ها',
  heroContact: 'ارتباط با من',
  heroNote: 'نصب برای هر کاربر · بدون دسترسی ادمین · بدون تلمتری',
  supportTitle: 'از این کار حمایت کنید',
  supportSub:
    'همه‌چیز اینجا رایگان است. اگر این ابزارها به روزمرهٔ شما راه پیدا کرده‌اند، می‌توانید برای نسخهٔ بعدی کمک کنید.',
  supportMe: 'حمایت از من',
  sponsor: 'حمایت مالی در GitHub',
  projectsTitle: 'دو ابزاری که هر روز استفاده می‌کنم',
  projectsSub: 'اول برای خودم ساختم، بعد برای هر کسی که بخواهد منتشر کردم.',
  whisperMediaAria: 'باز کردن وب‌سایت Whisper',
  whisperAlt: 'Whisper در حال نمایش چت زندهٔ Kick با ایموت‌ها',
  whisperKind: 'کلاینت چت برای kick.com',
  whisperText:
    'یک کلاینت چت بومی به سبک Chatterino برای Twitch. چت را با ایموت‌های متحرک 7TV بخوانید و بنویسید، کانال‌ها را در تب نگه دارید و مدیریت کنید — بدون نیاز به مرورگر.',
  tagEmotes: 'ایموت‌های 7TV',
  tagTabs: 'تب‌ها',
  tagModeration: 'مدیریت',
  wispMediaAria: 'باز کردن وب‌سایت Wisp',
  wispAlt: 'لانچر Wisp در حال جست‌وجوی برنامه‌های نصب‌شده',
  wispKind: 'لانچر فوری برنامه',
  wispText:
    'هر جا Alt+Space را فشار دهید، چند حرف تایپ کنید و Enter بزنید. Wisp برنامه‌ها و فایل‌ها را فوراً پیدا می‌کند، موارد دلخواه را با یک کلید در دسترس نگه می‌دارد و پیش از آن‌که به آن فکر کنید ناپدید می‌شود.',
  tagFavorites: 'موارد دلخواه',
  visitSite: 'مشاهدهٔ سایت',
  source: 'منبع',
  download: 'دانلود',
  aboutName: 'دارا',
  aboutRole: 'استریمر Kick · ابزارساز',
  aboutBio:
    'کمی از کامپیوتر سر درمی‌آورم. چیزهایی را که نیاز دارم خودم می‌سازم و با کسانی که همین نیاز را دارند به اشتراک می‌گذارم — اپ‌های بومی، بدون اینکه مرورگری کار را انجام دهد، ساخته‌شده برای استفادهٔ روزمره. وقتی در حال ساختن نیستم، معمولاً در Kick استریم می‌کنم.',
  socialDonate: 'حمایت',
  socialEmail: 'ایمیل',
  footContact: 'تماس',
  footLegal: '© ۲۰۲۶ دارا · ساخته‌شده روی ویندوز، با C++ و QML',
};

const langNodes = Array.from(document.querySelectorAll("[data-i18n]"), (el) => ({
  el,
  key: el.dataset.i18n,
  en: el.innerHTML,
}));

const langAttrs = [];
for (const el of document.querySelectorAll("[data-i18n-attr]")) {
  for (const spec of el.dataset.i18nAttr.split(",")) {
    const [attr, key] = spec.split(":");
    langAttrs.push({ el, attr, key, en: el.getAttribute(attr) });
  }
}

const metaDescription = document.querySelector('meta[name="description"]');
const enTitle = document.title;
const enDescription = metaDescription ? metaDescription.content : "";

function applyLanguage(lang) {
  const fa = lang === "fa";
  const root = document.documentElement;
  root.lang = fa ? "fa" : "en";
  root.dir = fa ? "rtl" : "ltr";

  for (const { el, key, en } of langNodes) {
    el.innerHTML = fa && faCopy[key] !== undefined ? faCopy[key] : en;
  }

  for (const { el, attr, key, en } of langAttrs) {
    el.setAttribute(attr, fa && faCopy[key] !== undefined ? faCopy[key] : en);
  }

  document.title = fa && faCopy.docTitle ? faCopy.docTitle : enTitle;
  if (metaDescription) {
    metaDescription.content = fa && faCopy.docDescription ? faCopy.docDescription : enDescription;
  }

  const toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) {
    const label = toggle.querySelector(".lang__label");
    if (label) label.textContent = fa ? "EN" : "فا";
    toggle.setAttribute("lang", fa ? "en" : "fa");
    toggle.setAttribute("aria-label", fa ? "تغییر به انگلیسی" : "Switch to Farsi");
    toggle.setAttribute("title", fa ? "نمایش این سایت به انگلیسی" : "Show this site in Farsi");
  }
}

let savedLanguage = null;
try {
  const param = new URLSearchParams(location.search).get("lang");
  savedLanguage = param || localStorage.getItem("site-lang");
  if (param === "fa" || param === "en") localStorage.setItem("site-lang", param);
} catch (e) {}

const initialLanguage = savedLanguage === "fa" ? "fa" : "en";
applyLanguage(initialLanguage);

const languageToggle = document.querySelector("[data-lang-toggle]");
if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    const next = document.documentElement.lang === "fa" ? "en" : "fa";
    applyLanguage(next);
    try {
      localStorage.setItem("site-lang", next);
    } catch (e) {}
  });
}
