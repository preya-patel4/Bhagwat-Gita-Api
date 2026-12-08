/**
 * Bhagavad Gita — Home Page Animation Engine
 * Particles, mandala, typewriter, scroll reveals, counters, carousels, live demos
 */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Preloader ---------- */
  function hidePreloader() {
    const pre = $('#preloader');
    if (pre && !pre.classList.contains('hide')) {
      pre.classList.add('hide');
      setTimeout(() => pre.remove(), 900);
    }
  }
  window.addEventListener('load', () => setTimeout(hidePreloader, 450));
  setTimeout(hidePreloader, 2200); // safety fallback

  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initParticles();
    buildMandala();
    initHeroParallax();
    initTypewriter();
    initMarquee();
    initReveal();
    initCounters();
    initPortalSpotlight();
    initWordReveal();
    initTimeline();
    initFlipCards();
    initChapters();
    initQuoteCarousel();
    initAiDemo();
    initDonateGoal();
    initApiTyping();
  });

  /* ---------- Scroll progress & back-to-top ---------- */
  function initScrollProgress() {
    const bar = $('#scrollProgress');
    const btn = $('#backToTop');
    const ring = btn ? $('.ring-fg', btn) : null;
    const C = 2 * Math.PI * 22;
    if (ring) { ring.style.strokeDasharray = C; ring.style.strokeDashoffset = C; }

    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      if (bar) bar.style.width = (p * 100) + '%';
      if (btn) {
        btn.classList.toggle('show', h.scrollTop > 600);
        if (ring) ring.style.strokeDashoffset = C * (1 - p);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (btn) btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Hero particle field (golden dust & teal sparks) ---------- */
  function initParticles() {
    const canvas = $('#heroParticles');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    let w, h, dpr, particles = [], running = true, mouse = { x: -999, y: -999 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.floor((w * h) / 12000));
      particles = Array.from({ length: count }, () => spawn(true));
    }

    function spawn(randomY) {
      const gold = Math.random() < 0.6;
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + 10,
        r: Math.random() * 1.8 + 0.4,
        vy: -(Math.random() * 0.35 + 0.08),
        vx: (Math.random() - 0.5) * 0.15,
        phase: Math.random() * Math.PI * 2,
        color: gold ? '230, 207, 156' : '159, 220, 214'
      };
    }

    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.02;
        p.x += p.vx + Math.sin(p.phase) * 0.12;
        p.y += p.vy;

        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          p.x += (dx / dist) * 1.2;
          p.y += (dy / dist) * 1.2;
        }
        if (p.y < -10 || p.x < -10 || p.x > w + 10) particles[i] = spawn(false);

        const alpha = 0.35 + Math.sin(p.phase * 1.5) * 0.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${Math.max(alpha, 0.08)})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${p.color}, 0.8)`;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // gentle constellation lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 6400) {
            ctx.strokeStyle = `rgba(159, 220, 214, ${0.08 * (1 - d2 / 6400)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }

    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      hero.style.setProperty('--mx', mouse.x + 'px');
      hero.style.setProperty('--my', mouse.y + 'px');
    });
    hero.addEventListener('mouseleave', () => { mouse.x = mouse.y = -999; });

    new IntersectionObserver((entries) => {
      const vis = entries[0].isIntersecting;
      if (vis && !running) { running = true; requestAnimationFrame(frame); }
      else if (!vis) running = false;
    }).observe(hero);

    window.addEventListener('resize', debounce(resize, 200));
    resize();
    requestAnimationFrame(frame);
  }

  /* ---------- Mandala petals ---------- */
  function buildMandala() {
    const outer = $('#mandalaPetalsOuter');
    const inner = $('#mandalaPetalsInner');
    const spokes = $('#mandalaSpokes');
    const ns = 'http://www.w3.org/2000/svg';
    if (outer) {
      for (let i = 0; i < 24; i++) {
        const p = document.createElementNS(ns, 'path');
        p.setAttribute('d', 'M250 250 C 268 180, 262 110, 250 52 C 238 110, 232 180, 250 250 Z');
        p.setAttribute('class', 'petal');
        p.setAttribute('transform', `rotate(${i * 15} 250 250)`);
        outer.appendChild(p);
      }
    }
    if (inner) {
      for (let i = 0; i < 12; i++) {
        const p = document.createElementNS(ns, 'path');
        p.setAttribute('d', 'M250 250 C 280 205, 275 150, 250 118 C 225 150, 220 205, 250 250 Z');
        p.setAttribute('class', 'petal-inner');
        p.setAttribute('transform', `rotate(${i * 30 + 15} 250 250)`);
        inner.appendChild(p);
      }
    }
    if (spokes) {
      for (let i = 0; i < 36; i++) {
        const l = document.createElementNS(ns, 'line');
        l.setAttribute('x1', 250); l.setAttribute('y1', 22);
        l.setAttribute('x2', 250); l.setAttribute('y2', 36);
        l.setAttribute('class', 'spoke');
        l.setAttribute('transform', `rotate(${i * 10} 250 250)`);
        spokes.appendChild(l);
      }
    }
  }

  function initHeroParallax() {
    const visual = $('#heroVisual');
    const hero = $('.home-hero');
    if (!visual || !hero || prefersReduced) return;
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      visual.style.transform = `translate(${x * -24}px, ${y * -24}px) rotateX(${y * 6}deg) rotateY(${x * -6}deg)`;
    });
    hero.addEventListener('mouseleave', () => { visual.style.transform = ''; });
  }

  /* ---------- Typewriter ---------- */
  function initTypewriter() {
    const el = $('#typedText');
    if (!el) return;
    const words = ['Conquer Your Fear.', 'Find Your Dharma.', 'Act Without Attachment.', 'Discover Inner Peace.', 'Master Your Mind.'];
    if (prefersReduced) { el.textContent = words[0]; return; }
    let wi = 0, ci = 0, deleting = false;
    function tick() {
      const word = words[wi];
      el.textContent = word.slice(0, ci);
      if (!deleting && ci < word.length) { ci++; setTimeout(tick, 70); }
      else if (!deleting && ci === word.length) { deleting = true; setTimeout(tick, 2000); }
      else if (deleting && ci > 0) { ci--; setTimeout(tick, 35); }
      else { deleting = false; wi = (wi + 1) % words.length; setTimeout(tick, 350); }
    }
    setTimeout(tick, 900);
  }

  /* ---------- Quote marquee ---------- */
  function initMarquee() {
    const track = $('#marqueeTrack');
    if (!track || !window.GITA_DATA || !window.GITA_DATA.quotes) return;
    const items = window.GITA_DATA.quotes.slice(0, 14).map(q => {
      const text = q.text.length > 110 ? q.text.slice(0, 107) + '…' : q.text;
      return `<span class="marquee-item"><span class="sep">ॐ</span>“${text}” <strong>${q.source}</strong></span>`;
    }).join('');
    track.innerHTML = items + items; // duplicate for seamless loop
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const els = $$('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
    if (prefersReduced || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    els.forEach(e => io.observe(e));
  }

  /* ---------- Animated counters ---------- */
  function initCounters() {
    const els = $$('[data-count]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        io.unobserve(el);
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        if (prefersReduced) { el.textContent = target.toLocaleString() + suffix; return; }
        const dur = 2000, start = performance.now();
        (function step(now) {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = Math.round(target * eased).toLocaleString() + suffix;
          if (t < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.5 });
    els.forEach(e => io.observe(e));
  }

  /* ---------- Portal card spotlight ---------- */
  function initPortalSpotlight() {
    $$('.portal-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Sanskrit word-by-word reveal ---------- */
  function initWordReveal() {
    $$('.word-reveal').forEach(el => {
      let i = 0;
      el.innerHTML = el.innerHTML.split(/(<br\s*\/?>)/i).map(part => {
        if (/^<br/i.test(part)) return part;
        return part.trim().split(/\s+/).filter(Boolean).map(w => `<span class="w" style="--i:${i++}">${w}</span>`).join(' ');
      }).join('');
      if (prefersReduced) { el.classList.add('in'); return; }
      const io = new IntersectionObserver((en) => {
        if (en[0].isIntersecting) { el.classList.add('in'); io.disconnect(); }
      }, { threshold: 0.4 });
      io.observe(el);
    });
  }

  /* ---------- Story timeline ---------- */
  function initTimeline() {
    const tl = $('#storyTimeline');
    if (!tl) return;
    const prog = $('.timeline-progress', tl);
    const items = $$('.timeline-item', tl);
    const update = () => {
      const r = tl.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.6 - r.top) / r.height, 0), 1);
      if (prog) prog.style.height = (p * 100) + '%';
      items.forEach(it => {
        const ir = it.getBoundingClientRect();
        if (ir.top < vh * 0.62) it.classList.add('in');
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- Flip cards (tap support on touch) ---------- */
  function initFlipCards() {
    $$('.flip-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        card.classList.toggle('flipped');
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.classList.toggle('flipped'); }
      });
    });
  }

  /* ---------- Chapters grid with filter + 3D tilt ---------- */
  function initChapters() {
    const grid = $('#chapterGrid');
    if (!grid || !window.GITA_DATA) return;
    const tabs = $$('.yoga-filter-tab');

    function render(filter) {
      const list = filter === 'all'
        ? window.GITA_DATA.chapters
        : window.GITA_DATA.chapters.filter(c => c.category === filter);
      grid.innerHTML = list.map((ch, i) => `
        <div class="col-12 col-md-6 col-lg-4" style="--i:${i}">
          <a href="${ch.slug}" class="chapter-card-premium text-decoration-none" data-tilt>
            <span class="ch-big-num">${String(ch.number).padStart(2, '0')}</span>
            <div>
              <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="ch-number">Chapter ${ch.number}</span>
                <span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle">${ch.category}</span>
              </div>
              <h3 class="mb-1">${ch.name}</h3>
              <div class="sanskrit-text text-orange small mb-2">${ch.sanskrit} • ${ch.translation}</div>
              <p class="ch-desc">${ch.summary.substring(0, 130)}…</p>
            </div>
            <div class="chapter-meta-footer">
              <span><i class="bi bi-list-ul me-1"></i> ${ch.verses_count} Verses</span>
              <span class="text-orange fw-bold">Read Chapter <i class="bi bi-arrow-right"></i></span>
            </div>
          </a>
        </div>`).join('');
    }

    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      render(tab.dataset.filter);
    }));
    render('all');

    if (prefersReduced) return;
    grid.addEventListener('mousemove', (e) => {
      const card = e.target.closest('[data-tilt]');
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('tilting');
      card.style.transform = `perspective(900px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) translateY(-6px)`;
    });
    grid.addEventListener('mouseout', (e) => {
      const card = e.target.closest('[data-tilt]');
      if (card && !card.contains(e.relatedTarget)) {
        card.classList.remove('tilting');
        card.style.transform = '';
      }
    });
  }

  /* ---------- Quote carousel ---------- */
  function initQuoteCarousel() {
    const stage = $('#quoteStage');
    const dotsWrap = $('#quoteDots');
    const progress = $('#quoteProgress');
    if (!stage || !window.GITA_DATA || !window.GITA_DATA.quotes) return;
    const quotes = window.GITA_DATA.quotes.slice(0, 8);
    stage.innerHTML = quotes.map((q, i) => `
      <div class="quote-slide${i === 0 ? ' active' : ''}">
        <span class="cat">${q.category}</span>
        <blockquote>“${q.text}”</blockquote>
        <div class="src">— ${q.source}</div>
      </div>`).join('');
    dotsWrap.innerHTML = quotes.map((_, i) => `<button class="q-dot${i === 0 ? ' active' : ''}" aria-label="Quote ${i + 1}"></button>`).join('');

    const slides = $$('.quote-slide', stage);
    const dots = $$('.q-dot', dotsWrap);
    let idx = 0, timer = null, startTs = 0;
    const DURATION = 6500;

    function go(n) {
      slides[idx].classList.remove('active');
      dots[idx].classList.remove('active');
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add('active');
      dots[idx].classList.add('active');
      restart();
    }
    function restart() {
      clearInterval(timer);
      startTs = performance.now();
      if (prefersReduced) return;
      timer = setInterval(() => go(idx + 1), DURATION);
    }
    (function animateProgress(now) {
      if (progress && !prefersReduced) progress.style.width = Math.min(((now - startTs) / DURATION) * 100, 100) + '%';
      requestAnimationFrame(animateProgress);
    })(performance.now());

    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
    const prev = $('#quotePrev'), next = $('#quoteNext');
    if (prev) prev.addEventListener('click', () => go(idx - 1));
    if (next) next.addEventListener('click', () => go(idx + 1));
    const listen = $('#quoteListen');
    if (listen) listen.addEventListener('click', () => window.speakText && window.speakText(quotes[idx].text));
    restart();
  }

  /* ---------- Gita AI live conversation demo ---------- */
  function initAiDemo() {
    const body = $('#aiDemoBody');
    if (!body) return;
    const script = [
      { who: 'user', text: 'I feel anxious about my career and future results.' },
      { who: 'bot', text: '<strong>BG 2.47</strong> — Krishna says your right is to the action alone, never to its fruits. Pour your full energy into today’s task; release the outcome. Anxiety lives in the future — peace lives in present action.' },
      { who: 'user', text: 'How do I calm my restless mind?' },
      { who: 'bot', text: '<strong>BG 6.35</strong> — The mind is restless, but it is mastered through <em>Abhyasa</em> (steady practice) and <em>Vairagya</em> (detachment). Start with 10 mindful breaths each morning.' }
    ];
    let started = false;

    async function play() {
      while (true) {
        body.innerHTML = '';
        for (const m of script) {
          if (m.who === 'bot') {
            const t = addMsg('bot', '<span class="typing-dots"><span></span><span></span><span></span></span>');
            await wait(1500);
            t.innerHTML = m.text;
          } else {
            await wait(700);
            addMsg('user', m.text);
          }
          await wait(1700);
        }
        await wait(4000);
      }
    }
    function addMsg(who, html) {
      const d = document.createElement('div');
      d.className = `demo-msg ${who}`;
      d.innerHTML = html;
      body.appendChild(d);
      while (body.scrollHeight > body.clientHeight + 4 && body.children.length > 1) body.removeChild(body.firstElementChild);
      return d;
    }
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting && !started) { started = true; play(); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(body);
  }

  /* ---------- Donation goal ---------- */
  function initDonateGoal() {
    const fill = $('#goalFill');
    if (!fill) return;
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) { fill.style.width = fill.dataset.goal + '%'; io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(fill);
  }

  /* ---------- API code typing ---------- */
  function initApiTyping() {
    const el = $('#apiCode');
    if (!el) return;
    const html =
`<span class="k">GET</span> /v1/verses/2/47

{
  <span class="k">"chapter"</span>: <span class="n">2</span>,
  <span class="k">"verse"</span>: <span class="n">47</span>,
  <span class="k">"sanskrit"</span>: <span class="s">"कर्मण्येवाधिकारस्ते मा फलेषु कदाचन"</span>,
  <span class="k">"translation"</span>: <span class="s">"You have a right to action alone,
                  never to its fruits."</span>,
  <span class="k">"theme"</span>: <span class="s">"Nishkama Karma"</span>
}`;
    if (prefersReduced) { el.innerHTML = html; return; }
    // Tokenise into tags and characters so markup is never broken mid-typing
    const tokens = html.match(/<[^>]+>|[\s\S]/g);
    let i = 0, out = '';
    const io = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      (function type() {
        let budget = 3;
        while (i < tokens.length && budget > 0) {
          out += tokens[i];
          if (tokens[i][0] !== '<') budget--;
          i++;
        }
        el.innerHTML = out + '<span class="code-caret"></span>';
        if (i < tokens.length) setTimeout(type, 18);
      })();
    }, { threshold: 0.4 });
    io.observe(el);
  }

  /* ---------- Helpers ---------- */
  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }
  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
})();
