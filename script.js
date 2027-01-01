// ==========================================================================
// OFFLINEDEVC — INTERACTIVE JAVASCRIPT WITH ROBUST THEME SWITCHER
// Minimalist, Clean UX/UI for Cybersecurity Technical Documentation
// ==========================================================================

// Helper: Safely get theme with fallback
function getStoredTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch (e) {}

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

// Helper: Safely save theme
function storeTheme(theme) {
  try {
    localStorage.setItem('theme', theme);
  } catch (e) {}
}

// Immediate Theme Execution (Prevents FOUT)
(() => {
  const currentTheme = getStoredTheme();
  document.documentElement.setAttribute('data-theme', currentTheme);
})();

document.addEventListener('DOMContentLoaded', () => {

  // 0. Hero Interactive Cyber-Mesh & Sonar Water Ripple Canvas
  const heroEl = document.querySelector('.hero');
  if (heroEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-water-canvas';
    heroEl.insertBefore(canvas, heroEl.firstChild);
    const ctx = canvas.getContext('2d', { alpha: true });

    const SPACING = 28;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];

    const pointer = {
      x: -9999, y: -9999,
      tx: -9999, ty: -9999,
      active: false,
      strength: 0
    };
    const pings = [];

    const isDarkTheme = () => {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr) return attr === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    };

    const buildGrid = () => {
      width = heroEl.clientWidth;
      height = heroEl.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) * 0.5;
      const offsetY = (height - (rows - 1) * SPACING) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * SPACING;
          const oy = offsetY + r * SPACING;
          nodes.push({
            ox, oy,
            x: ox, y: oy,
            vx: 0, vy: 0,
            col: c, row: r,
            phase: c * 0.32 + r * 0.24
          });
        }
      }
    };

    buildGrid();
    if (window.ResizeObserver) {
      new ResizeObserver(buildGrid).observe(heroEl);
    } else {
      window.addEventListener('resize', buildGrid);
    }

    heroEl.addEventListener('mouseenter', (e) => {
      const rect = heroEl.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      if (pointer.x < -1000) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.active = true;
    });

    heroEl.addEventListener('mousemove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      pointer.active = true;
    });

    heroEl.addEventListener('mouseleave', () => {
      pointer.active = false;
    });

    heroEl.addEventListener('mousedown', (e) => {
      const rect = heroEl.getBoundingClientRect();
      pings.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        speed: 420,
        maxRadius: Math.max(width, height) * 0.95
      });
    });

    let lastTime = performance.now();
    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Smooth pointer tracking
      const lerp = 1 - Math.exp(-14 * dt);
      pointer.x += (pointer.tx - pointer.x) * lerp;
      pointer.y += (pointer.ty - pointer.y) * lerp;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * (1 - Math.exp(-8 * dt));

      const dark = isDarkTheme();
      const baseRgb = dark ? '226, 232, 240' : '26, 26, 26';
      const accentRgb = dark ? '74, 222, 128' : '22, 163, 74'; // subtle cyber-terminal emerald accent

      // Advance pings & draw crisp sonar/water concentric rings
      for (let i = pings.length - 1; i >= 0; i--) {
        const p = pings[i];
        p.radius += p.speed * dt;
        const progress = p.radius / p.maxRadius;
        if (progress >= 1) {
          pings.splice(i, 1);
          continue;
        }
        const fade = Math.pow(1 - progress, 1.8);

        // Primary crisp ripple ring
        ctx.strokeStyle = `rgba(${accentRgb}, ${(fade * 0.35).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Secondary trailing echo ring
        if (p.radius > 28) {
          ctx.strokeStyle = `rgba(${baseRgb}, ${(fade * 0.16).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius - 28, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Update node positions with smooth harmonic wave + cursor/ping physics
      const stiffness = 95;
      const damp = Math.exp(-8.5 * dt);
      const activeNodes = [];
      const hasPings = pings.length > 0;
      const pActive = pointer.strength > 0.01;

      // Subtle idle cyber-wave sweeping across the hero
      const sweepX = ((t * 140) % (width + 400)) - 200;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        // Gentle water-surface harmonic motion
        const waveY = Math.sin(t * 1.1 + n.phase) * 1.6;
        const waveX = Math.cos(t * 0.9 + n.phase * 0.8) * 1.2;

        let fx = (n.ox + waveX - n.x) * stiffness;
        let fy = (n.oy + waveY - n.y) * stiffness;
        let energy = 0;

        // Subtle idle horizontal sweep highlight
        const sweepDist = Math.abs(n.ox - sweepX);
        if (sweepDist < 170) {
          const sweepNorm = 1 - sweepDist / 170;
          energy = Math.max(energy, sweepNorm * 0.55);
          if (!pActive && sweepDist < 95) {
            activeNodes.push({ n, norm: (1 - sweepDist / 95) * 0.75 });
          }
        }

        // Cursor field: smooth radial push + node activation
        if (pActive) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 28900 && distSq > 0.01) { // 170px radius
            const dist = Math.sqrt(distSq);
            const norm = 1 - dist / 170;
            const smooth = norm * norm * (3 - 2 * norm);
            const push = smooth * 180 * pointer.strength;
            fx += (dx / dist) * push;
            fy += (dy / dist) * push;
            energy = Math.max(energy, smooth * pointer.strength);
            if (dist < 135) {
              activeNodes.push({ n, norm: (1 - dist / 135) * pointer.strength });
            }
          }
        }

        // Click sonar/water ripple wave impulse
        if (hasPings) {
          for (let j = 0; j < pings.length; j++) {
            const p = pings[j];
            const dx = n.x - p.x;
            const dy = n.y - p.y;
            const dist = Math.hypot(dx, dy);
            const delta = dist - p.radius;
            if (Math.abs(delta) < 55 && dist > 0.01) {
              const life = 1 - p.radius / p.maxRadius;
              const crest = Math.cos((delta / 55) * Math.PI * 0.5) * life;
              fx += (dx / dist) * crest * 420;
              fy += (dy / dist) * crest * 420;
              energy = Math.max(energy, Math.abs(crest));
            }
          }
        }

        n.vx = (n.vx + fx * dt) * damp;
        n.vy = (n.vy + fy * dt) * damp;
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n._energy = energy;
      }

      // Draw crisp cyber-mesh connection lines around cursor
      if (activeNodes.length > 1) {
        ctx.lineWidth = 0.8;
        for (let i = 0; i < activeNodes.length; i++) {
          const a = activeNodes[i];
          for (let j = i + 1; j < activeNodes.length; j++) {
            const b = activeNodes[j];
            const dx = a.n.x - b.n.x;
            const dy = a.n.y - b.n.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 2600) { // ~51px max link
              const linkAlpha = Math.min(a.norm, b.norm) * (1 - d2 / 2600) * 0.28;
              ctx.strokeStyle = `rgba(${accentRgb}, ${linkAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.n.x, a.n.y);
              ctx.lineTo(b.n.x, b.n.y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw crisp dots (zero muddy blobs)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const e = n._energy;
        const r = 1.25 + e * 1.3;
        const isLit = e > 0.28;
        const color = isLit ? accentRgb : baseRgb;
        const baseAlpha = dark ? 0.20 : 0.18;
        const alpha = Math.min(0.75, baseAlpha + e * 0.52);

        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(render);
    };

    requestAnimationFrame(render);
  }

  // 1. Theme Toggle Logic
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');

  const updateToggleButtons = (theme) => {
    themeToggleBtns.forEach(btn => {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    });
  };

  const initialTheme = document.documentElement.getAttribute('data-theme') || getStoredTheme();
  updateToggleButtons(initialTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const currentTheme = document.documentElement.getAttribute('data-theme') || getStoredTheme();
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', nextTheme);
      storeTheme(nextTheme);
      updateToggleButtons(nextTheme);
    });
  });

  // Listen for OS scheme changes if user hasn't explicitly set preference
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      try {
        if (!localStorage.getItem('theme')) {
          const osTheme = e.matches ? 'dark' : 'light';
          document.documentElement.setAttribute('data-theme', osTheme);
          updateToggleButtons(osTheme);
        }
      } catch (err) {}
    });
  }

  // 2. Platform Switcher + Unified Real-Time Search, Topic Chips & Filter
  const platformTabs = document.querySelectorAll('.platform-tab-btn');
  const thmSection = document.getElementById('writeups');
  const psSection = document.getElementById('portswigger');
  const searchInput = document.getElementById('archiveSearch');
  let activePlatform = 'all';
  let activeTopic = '';

  const topicRules = {
    'idor': ['idor', 'access-auth', 'access-control', '2fa', 'host-header'],
    'sqli': ['sqli', 'nosql', 'oracle', 'mongodb', 'injection'],
    'race-condition': ['race-condition', 'toctou', 'turbo-intruder'],
    'business-logic': ['business-logic', 'workflow', 'arbitrage', 'mass-assignment', 'sspp'],
    'rce': ['rce', 'file-upload', 'polyglot', 'os-cmd', 'bof', 'jenkins', 'printspoofer'],
    'ssrf': ['ssrf', 'open-redirect', 'whitelist-bypass', 'xxe', 'path-traversal', 'lfi'],
    'jwt': ['jwt', 'jwks', 'oauth', 'xss', 'dom-xss', 'postmessage', 'csrf', 'cors'],
    'ai-smuggling': ['prototype-pollution', 'nodejs', 'request-smuggling', 'cl-te', 'web-cache', 'normalization', 'prompt-injection', 'llm', 'mcp', 'json-rpc'],
    'graphql-deser': ['graphql', 'websocket', 'cswsh', 'deserialization', 'php', 'java', 'ysoserial'],
    'ssti-cache': ['ssti', 'tornado', 'django', 'cache-poisoning', 'parameter-cloaking', 'param-miner', 'info-disclosure', 'git-exposure'],
    'ad': ['ad', 'bloodhound', 'kerberoast'],
    'wordpress': ['wordpress', 'wpscan'],
    'tunnel': ['tunnel', 'pivot', 'chisel', 'docker']
  };

  const applySectionFilters = () => {
    const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const topicTags = activeTopic ? (topicRules[activeTopic] || [activeTopic]) : null;

    document.querySelectorAll('.section').forEach(section => {
      const isThm = section.id === 'writeups';
      const isPs = section.id === 'portswigger';
      const platformVisible =
        activePlatform === 'all' ||
        (activePlatform === 'thm' && isThm) ||
        (activePlatform === 'portswigger' && isPs);

      const grid = section.querySelector('.writeup-grid');
      if (!grid) return;
      const activeBtn = section.querySelector('.filter-row .filter-btn.active');
      const filter = activeBtn ? activeBtn.dataset.filter : 'all';
      const cards = grid.querySelectorAll('.writeup-card');
      let visibleCount = 0;

      cards.forEach(card => {
        const tagList = (card.dataset.tags || '').toLowerCase().split(/\s+/).filter(Boolean);
        const tagsStr = tagList.join(' ');
        const text = card.innerText.toLowerCase();

        const matchesFilter = (filter === 'all' || tagList.includes(filter));
        const matchesSearch = (!q || text.includes(q) || tagsStr.includes(q));
        const matchesTopic = (!topicTags || topicTags.some(t => tagList.includes(t)));
        const show = matchesFilter && matchesSearch && matchesTopic;

        card.style.display = show ? 'flex' : 'none';
        if (show) {
          card.classList.remove('reveal-pending');
          card.classList.add('reveal-visible');
          visibleCount++;
        }
      });

      if (!platformVisible) {
        section.style.display = 'none';
      } else if ((q || activeTopic) && visibleCount === 0 && activePlatform === 'all') {
        section.style.display = 'none';
      } else {
        section.style.display = '';
      }

      let emptyMsg = grid.querySelector('.search-empty-msg');
      if (visibleCount === 0 && (q || activeTopic) && platformVisible && section.style.display !== 'none') {
        if (!emptyMsg) {
          emptyMsg = document.createElement('div');
          emptyMsg.className = 'search-empty-msg';
          grid.appendChild(emptyMsg);
        }
        emptyMsg.textContent = `No matching writeups found.`;
        emptyMsg.style.display = 'block';
      } else if (emptyMsg) {
        emptyMsg.style.display = 'none';
      }
    });
  };

  const applyPlatformFilter = (platform) => {
    activePlatform = platform;
    platformTabs.forEach(t => t.classList.toggle('active', t.dataset.platform === platform));
    applySectionFilters();
  };

  if (platformTabs.length > 0 && thmSection && psSection) {
    platformTabs.forEach(tab => {
      tab.addEventListener('click', () => applyPlatformFilter(tab.dataset.platform));
    });

    // Ensure target section is visible when clicking Hero stat boxes or navbar links
    document.querySelectorAll('[data-jump-platform], a[href="#writeups"], a[href="#portswigger"]').forEach(link => {
      link.addEventListener('click', () => {
        applyPlatformFilter('all');
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', applySectionFilters);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInput) {
        searchInput.value = '';
        applySectionFilters();
        searchInput.blur();
      }
    });
  }

  // 2b. Filter Buttons on Homepage Bento Grids (scoped per section)
  const filterRows = document.querySelectorAll('.filter-row');

  filterRows.forEach(row => {
    const section = row.closest('.section') || document;
    const filterBtns = row.querySelectorAll('.filter-btn');

    if (filterBtns.length > 0) {
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          filterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          applySectionFilters();
        });
      });
    }
  });

  // 3. Mobile Sidebar Drawer Toggle
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarOverlay = document.getElementById('sidebarOverlay');

  if (sidebar && sidebarToggle && sidebarOverlay) {
    const toggleSidebar = () => {
      const isOpen = sidebar.classList.toggle('open');
      sidebarOverlay.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    sidebarToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSidebar();
    });

    sidebarOverlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebarOverlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // 4. Code Block Language Badge, Syntax Highlighting & Copy Buttons
  const escapeHtml = (str) => str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const highlightCode = (raw, lang) => {
    const l = (lang || '').toLowerCase();
    const lines = raw.split('\n');

    if (l === 'http' || /^(GET|POST|PUT|DELETE|PATCH|HEAD|OPTIONS|HTTP\/)/m.test(raw)) {
      return lines.map(line => {
        const esc = escapeHtml(line);
        if (/^(GET|POST|PUT|DELETE|PATCH|HEAD|OPTIONS)\s/.test(line)) {
          return esc.replace(/^(GET|POST|PUT|DELETE|PATCH|HEAD|OPTIONS)(\s+)(\S+)(\s+HTTP\/\S+)?/,
            '<span class="tok-method">$1</span>$2<span class="tok-str">$3</span>$4');
        }
        if (/^HTTP\/\d/.test(line)) {
          return esc.replace(/^(HTTP\/\S+)(\s+)(\d{3}.*)$/, '<span class="tok-method">$1</span>$2<span class="tok-str">$3</span>');
        }
        if (/^[A-Za-z0-9-]+:\s/.test(line)) {
          return esc.replace(/^([A-Za-z0-9-]+)(:\s*)(.*)$/, '<span class="tok-header">$1</span>$2<span class="tok-str">$3</span>');
        }
        return esc;
      }).join('\n');
    }

    if (l === 'json') {
      return escapeHtml(raw)
        .replace(/(&quot;|")([^"&]+)\1(?=\s*:)/g, '<span class="tok-key">"$2"</span>')
        .replace(/:\s*(&quot;|")([^"]*)\1/g, ': <span class="tok-str">"$2"</span>');
    }

    if (l === 'sql') {
      return escapeHtml(raw).replace(
        /\b(SELECT|FROM|WHERE|UNION|CASE|WHEN|THEN|ELSE|END|AND|OR|NULL|TO_CHAR|SUBSTR|LENGTH|dual)\b/gi,
        '<span class="tok-kw">$1</span>'
      );
    }

    if (l === 'python' || l === 'bash' || l === 'shell') {
      return lines.map(line => {
        const esc = escapeHtml(line);
        if (/^\s*#/.test(line)) return `<span class="tok-comment">${esc}</span>`;
        return esc.replace(/\b(def|for|in|if|else|return|import|from|sudo|exiftool|nslookup|nmap|cat)\b/g, '<span class="tok-kw">$1</span>');
      }).join('\n');
    }

    return escapeHtml(raw);
  };

  const preBlocks = document.querySelectorAll('.writeup-content pre');
  preBlocks.forEach(pre => {
    const code = pre.querySelector('code');
    if (code) {
      const cls = Array.from(code.classList).find(c => c.startsWith('language-'));
      let lang = cls ? cls.replace('language-', '') : '';
      const rawText = code.textContent || '';
      if (!lang && /^(GET|POST|PUT|DELETE|HTTP\/)/m.test(rawText)) lang = 'http';
      if (lang && lang !== 'text' && lang !== 'plaintext') {
        pre.classList.add('has-lang-badge');
        const badge = document.createElement('span');
        badge.className = 'code-lang-badge';
        badge.textContent = lang.toUpperCase();
        pre.appendChild(badge);
        code.innerHTML = highlightCode(rawText, lang);
      }
    }

    if (pre.querySelector('.copy-btn')) return;

    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-btn';
    copyBtn.type = 'button';
    copyBtn.innerText = 'Copy';

    copyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const textToCopy = code ? code.innerText : pre.innerText;

      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = copyBtn.innerText;
        copyBtn.innerText = 'Copied!';
        copyBtn.style.color = '#10B981';
        copyBtn.style.borderColor = '#10B981';
        setTimeout(() => {
          copyBtn.innerText = originalText;
          copyBtn.style.color = '';
          copyBtn.style.borderColor = '';
        }, 2000);
      }).catch(() => {
        copyBtn.innerText = 'Error';
      });
    });

    pre.appendChild(copyBtn);
  });

  // 5. Sticky Table of Contents ScrollSpy & Smooth Scrolling
  const tocLinks = document.querySelectorAll('.toc-menu a, .toc-link');
  const headings = document.querySelectorAll('.writeup-content h2[id], .writeup-content h3[id]');

  if (tocLinks.length > 0 && headings.length > 0) {
    const onScroll = () => {
      let activeHeadingId = '';
      const scrollPosition = window.scrollY + 100;

      headings.forEach(heading => {
        const top = heading.offsetTop;
        if (scrollPosition >= top) {
          activeHeadingId = heading.getAttribute('id');
        }
      });

      if (!activeHeadingId && headings.length > 0) {
        activeHeadingId = headings[0].getAttribute('id');
      }

      tocLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeHeadingId}`) {
          link.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 6. Upgraded Image Lightbox Gallery (Prev/Next + Keyboard + Counter)
  const images = Array.from(document.querySelectorAll('.writeup-content img'));
  if (images.length > 0) {
    let currentImgIdx = 0;
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-modal';
    lightbox.style.cssText = `
      position: fixed; inset: 0; background: rgba(0,0,0,0.88); z-index: 2000;
      display: none; align-items: center; justify-content: center; cursor: zoom-out;
      backdrop-filter: blur(6px);
    `;
    lightbox.innerHTML = `
      <button type="button" class="lightbox-nav-btn lightbox-prev" aria-label="Previous image">&#8592;</button>
      <img src="" alt="Enlarged screenshot" style="max-width: 88vw; max-height: 86vh; border-radius: 6px; box-shadow: 0 10px 40px rgba(0,0,0,0.5); object-fit: contain; cursor: default;" />
      <button type="button" class="lightbox-nav-btn lightbox-next" aria-label="Next image">&#8594;</button>
      <div class="lightbox-counter"></div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    const counterEl = lightbox.querySelector('.lightbox-counter');

    const showImageAt = (idx) => {
      currentImgIdx = (idx + images.length) % images.length;
      lightboxImg.src = images[currentImgIdx].src;
      counterEl.textContent = `${currentImgIdx + 1} / ${images.length}`;
      prevBtn.style.display = images.length > 1 ? 'flex' : 'none';
      nextBtn.style.display = images.length > 1 ? 'flex' : 'none';
    };

    images.forEach((img, idx) => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        showImageAt(idx);
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLightbox = () => {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    };

    lightboxImg.addEventListener('click', (e) => e.stopPropagation());
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showImageAt(currentImgIdx - 1); });
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showImageAt(currentImgIdx + 1); });
    lightbox.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', (e) => {
      if (lightbox.style.display === 'flex') {
        if (e.key === 'ArrowLeft') showImageAt(currentImgIdx - 1);
        else if (e.key === 'ArrowRight') showImageAt(currentImgIdx + 1);
      }
      if (e.key === 'Escape') {
        closeLightbox();
        if (sidebar && sidebar.classList.contains('open')) {
          sidebar.classList.remove('open');
          sidebarOverlay.classList.remove('open');
          document.body.style.overflow = '';
        }
      }
    });
  }

  // 7. Reading Progress Bar & Estimated Reading Time (Writeup Pages)
  const writeupArticle = document.querySelector('.writeup-content');
  if (writeupArticle) {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress-bar';
    document.body.appendChild(progressBar);

    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // Compute estimated reading time (~200 wpm)
    const authorPill = document.querySelector('.author-hero-pill span:last-child');
    if (authorPill && !authorPill.textContent.includes('min read')) {
      const words = (writeupArticle.innerText || '').trim().split(/\s+/).length;
      const mins = Math.max(1, Math.ceil(words / 200));
      authorPill.innerHTML += ` · <span>~${mins} min read</span>`;
    }
  }

  // 8. Floating Back-to-Top Button
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top-btn';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.setAttribute('title', 'Back to top');
  topBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>';
  document.body.appendChild(topBtn);

  const toggleTopBtn = () => {
    topBtn.classList.toggle('visible', window.scrollY > 400);
  };
  window.addEventListener('scroll', toggleTopBtn, { passive: true });
  toggleTopBtn();
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 9. Card Spotlight Glow, Tech Pill Tags & Staggered Scroll Reveal
  const allCards = document.querySelectorAll('.writeup-card');
  const skipTags = new Set([
    'easy', 'medium', 'hard', 'apprentice', 'practitioner', 'expert',
    'thm', 'portswigger', 'access-auth', 'business-logic', 'race-condition',
    'injection', 'file-upload'
  ]);
  const tagLabels = {
    'smb': 'SMB', 'rfi': 'RFI', 'ad': 'Active Directory', 'bloodhound': 'BloodHound',
    'kerberoast': 'Kerberoasting', 'web': 'Web', 'privesc': 'PrivEsc', 'pivot': 'Pivoting',
    'chisel': 'Chisel', 'tunnel': 'Tunneling', 'wordpress': 'WordPress', 'hydra': 'Hydra',
    'nmap': 'Nmap', 'webdav': 'WebDAV', 'printspoofer': 'PrintSpoofer', 'snmp': 'SNMP',
    'log-poisoning': 'Log Poisoning', 'bof': 'Buffer Overflow', 'buffer-overflow': 'x86 BOF',
    'immunity-debugger': 'ImmunityDbg', 'sqli': 'SQLi', 'joomla': 'Joomla', 'yum': 'Sudo Yum',
    'jenkins': 'Jenkins', 'docker': 'Docker', 'cve-2019-1388': 'CVE-2019-1388',
    'uac-bypass': 'UAC Bypass', 'idor': 'IDOR', 'access-control': 'Access Control',
    '2fa': '2FA Bypass', 'host-header': 'Host Header', 'workflow': 'Workflow',
    'arbitrage': 'Arbitrage', 'mass-assignment': 'Mass Assignment', 'api': 'API',
    'sspp': 'SSPP', 'toctou': 'TOCTOU', 'turbo-intruder': 'Turbo Intruder',
    'oracle': 'Oracle SQL', 'oast': 'OAST', 'nosql': 'NoSQL', 'mongodb': 'MongoDB',
    'os-cmd': 'OS Cmd Inj', 'rce': 'RCE', 'polyglot': 'Polyglot',
    'ssrf': 'SSRF', 'open-redirect': 'Open Redirect', 'whitelist-bypass': 'URL Bypass',
    'xxe': 'Blind XXE', 'path-traversal': 'Path Traversal', 'lfi': 'File Read',
    'jwt': 'JWT', 'jwks': 'JWKS', 'oauth': 'OAuth 2.0', 'xss': 'Stored XSS',
    'csrf': 'CSRF Bypass', 'dom-xss': 'DOM XSS', 'postmessage': 'postMessage', 'cors': 'CORS',
    'prototype-pollution': 'Prototype Pollution', 'nodejs': 'Node.js',
    'request-smuggling': 'Request Smuggling', 'cl-te': 'CL.TE',
    'web-cache': 'Cache Deception', 'normalization': 'Path Norm',
    'prompt-injection': 'Prompt Injection', 'llm': 'Web LLM',
    'mcp': 'MCP', 'json-rpc': 'JSON-RPC'
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealObserver = (!reduceMotion && window.IntersectionObserver)
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.style.transitionDelay = `${(i % 4) * 45}ms`;
            el.classList.remove('reveal-pending');
            el.classList.add('reveal-visible');
            setTimeout(() => { el.style.transitionDelay = '0ms'; }, 650);
            obs.unobserve(el);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })
    : null;

  allCards.forEach(card => {
    // Spotlight coordinate tracking
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--cx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--cy', `${e.clientY - rect.top}px`);
    });

    // Render subtle monospace tech pills above card-footer + platform logo icon
    const footer = card.querySelector('.card-footer');
    if (footer) {
      const platSpan = footer.querySelector('span:first-child');
      if (platSpan && !platSpan.querySelector('svg')) {
        const isPs = (card.dataset.tags || '').includes('portswigger');
        const svg = isPs
          ? '<svg class="platform-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3"/><path d="M7.5 14h9"/></svg>'
          : '<svg class="platform-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.705 0C7.54 0 4.908 2.13 4.173 5.047A4.226 4.226 0 0 0 0 9.248a4.226 4.226 0 0 0 4.226 4.226h6.479A4.226 4.226 0 0 0 14.93 9.248a4.21 4.21 0 0 0-1.733-3.4C12.95 2.56 11.937 0 10.705 0zm0 1.588c.983 0 1.869.924 2.388 2.44a4.19 4.19 0 0 0-2.388-.744 4.19 4.19 0 0 0-2.387.744c.518-1.516 1.404-2.44 2.387-2.44zM19.774 10.526a4.226 4.226 0 0 0-4.226 4.226 4.226 4.226 0 0 0 4.226 4.226A4.226 4.226 0 0 0 24 14.752a4.226 4.226 0 0 0-4.226-4.226z"/></svg>';
        platSpan.classList.add('card-platform-label');
        platSpan.innerHTML = `${svg}<span>${platSpan.textContent}</span>`;
      }
    }
    if (footer && !card.querySelector('.card-tags-row')) {
      const rawTags = (card.dataset.tags || '').split(/\s+/).filter(Boolean);
      const techTags = rawTags.filter(t => !skipTags.has(t.toLowerCase())).slice(0, 3);
      if (techTags.length > 0) {
        const row = document.createElement('div');
        row.className = 'card-tags-row';
        techTags.forEach(t => {
          const pill = document.createElement('span');
          pill.className = 'card-tag-pill';
          pill.textContent = tagLabels[t.toLowerCase()] || t;
          row.appendChild(pill);
        });
        card.insertBefore(row, footer);
      }
    }

    // Attach scroll reveal
    if (revealObserver) {
      card.classList.add('reveal-pending');
      revealObserver.observe(card);
    }
  });

  // 10. Grid / Compact List View Toggle
  const viewBtns = document.querySelectorAll('.view-toggle-btn');
  const writeupGrids = document.querySelectorAll('.writeup-grid');
  if (viewBtns.length > 0 && writeupGrids.length > 0) {
    const applyViewMode = (mode) => {
      viewBtns.forEach(b => b.classList.toggle('active', b.dataset.view === mode));
      writeupGrids.forEach(g => g.classList.toggle('list-view', mode === 'list'));
      try { localStorage.setItem('archiveView', mode); } catch (e) {}
    };
    try {
      const savedView = localStorage.getItem('archiveView');
      if (savedView === 'list' || savedView === 'grid') applyViewMode(savedView);
    } catch (e) {}
    viewBtns.forEach(btn => {
      btn.addEventListener('click', () => applyViewMode(btn.dataset.view));
    });
  }

  // 11. Skills / Vulnerability Matrix Quick Chips
  const skillChips = document.querySelectorAll('.skill-chip');
  if (skillChips.length > 0) {
    skillChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const wasActive = chip.classList.contains('active');
        skillChips.forEach(c => c.classList.remove('active'));
        if (wasActive) {
          activeTopic = '';
        } else {
          chip.classList.add('active');
          activeTopic = chip.dataset.topic || '';
        }
        applyPlatformFilter('all');
      });
    });
  }

  // 12. Heading # Anchor Copy-Link on Writeup Pages
  if (writeupArticle) {
    writeupArticle.querySelectorAll('h2[id], h3[id]').forEach(h => {
      if (h.querySelector('.heading-anchor-btn')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'heading-anchor-btn';
      btn.textContent = '#';
      btn.setAttribute('aria-label', 'Copy section link');
      btn.setAttribute('title', 'Copy link to section');
      btn.addEventListener('click', () => {
        const url = `${window.location.origin}${window.location.pathname}#${h.id}`;
        navigator.clipboard.writeText(url).then(() => {
          btn.textContent = '✓';
          setTimeout(() => { btn.textContent = '#'; }, 1200);
        });
      });
      h.appendChild(btn);
    });
  }

});
