/* ==========================================================
   ICONIC TÜRKİYE — business-card QR page
   Shutter intro, particles, rotating headline, TR / EN / AR,
   light / dark — same behaviour as the main site.
   ========================================================== */
const PHONE = '905013450175';
const SITE = 'https://iconicinf.netlify.app/';

const I18N = {
    en: {
        'hero.title1': 'We make brands',
        'hero.words': ['iconic', 'viral', 'unforgettable', 'grow'],
        'hero.desc': 'Social media, design, video, websites and apps — crafted in Türkiye for brands that refuse to blend in.',
        'tag.social': 'Social Media', 'tag.brand': 'Branding', 'tag.video': 'Video', 'tag.web': 'Web & Apps',
        'q.call': 'Call', 'q.web': 'Website',
        'contact.eyebrow': 'Let\'s talk',
        'contact.web': 'Visit our website', 'contact.wa': 'Chat on WhatsApp', 'contact.ig': 'Follow on Instagram', 'contact.call': 'Call us',
        'contact.waMsg': 'Hi Iconic! I\'d like to talk about a project.',
        'save': 'Save contact', 'share': 'Share', 'copied': 'Link copied',
        'meta.title': 'Iconic Türkiye — Contact'
    },
    tr: {
        'hero.title1': 'Markaları',
        'hero.words': ['ikonik yapıyoruz', 'viral yapıyoruz', 'unutulmaz yapıyoruz', 'büyütüyoruz'],
        'hero.desc': 'Sosyal medya, tasarım, video, web sitesi ve mobil uygulama — kalabalıkta kaybolmak istemeyen markalar için Türkiye\'den.',
        'tag.social': 'Sosyal Medya', 'tag.brand': 'Marka', 'tag.video': 'Video', 'tag.web': 'Web & Uygulama',
        'q.call': 'Ara', 'q.web': 'Web sitesi',
        'contact.eyebrow': 'Konuşalım',
        'contact.web': 'Web sitemizi ziyaret edin', 'contact.wa': 'WhatsApp\'tan yazın', 'contact.ig': 'Instagram\'da takip edin', 'contact.call': 'Bizi arayın',
        'contact.waMsg': 'Merhaba Iconic! Bir proje hakkında konuşmak istiyorum.',
        'save': 'Rehbere kaydet', 'share': 'Paylaş', 'copied': 'Bağlantı kopyalandı',
        'meta.title': 'Iconic Türkiye — İletişim'
    },
    ar: {
        'hero.title1': 'نجعل علامتك',
        'hero.words': ['أيقونية', 'منتشرة', 'لا تُنسى', 'تنمو'],
        'hero.desc': 'سوشيال ميديا، تصميم، فيديو، مواقع وتطبيقات — من تركيا لعلامات تجارية ترفض أن تكون عادية.',
        'tag.social': 'سوشيال ميديا', 'tag.brand': 'هوية بصرية', 'tag.video': 'فيديو', 'tag.web': 'مواقع وتطبيقات',
        'q.call': 'اتصال', 'q.web': 'الموقع',
        'contact.eyebrow': 'لنتحدث',
        'contact.web': 'زر موقعنا', 'contact.wa': 'راسلنا على واتساب', 'contact.ig': 'تابعنا على إنستغرام', 'contact.call': 'اتصل بنا',
        'contact.waMsg': 'مرحباً Iconic! أريد التحدث عن مشروع.',
        'save': 'حفظ جهة الاتصال', 'share': 'مشاركة', 'copied': 'تم نسخ الرابط',
        'meta.title': 'Iconic تركيا — تواصل معنا'
    }
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let currentLang = 'en';

/* ---------------- Language ---------------- */
function detectLang() {
    try { const s = localStorage.getItem('iconic-lang'); if (s && I18N[s]) return s; } catch (e) {}
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return I18N[nav] ? nav : 'en';
}
const waUrl = () => `https://wa.me/${PHONE}?text=${encodeURIComponent(I18N[currentLang]['contact.waMsg'])}`;

function setLang(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = 'ltr';   // layout stays; only the words change (as on the site)
    $$('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
    $$('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    $$('[data-wa]').forEach(a => a.href = waUrl());
    document.title = dict['meta.title'];
    try { localStorage.setItem('iconic-lang', lang); } catch (e) {}
    positionLangPill();
    startRotator();
}

let pillReady = false;
function positionLangPill(target) {
    const pill = $('.lang-pill'), btn = target || $('.lang-btn.active');
    if (!pill || !btn) return;
    if (!pillReady) pill.classList.add('no-anim');
    pill.style.left = btn.offsetLeft + 'px';
    pill.style.width = btn.offsetWidth + 'px';
    if (!pillReady) { void pill.offsetWidth; pill.classList.remove('no-anim'); pillReady = true; }
}

let langBusy = false;
function switchLang(lang) {
    if (lang === currentLang || langBusy) return;
    if (reduceMotion) { setLang(lang); return; }
    langBusy = true;
    positionLangPill($(`.lang-btn[data-lang="${lang}"]`));
    document.body.classList.add('lang-out');
    setTimeout(() => {
        setLang(lang);
        document.body.classList.replace('lang-out', 'lang-in');
        setTimeout(() => { document.body.classList.remove('lang-in'); langBusy = false; }, 520);
    }, 230);
}

/* ---------------- Rotating headline word ---------------- */
let rotatorTimer = null, rotatorRun = 0;
function startRotator() {
    const el = $('#rotator');
    const words = I18N[currentLang]['hero.words'];
    let i = 0;
    const run = ++rotatorRun;
    el.classList.remove('out', 'in');
    el.textContent = words[0];
    clearInterval(rotatorTimer);
    if (reduceMotion) return;
    rotatorTimer = setInterval(() => {
        i = (i + 1) % words.length;
        el.classList.add('out');
        setTimeout(() => {
            if (run !== rotatorRun) return;
            el.textContent = words[i];
            el.classList.remove('out');
            el.classList.add('in');
            void el.offsetWidth;
            el.classList.remove('in');
        }, 350);
    }, 2600);
}

/* ---------------- Camera shutter (hexagon aperture from the logo) ---------------- */
function makeShutter(g, R) {
    const NS = 'http://www.w3.org/2000/svg', C = 50, N = 6;
    const mk = (tag, cls) => { const e = document.createElementNS(NS, tag); e.setAttribute('class', cls); g.appendChild(e); return e; };
    const disc = mk('path', 'blades'); disc.setAttribute('fill-rule', 'evenodd');
    const edges = Array.from({ length: N }, () => mk('line', 'edge'));
    const circle = `M${C - R},${C}a${R},${R} 0 1,0 ${2 * R},0a${R},${R} 0 1,0 ${-2 * R},0Z`;
    function setOpen(r, rot = 0) {
        r = Math.max(0.01, r);
        const pts = Array.from({ length: N }, (_, i) => {
            const a = (i / N) * Math.PI * 2 - Math.PI / 2 + rot;
            return [C + r * Math.cos(a), C + r * Math.sin(a)];
        });
        disc.setAttribute('d', circle + 'M' + pts.map(p => p.map(v => v.toFixed(3)).join(',')).join('L') + 'Z');
        pts.forEach((p, i) => {
            const q = pts[(i + 1) % N], e = edges[i];
            const fx = q[0] - C, fy = q[1] - C;
            if (fx * fx + fy * fy >= R * R) {
                ['x1', 'x2'].forEach(k => e.setAttribute(k, q[0])); ['y1', 'y2'].forEach(k => e.setAttribute(k, q[1]));
                return;
            }
            let dx = q[0] - p[0], dy = q[1] - p[1];
            const len = Math.hypot(dx, dy); dx /= len; dy /= len;
            const b = fx * dx + fy * dy, c = fx * fx + fy * fy - R * R;
            const t = -b + Math.sqrt(b * b - c);
            e.setAttribute('x1', p[0]); e.setAttribute('y1', p[1]);
            e.setAttribute('x2', q[0] + dx * t); e.setAttribute('y2', q[1] + dy * t);
        });
    }
    return { setOpen };
}

function animateValue(from, to, dur, onUpdate, done, ease = k => 1 - Math.pow(1 - k, 4)) {
    const t0 = performance.now();
    (function step(now) {
        const k = Math.min(1, (now - t0) / dur);
        onUpdate(from + (to - from) * ease(k));
        if (k < 1) requestAnimationFrame(step); else if (done) done();
    })(t0);
}

function initIntro() {
    const overlay = $('.shutter-overlay');
    const SO_R = 120, SO_OPEN = 140;
    const sh = makeShutter($('#soShutter'), SO_R);
    const to = (a, b, d, done, ease) => animateValue(a, b, d, r => sh.setOpen(r, (1 - r / SO_OPEN) * 1.05), done, ease);
    const finish = () => { overlay.classList.add('hidden'); document.body.classList.remove('is-loading'); };
    sh.setOpen(0, 1.05);
    const start = () => document.body.classList.add('loaded');
    if (reduceMotion) { start(); finish(); return; }
    // focus: a small peek, a flicker, then wide open
    setTimeout(() => to(0, 7, 700, null, k => 1 - Math.pow(1 - k, 3)), 250);
    setTimeout(() => to(7, 3, 220), 1050);
    setTimeout(() => { start(); to(3, SO_OPEN, 1000, finish); }, 1300);
}

/* ---------------- Gold particles ---------------- */
function initParticles() {
    const canvas = $('#particles');
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext('2d');
    let w, h, parts = [], pointer = { x: -9999, y: -9999 };
    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = innerWidth; h = innerHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.round(Math.min(70, (w * h) / 9000));
        parts = Array.from({ length: count }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
            r: Math.random() * 1.6 + .4, a: Math.random() * .5 + .2
        }));
    }
    const move = (x, y) => { pointer.x = x; pointer.y = y; };
    addEventListener('pointermove', e => move(e.clientX, e.clientY), { passive: true });
    addEventListener('touchmove', e => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    addEventListener('touchend', () => move(-9999, -9999));
    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < parts.length; i++) {
            const p = parts[i];
            const dx = p.x - pointer.x, dy = p.y - pointer.y, d = Math.hypot(dx, dy);
            if (d < 110) { p.x += dx / d * 1.4; p.y += dy / d * 1.4; }
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = w; if (p.x > w) p.x = 0; if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(232, 194, 127, ${p.a})`; ctx.fill();
            for (let j = i + 1; j < parts.length; j++) {
                const q = parts[j], dd = Math.hypot(p.x - q.x, p.y - q.y);
                if (dd < 100) {
                    ctx.strokeStyle = `rgba(196, 146, 76, ${(1 - dd / 100) * .18})`;
                    ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }
    addEventListener('resize', resize);
    resize(); draw();
}

/* ---------------- Glow follows the finger / tilt ---------------- */
function initGlow() {
    if (reduceMotion) return;
    const glow = $('.glow');
    const set = (x, y) => { glow.style.setProperty('--mx', x + 'px'); glow.style.setProperty('--my', y + 'px'); };
    addEventListener('pointermove', e => set((e.clientX / innerWidth - .5) * 60, (e.clientY / innerHeight - .5) * 60), { passive: true });
    addEventListener('deviceorientation', e => {
        if (e.gamma == null) return;
        set(Math.max(-30, Math.min(30, e.gamma)) * 1.5, Math.max(-30, Math.min(30, (e.beta || 0) - 45)) * 1.5);
    });
}

/* ---------------- Cards: viewfinder blink on appear, fill on tap ---------------- */
function initCards() {
    const cards = $$('.cta-card');
    cards.forEach((c, i) => c.style.setProperty('--vfd', (1.5 + i * .12) + 's'));
    setTimeout(() => cards.forEach(c => c.classList.add('in-view')), 50);
    cards.forEach(c => {
        c.addEventListener('touchstart', () => c.classList.add('tap'), { passive: true });
        ['touchend', 'touchcancel'].forEach(ev => c.addEventListener(ev, () => setTimeout(() => c.classList.remove('tap'), 350)));
    });
}

/* ---------------- Share ---------------- */
function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove('show'), 2200);
}
function initShare() {
    $('#shareBtn').addEventListener('click', async () => {
        const url = location.href.split('#')[0];
        if (navigator.share) {
            try { await navigator.share({ title: 'Iconic Türkiye', text: 'Not just media… it\'s Iconic', url }); } catch (e) {}
            return;
        }
        try { await navigator.clipboard.writeText(url); toast(I18N[currentLang].copied); } catch (e) { toast(url); }
    });
}

/* ---------------- Theme ---------------- */
function applyTheme(theme) {
    const root = document.documentElement;
    if (theme === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme;
    $('meta[name="theme-color"]').content = theme === 'light' ? '#f6f1e8' : '#0a0806';
    try { localStorage.setItem('iconic-theme', theme); } catch (e) {}
}
function initTheme() {
    applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    $('.theme-toggle').addEventListener('click', e => {
        const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
        if (!document.startViewTransition || reduceMotion) { applyTheme(next); return; }
        // new theme opens through a rotating hexagon, like the site
        const r = e.currentTarget.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const R = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) * 1.25;
        const hex = (rad, rot) => 'polygon(' + Array.from({ length: 6 }, (_, i) => {
            const a = i / 6 * Math.PI * 2 + rot;
            return `${(cx + rad * Math.cos(a)).toFixed(1)}px ${(cy + rad * Math.sin(a)).toFixed(1)}px`;
        }).join(',') + ')';
        document.startViewTransition(() => applyTheme(next)).ready.then(() => {
            document.documentElement.animate(
                { clipPath: [hex(0, 0), hex(R, Math.PI / 3)] },
                { duration: 800, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' }
            );
        });
    });
}

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
    $('#year').textContent = new Date().getFullYear();
    setLang(detectLang());
    $$('.lang-btn').forEach(b => b.addEventListener('click', () => switchLang(b.dataset.lang)));
    addEventListener('resize', () => positionLangPill());
    if (document.fonts) document.fonts.ready.then(() => positionLangPill());
    initTheme();
    initIntro();
    initParticles();
    initGlow();
    initCards();
    initShare();
    const bar = $(".topbar");
    const onScroll = () => bar.classList.toggle("scrolled", scrollY > 20);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
});
