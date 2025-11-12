// Interactive behaviors for portfolio template
(() => {
  const projects = [
    {
      id: 'proj-1',
      title: 'Sales Dashboard — Retail Cohort Analysis',
      short: 'Interactive BI dashboard with cohort retention & LTV modeling.',
      desc: '<p>Built using BigQuery, dbt, and Looker Studio. Includes cohort metrics, retention curves, and LTV forecasting. Demonstrates SQL window functions and cohort joins.</p>',
      tags: ['sql','viz']
    },
    {
      id: 'proj-2',
      title: 'Customer Segmentation (Python)',
      short: 'Clustering pipeline using sklearn and feature engineering.',
      desc: '<p>Preprocessing, PCA, clustering and robust profiling. Notebook and reproducible pipeline included.</p>',
      tags: ['python','ml']
    },
    {
      id: 'proj-3',
      title: 'Ad-hoc Analysis — A/B Test',
      short: 'A/B test analysis with power calculations and regression adjustments.',
      desc: '<p>Includes pre-registration checklist, power analysis, and covariate-adjusted estimates with statistical inference.</p>',
      tags: ['sql','python']
    }
  ];

  // Elements
  const projectsGrid = document.getElementById('projectsGrid');
  const filters = Array.from(document.querySelectorAll('.filter-btn'));
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const themeToggle = document.getElementById('themeToggle');
  const copyEmail = document.getElementById('copyEmail');
  const year = document.getElementById('year');

  // Populate year
n  
  if(year) year.textContent = new Date().getFullYear();

  // Render project cards
  function renderProjects(list){
    projectsGrid.innerHTML = '';
    list.forEach(p => {
      const el = document.createElement('article');
      el.className = 'project-card reveal';
      el.tabIndex = 0;
      el.setAttribute('role','button');
      el.dataset.id = p.id;
      el.dataset.tags = p.tags.join(' ');
      const thumb = document.createElement('div');
      thumb.className = 'thumbnail';
      // Prefer per-project colors if provided, otherwise fall back to theme CSS variables
      if (p.colorStart && p.colorEnd) {
        thumb.style.background = `linear-gradient(135deg, ${p.colorStart}, ${p.colorEnd})`;
      } else {
        thumb.style.background = `linear-gradient(135deg, var(--accent), var(--accent-2))`;
      }
      const body = document.createElement('div');
      body.className = 'project-body';
      body.innerHTML = `
        <div>
          <h3>${p.title}</h3>
          <p class="muted">${p.short}</p>
        </div>
        <div class="project-meta">
          <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
          <div><button class="btn view">Details</button></div>
        </div>
      `;
      el.appendChild(thumb);
      el.appendChild(body);
      projectsGrid.appendChild(el);
    });
  }

  renderProjects(projects);

  // Filter logic
  function applyFilter(filter){
    const cards = Array.from(projectsGrid.children);
    cards.forEach(card => {
      const tags = card.dataset.tags.split(' ');
      if(filter === 'all' || tags.includes(filter)){
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filters.forEach(btn => btn.addEventListener('click', e => {
    filters.forEach(b => b.classList.remove('active'));
    e.currentTarget.classList.add('active');
    applyFilter(e.currentTarget.dataset.filter);
  }));

  // Modal & focus trap
  let lastFocused = null;
  function openModal(content){
    lastFocused = document.activeElement;
    modalBody.innerHTML = content;
    modal.setAttribute('aria-hidden','false');
    modal.style.display = 'flex';
    modalClose.focus();
    document.body.style.overflow = 'hidden';
    trapFocus(modal);
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    modal.style.display = 'none';
    document.body.style.overflow = '';
    if(lastFocused) lastFocused.focus();
  }

  function trapFocus(container){
    const focusable = container.querySelectorAll('a[href], button, textarea, input, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length -1];
    function handle(e){
      if(e.key === 'Tab'){
        if(e.shiftKey && document.activeElement === first){
          e.preventDefault(); last.focus();
        } else if(!e.shiftKey && document.activeElement === last){
          e.preventDefault(); first.focus();
        }
      } else if(e.key === 'Escape'){
        closeModal();
      }
    }
    container.addEventListener('keydown', handle);
    // remove listener when closed
    const observer = new MutationObserver(() => {
      if(container.getAttribute('aria-hidden') === 'true'){
        container.removeEventListener('keydown', handle);
        observer.disconnect();
      }
    });
    observer.observe(container, {attributes:true});
  }

  // Card click => open modal
  projectsGrid.addEventListener('click', e => {
    const card = e.target.closest('.project-card');
    if(!card) return;
    const id = card.dataset.id;
    const p = projects.find(x => x.id === id);
    openModal(`<h2>${p.title}</h2>${p.desc}<p class="project-meta"><strong>Tags:</strong> ${p.tags.join(', ')}</p>`);
  });
  projectsGrid.addEventListener('keydown', e => {
    if(e.key === 'Enter'){
      const card = e.target.closest('.project-card'); if(!card) return; card.click();
    }
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });

  // Theme toggle (persist in localStorage)
  function setTheme(theme){
    if(theme === 'dark') document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
    themeToggle.setAttribute('aria-pressed', theme === 'dark');
  }
  const stored = localStorage.getItem('site-theme');
  setTheme(stored || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
    localStorage.setItem('site-theme', isDark ? 'light' : 'dark');
  });

  // Copy email helper
  if(copyEmail){
    copyEmail.addEventListener('click', async () => {
      const email = 'you@domain.com';
      try{ await navigator.clipboard.writeText(email); copyEmail.textContent = 'Copied ✓'; setTimeout(()=>copyEmail.textContent='Copy Email',1500);}catch{ window.location.href = `mailto:${email}`; }
    });
  }

  // Reveal on scroll using IntersectionObserver
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Contact form validation (client-side), replace with real endpoint in production.
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name').trim();
      const email = data.get('email').trim();
      const message = data.get('message').trim();
      if(!name || !email || !message){ alert('Please complete all fields.'); return; }
      // Minimal email regex
      if(!/^\S+@\S+\.\S+$/.test(email)){ alert('Please enter a valid email.'); return; }
      // Show success UX (replace with fetch POST to your server)
      alert('Thanks! This template validates on the client — integrate your server to actually send messages.');
      form.reset();
    });
  }

})();
