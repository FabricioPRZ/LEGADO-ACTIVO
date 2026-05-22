'use strict';

const lerp = (a, b, t) => a + (b - a) * t;

/* ── 1. CURSOR ── */
;(function () {
  const dot   = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');
  if (!dot || !trail || 'ontouchstart' in window) {
    if (dot)   dot.style.display   = 'none';
    if (trail) trail.style.display = 'none';
    return;
  }
  let mx = innerWidth / 2, my = innerHeight / 2;
  let tx = mx, ty = my;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function tick () {
    tx = lerp(tx, mx, .15); ty = lerp(ty, my, .15);
    dot.style.left   = mx + 'px'; dot.style.top   = my + 'px';
    trail.style.left = tx + 'px'; trail.style.top = ty + 'px';
    requestAnimationFrame(tick);
  })();
})();

/* ── 2. PARTICLE CANVAS ── */
;(function () {
  const cvs = document.getElementById('bgCanvas');
  if (!cvs) return;
  const ctx = cvs.getContext('2d');
  let W, H;
  const PAL = ['rgba(201,162,39,','rgba(240,208,96,','rgba(200,200,200,','rgba(255,255,255,'];
  const N   = 85;
  const rand = (lo, hi) => Math.random() * (hi - lo) + lo;

  function resize () { W = cvs.width = innerWidth; H = cvs.height = innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  const pts = Array.from({ length: N }, () => ({
    x: rand(0, innerWidth), y: rand(0, innerHeight),
    r: rand(.7, 2.4),
    vx: rand(-.25, .25), vy: rand(-.45, -.08),
    a: rand(.15, .7),
    col: PAL[Math.floor(Math.random() * PAL.length)],
    ph: rand(0, Math.PI * 2), fr: rand(.008, .034),
  }));

  (function draw () {
    ctx.clearRect(0, 0, W, H);
    pts.forEach(p => {
      p.ph += p.fr;
      const a = p.a * (.45 + .55 * Math.sin(p.ph));
      if (p.r > 1.4) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4.5);
        g.addColorStop(0, p.col + a * .55 + ')');
        g.addColorStop(1, p.col + '0)');
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4.5, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.fill();
      }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.col + a + ')'; ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.y < -6) { p.y = H + 6; p.x = rand(0, W); }
      if (p.x < -6 || p.x > W + 6) { p.x = rand(0, W); p.y = rand(0, H); }
    });
    requestAnimationFrame(draw);
  })();
})();

/* ── 3. NAVBAR ── */
;(function () {
  const nav  = document.getElementById('navbar');
  const burg = document.getElementById('burger');
  const lnks = document.getElementById('navLinks');
  window.addEventListener('scroll', () => nav.classList.toggle('stuck', scrollY > 55));
  burg?.addEventListener('click', () => lnks.classList.toggle('open'));
  document.querySelectorAll('.nav-a').forEach(a =>
    a.addEventListener('click', () => lnks.classList.remove('open'))
  );
})();

/* ── 4. HERO 3-D PARALLAX ── */
;(function () {
  const stage = document.getElementById('heroStage');
  if (!stage || 'ontouchstart' in window) return;
  let tX = 0, tY = 0, cX = 0, cY = 0;
  document.addEventListener('mousemove', e => {
    tX = ((e.clientX - innerWidth  / 2) / innerWidth)  *  12;
    tY = ((e.clientY - innerHeight / 2) / innerHeight) * -12;
  });
  (function tick () {
    cX = lerp(cX, tX, .055); cY = lerp(cY, tY, .055);
    stage.style.transform = `rotateX(${cY}deg) rotateY(${cX}deg)`;
    requestAnimationFrame(tick);
  })();
})();

/* ── 5. GOLD TITLE SHIMMER ── */
;(function () {
  const el = document.querySelector('.line-gold');
  if (!el) return;
  let deg = 130;
  (function tick () {
    deg = (deg + .22) % 360;
    el.style.backgroundImage =
      `linear-gradient(${deg}deg,#f0d060 0%,#c9a227 40%,#7a5f0f 70%,#c9a227 100%)`;
    requestAnimationFrame(tick);
  })();
})();

/* ── 6. SCROLL REVEAL ── */
;(function () {
  // Dividers
  const io1 = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
  }, { threshold: .15 });
  document.querySelectorAll('.divider').forEach(el => io1.observe(el));

  // Members
  const io2 = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
  }, { threshold: .12, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.member').forEach(el => io2.observe(el));

  // Videos
  const io3 = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
  }, { threshold: .1 });
  document.querySelectorAll('.video-card').forEach(el => io3.observe(el));

  // Spotify player fade
  const io4 = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: .1 });
  const spPlayer = document.querySelector('.spotify-main-player');
  if (spPlayer) {
    spPlayer.style.opacity = '0';
    spPlayer.style.transform = 'translateY(40px)';
    spPlayer.style.transition = 'opacity .9s ease, transform .9s ease';
    io4.observe(spPlayer);
  }

  // Sec headers
  document.querySelectorAll('.sec-head').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity .8s ease, transform .8s ease';
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: .2 });
    io.observe(el);
  });

  // WA cards
  document.querySelectorAll('.wa-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = `opacity .7s ease ${i * .15}s, transform .7s ease ${i * .15}s`;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: .2 });
    io.observe(el);
  });
})();

/* ── 7. MEMBER GLOW on mouse move ── */
document.querySelectorAll('.member').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const glow = card.querySelector('.member-glow');
    if (!glow) return;
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    glow.style.background =
      `radial-gradient(circle at ${x}% ${y}%, rgba(201,162,39,.22) 0%, transparent 65%)`;
  });
});

/* ── 8. SOCIAL CARD 3-D TILT ── */
document.querySelectorAll('.soc-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const rx = -((e.clientY - r.top  - r.height / 2) / r.height) * 18;
    const ry =  ((e.clientX - r.left - r.width  / 2) / r.width)  * 18;
    card.style.transition = 'transform .07s linear';
    card.style.transform = `perspective(500px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-7px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'all .4s cubic-bezier(.25,.46,.45,.94)';
    card.style.transform  = '';
  });
});

/* ── 9. VIDEO PLAY OVERLAY ── */
function playVideo (btn) {
  const wrap    = btn.closest('.video-frame-wrap');
  const overlay = btn.closest('.video-overlay');
  const video   = wrap ? wrap.querySelector('video') : null;
  if (video) {
    video.play();
    video.controls = true;
  }
  if (overlay) overlay.classList.add('hidden');
}
window.playVideo = playVideo; // expose for inline onclick

/* ── 10. PLACEHOLDER SVG ── */
function mkPH (initials) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="530" viewBox="0 0 400 530">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1a1a1a"/><stop offset="1" stop-color="#0e0d00"/>
    </linearGradient></defs>
    <rect width="400" height="530" fill="url(#g)"/>
    <circle cx="200" cy="195" r="90" fill="none" stroke="#c9a227" stroke-width="1.5" opacity=".5"/>
    <circle cx="200" cy="195" r="62" fill="#1a1800"/>
    <text x="200" y="212" font-family="serif" font-size="38" fill="#c9a227"
      text-anchor="middle" font-weight="bold">${initials}</text>
    <ellipse cx="200" cy="440" rx="130" ry="90" fill="#1a1800" stroke="#c9a227" stroke-width="1" opacity=".4"/>
    <text x="200" y="515" font-family="serif" font-size="14" fill="#c9a227"
      text-anchor="middle" letter-spacing="4" opacity=".45">LEGADO ACTIVO</text>
  </svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg.trim());
}
window.mkPH = mkPH;

document.querySelectorAll('.member-photo').forEach(img => {
  img.addEventListener('error', function () {
    const init = this.alt.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    this.src = mkPH(init);
    this.onerror = null;
  });
});

/* ── HERO entrance ── */
document.addEventListener('DOMContentLoaded', () => {
  const items = [
    document.querySelector('.hero-tag-wrap'),
    document.querySelector('.line-white'),
    document.querySelector('.line-gold'),
    document.querySelector('.hero-sub'),
    ...document.querySelectorAll('.hero-btns .btn'),
    document.querySelector('.scroll-cue'),
  ];
  items.forEach((el, i) => {
    if (!el) return;
    el.style.opacity   = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'opacity .8s ease, transform .8s ease';
      el.style.opacity    = '1';
      el.style.transform  = 'translateY(0)';
    }, 300 + i * 160);
  });

  // Spotify note fade
  const spNote = document.querySelector('.sp-note');
  if (spNote) {
    spNote.style.opacity = '0';
    spNote.style.transition = 'opacity .8s ease 1s';
    setTimeout(() => { spNote.style.opacity = '1'; }, 200);
  }

  console.log('%c🎵 LEGADO ACTIVO', 'color:#c9a227;font-size:1.5rem;font-weight:bold;font-family:serif');
  console.log('%cMúsica Sierreña · landing v2', 'color:#888;font-size:.85rem');
});