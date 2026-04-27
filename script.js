// ============================================
// PORTFOLIO ENZO MOGLIA — V2
// ============================================

// === Smooth custom cursor with lerp ===
(function() {
  if (window.matchMedia('(hover: none)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);

  const follower = document.createElement('div');
  follower.className = 'cursor-follower';
  document.body.appendChild(follower);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animate() {
    // Cursor follows quickly with slight lag
    cursorX += (mouseX - cursorX) * 0.45;
    cursorY += (mouseY - cursorY) * 0.45;
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;

    // Follower lags more
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animate);
  }
  animate();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .project-row, input, textarea, .toggle-btn, .featured-item')) {
      cursor.classList.add('hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .project-row, input, textarea, .toggle-btn, .featured-item')) {
      cursor.classList.remove('hover');
    }
  });
})();

// === Theme toggle (light/dark) ===
(function() {
  const stored = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', stored);

  document.addEventListener('DOMContentLoaded', () => {
    updateThemeBtn();
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeBtn();
    });
  });

  function updateThemeBtn() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const theme = document.documentElement.getAttribute('data-theme') || 'light';
    btn.textContent = theme === 'light' ? '☾' : '☀';
  }
})();

// === Language toggle (FR/EN) ===
(function() {
  const stored = localStorage.getItem('lang') || 'fr';
  document.documentElement.setAttribute('lang', stored);

  document.addEventListener('DOMContentLoaded', () => {
    applyLang(stored);
    const btn = document.getElementById('lang-toggle');
    if (btn) btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('lang') || 'fr';
      const next = current === 'fr' ? 'en' : 'fr';
      document.documentElement.setAttribute('lang', next);
      localStorage.setItem('lang', next);
      applyLang(next);
    });
  });

  function applyLang(lang) {
    document.querySelectorAll('[data-fr]').forEach(el => {
      const text = el.getAttribute('data-' + lang);
      if (text !== null) el.innerHTML = text;
    });
    const btn = document.getElementById('lang-toggle');
    if (btn) btn.textContent = lang === 'fr' ? 'EN' : 'FR';
    const titleEl = document.querySelector('title');
    if (titleEl && titleEl.dataset[lang]) titleEl.textContent = titleEl.dataset[lang];
  }
})();

// === Scroll reveal ===
(function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  });
})();

// === Project filters ===
(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-row');
    if (!buttons.length || !projects.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        projects.forEach(p => {
          if (filter === 'all' || p.dataset.cat === filter) {
            p.style.display = '';
            p.style.opacity = '0';
            setTimeout(() => p.style.opacity = '1', 50);
          } else {
            p.style.display = 'none';
          }
        });
      });
    });
  });
})();

// === Hover preview ===
(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const rows = document.querySelectorAll('.project-row[data-preview]');
    if (!rows.length) return;
    if (window.matchMedia('(hover: none)').matches) return;

    const preview = document.createElement('div');
    preview.className = 'preview-image';
    preview.innerHTML = '<img src="" alt="">';
    document.body.appendChild(preview);
    const img = preview.querySelector('img');

    rows.forEach(row => {
      row.addEventListener('mouseenter', () => {
        img.src = row.dataset.preview;
        preview.classList.add('active');
      });
      row.addEventListener('mouseleave', () => preview.classList.remove('active'));
      row.addEventListener('mousemove', (e) => {
        preview.style.left = e.clientX + 'px';
        preview.style.top = e.clientY + 'px';
      });
    });
  });
})();

// === Form submit ===
(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lang = document.documentElement.getAttribute('lang') || 'fr';
      alert(lang === 'fr' ? 'Message envoyé ✓' : 'Message sent ✓');
      form.reset();
    });
  });
})();

// === Subtle parallax on featured images ===
(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.featured-image-wrap img');
    if (!items.length) return;
    if (window.matchMedia('(hover: none)').matches) return;

    function updateParallax() {
      items.forEach(img => {
        const rect = img.parentElement.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (window.innerHeight / 2 - center) * 0.05;
        img.style.transform = `scale(1.06) translateY(${offset}px)`;
      });
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateParallax();
          ticking = false;
        });
        ticking = true;
      }
    });

    // Reset on hover (zoom takes over)
    document.querySelectorAll('.featured-item').forEach(item => {
      item.addEventListener('mouseleave', () => {
        const img = item.querySelector('img');
        if (img) img.style.transform = '';
      });
    });
  });
})();
