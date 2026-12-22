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

  // 0. Hero Fluid Water Canvas (Smooth Dot Physics, Liquid Idle & Click Waves)
  const heroEl = document.querySelector('.hero');
  if (heroEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-water-canvas';
    heroEl.insertBefore(canvas, heroEl.firstChild);
    const ctx = canvas.getContext('2d');

    const SPACING = 24;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let dots = [];

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false, strength: 0 };
    const waves = [];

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

      dots = [];
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) * 0.5;
      const offsetY = (height - (rows - 1) * SPACING) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * SPACING;
          const oy = offsetY + r * SPACING;
          dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0, phase: (c * 0.35 + r * 0.25) });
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
      heroEl.classList.add('is-hovering');
    });

    heroEl.addEventListener('mousemove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      pointer.active = true;
    });

    heroEl.addEventListener('mouseleave', () => {
      pointer.active = false;
      heroEl.classList.remove('is-hovering');
    });

    heroEl.addEventListener('mousedown', (e) => {
      const rect = heroEl.getBoundingClientRect();
      waves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        speed: 440,
        maxRadius: Math.max(width, height) * 0.95,
        strength: 16
      });
    });

    let lastTime = performance.now();
    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      pointer.x += (pointer.tx - pointer.x) * 0.16;
      pointer.y += (pointer.ty - pointer.y) * 0.16;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.1;

      const dark = isDarkTheme();
      const rgb = dark ? '240, 243, 246' : '26, 26, 26';

      // Soft liquid spotlight gradient following pointer
      if (pointer.strength > 0.01) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        grad.addColorStop(0, `rgba(${rgb}, ${(0.065 * pointer.strength).toFixed(4)})`);
        grad.addColorStop(0.55, `rgba(${rgb}, ${(0.025 * pointer.strength).toFixed(4)})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Advance & draw smooth water waves
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += w.speed * dt;
        const progress = w.radius / w.maxRadius;
        if (progress >= 1) {
          waves.splice(i, 1);
          continue;
        }
        const alpha = (1 - progress) * (1 - progress) * 0.14;
        const ringWidth = 70;
        const wg = ctx.createRadialGradient(
          w.x, w.y, Math.max(0, w.radius - ringWidth),
          w.x, w.y, w.radius + ringWidth
        );
        wg.addColorStop(0, `rgba(${rgb}, 0)`);
        wg.addColorStop(0.5, `rgba(${rgb}, ${alpha.toFixed(4)})`);
        wg.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius + ringWidth, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw fluid dot grid
      const spring = 120;
      const damping = 0.84;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        // Gentle liquid idle drift
        const idleX = Math.sin(t * 0.9 + d.phase) * 1.4;
        const idleY = Math.cos(t * 0.8 + d.phase * 1.2) * 1.4;

        let fx = (d.ox + idleX - d.x) * spring;
        let fy = (d.oy + idleY - d.y) * spring;
        let energy = 0;

        // Cursor fluid repulsion + spotlight proximity
        if (pointer.strength > 0.01) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const influenceRadius = 210;
          if (dist < influenceRadius && dist > 0.001) {
            const norm = 1 - dist / influenceRadius;
            const push = norm * norm * 420 * pointer.strength;
            fx += (dx / dist) * push;
            fy += (dy / dist) * push;
            energy = Math.max(energy, norm * pointer.strength);
          }
        }

        // Click water wave impulse on dots
        for (let j = 0; j < waves.length; j++) {
          const w = waves[j];
          const dx = d.x - w.x;
          const dy = d.y - w.y;
          const dist = Math.hypot(dx, dy);
          const band = 55;
          const delta = Math.abs(dist - w.radius);
          if (delta < band && dist > 0.001) {
            const life = 1 - w.radius / w.maxRadius;
            const waveShape = Math.cos((delta / band) * Math.PI * 0.5);
            const force = waveShape * life * 680;
            fx += (dx / dist) * force;
            fy += (dy / dist) * force;
            energy = Math.max(energy, waveShape * life);
          }
        }

        d.vx = (d.vx + fx * dt) * damping;
        d.vy = (d.vy + fy * dt) * damping;
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        // Edge-weighted idle visibility + energy glow
        const edgeFade = Math.min(1, Math.abs(d.ox - width * 0.5) / (width * 0.42));
        const baseAlpha = 0.055 + edgeFade * 0.085;
        const alpha = Math.min(0.42, baseAlpha + energy * 0.28);
        const radius = 1.05 + energy * 1.15;

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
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

  // 2. Platform Switcher (All / TryHackMe / PortSwigger)
  const platformTabs = document.querySelectorAll('.platform-tab-btn');
  const thmSection = document.getElementById('writeups');
  const psSection = document.getElementById('portswigger');

  const applyPlatformFilter = (platform) => {
    platformTabs.forEach(t => t.classList.toggle('active', t.dataset.platform === platform));
    if (thmSection) thmSection.style.display = (platform === 'all' || platform === 'thm') ? '' : 'none';
    if (psSection) psSection.style.display = (platform === 'all' || platform === 'portswigger') ? '' : 'none';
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

  // 2b. Filter Buttons on Homepage Bento Grids (scoped per section)
  const filterRows = document.querySelectorAll('.filter-row');

  filterRows.forEach(row => {
    const section = row.closest('.section') || document;
    const filterBtns = row.querySelectorAll('.filter-btn');
    const cards = section.querySelectorAll('.writeup-card');

    if (filterBtns.length > 0 && cards.length > 0) {
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          filterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          const filter = btn.dataset.filter;
          cards.forEach(card => {
            const tags = card.dataset.tags || '';
            if (filter === 'all' || tags.includes(filter)) {
              card.style.display = 'flex';
            } else {
              card.style.display = 'none';
            }
          });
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

  // 4. Code Block Copy Buttons
  const preBlocks = document.querySelectorAll('.writeup-content pre');
  preBlocks.forEach(pre => {
    if (pre.querySelector('.copy-btn')) return;

    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-btn';
    copyBtn.type = 'button';
    copyBtn.innerText = 'Copy';

    copyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const code = pre.querySelector('code');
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

  // 6. Image Lightbox Zoom Modal
  const images = document.querySelectorAll('.writeup-content img');
  if (images.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-modal';
    lightbox.style.cssText = `
      position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 2000;
      display: none; align-items: center; justify-content: center; cursor: zoom-out;
      backdrop-filter: blur(6px);
    `;
    lightbox.innerHTML = `
      <img src="" alt="Enlarged screenshot" style="max-width: 90vw; max-height: 90vh; border-radius: 6px; box-shadow: 0 10px 40px rgba(0,0,0,0.5); object-fit: contain;" />
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');

    images.forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxImg.src = img.src;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLightbox = () => {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    };

    lightbox.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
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

});
