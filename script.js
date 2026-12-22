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

  // 0. Hero Interactive Dotted Spotlight & Ambient Edge Gradient
  const heroEl = document.querySelector('.hero');
  if (heroEl) {
    let targetX = heroEl.clientWidth * 0.5;
    let targetY = heroEl.clientHeight * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const animateSpotlight = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      heroEl.style.setProperty('--mx', `${currentX.toFixed(1)}px`);
      heroEl.style.setProperty('--my', `${currentY.toFixed(1)}px`);

      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        rafId = requestAnimationFrame(animateSpotlight);
      } else {
        rafId = null;
      }
    };

    heroEl.addEventListener('mouseenter', (e) => {
      const rect = heroEl.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      currentX = targetX;
      currentY = targetY;
      heroEl.style.setProperty('--mx', `${currentX.toFixed(1)}px`);
      heroEl.style.setProperty('--my', `${currentY.toFixed(1)}px`);
      heroEl.classList.add('is-hovering');
    });

    heroEl.addEventListener('mousemove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (!heroEl.classList.contains('is-hovering')) {
        heroEl.classList.add('is-hovering');
      }
      if (!rafId) {
        rafId = requestAnimationFrame(animateSpotlight);
      }
    });

    heroEl.addEventListener('mouseleave', () => {
      heroEl.classList.remove('is-hovering');
    });

    // Water-like ripple burst on click inside Hero
    heroEl.addEventListener('mousedown', (e) => {
      const rect = heroEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Primary ripple + subtle secondary echo ring
      [0, 120].forEach((delay) => {
        setTimeout(() => {
          const ripple = document.createElement('span');
          ripple.className = 'hero-ripple';
          ripple.style.left = `${x}px`;
          ripple.style.top = `${y}px`;
          heroEl.appendChild(ripple);
          ripple.addEventListener('animationend', () => ripple.remove());
        }, delay);
      });
    });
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
