/* ==========================================================================
   SURYA'S REAL COMMERCIAL & ENTERPRISE LARAVEL PROJECTS DATA
   ========================================================================== */

const PROJECTS = [
  {
    id: 'oddesco-bus-tracking',
    category: 'backend',
    title: 'Oddesco – School Bus Tracking System',
    badge: 'Laravel + MySQL + REST API',
    shortDesc: 'A school bus tracking and transportation management system with live location tracking, route management, and role-based access for schools, drivers, and parents.',
    tags: ['Laravel', 'REST API', 'MySQL', 'Live Location Tracking', 'Route Management', 'Push Notifications']
  },
  {
    id: 'device-repair-system',
    category: 'fullstack',
    title: 'Tekbuddy - Device Repair Management System',
    badge: 'Laravel + PHP + Bootstrap',
    shortDesc: 'A repair booking and workflow management platform handling device intake, technician assignment, status tracking, and admin oversight across the full repair lifecycle.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'Workflow Management', 'Status Tracking']
  },
  {
    id: 'ucc-employment',
    category: 'fullstack',
    title: 'UCC Employment Exchange – Job Portal',
    badge: 'Laravel + PHP + MySQL',
    shortDesc: 'A complete job portal streamlining the hiring process between companies and job seekers, with role-based access for Admin, Employer, and Candidate.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Role-Based Access', 'Job Posting', 'Candidate Management']
  },
  {
    id: 'hrm-system',
    category: 'backend',
    title: 'HRM – Human Resource Management System',
    badge: 'Laravel + MySQL',
    shortDesc: 'A production-ready HRM system managing employee records, payroll processing, staff administration, and calendar scheduling through secure, role-based access.',
    tags: ['Laravel', 'MySQL', 'Payroll Processing', 'Staff Management', 'Role-Based Access']
  },
  {
    id: 'ryde-easy',
    category: 'backend',
    title: 'RydeEasy – Vehicle & Fleet Management Dashboard',
    badge: 'Laravel + REST API + JS',
    shortDesc: 'A fleet management dashboard with vehicle listing, document expiry tracking, reminders, and dynamic modules for inspections, parts, and vendors.',
    tags: ['Laravel', 'MySQL', 'REST API', 'JavaScript', 'Fleet Management', 'Document Tracking']
  },
  {
    id: 'goda-admin',
    category: 'backend',
    title: 'Goda – Food Delivery Admin Panel',
    badge: 'Laravel + PHP',
    shortDesc: 'A Laravel-based admin panel powering a food delivery app, managing orders, stores, delivery partners, and real-time operations.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Order Management', 'Admin Panel']
  },
  {
    id: 'jk-finlaw',
    category: 'fullstack',
    title: 'JK Finlaw & Tax Advisory – Business Website',
    badge: 'WordPress + Elementor',
    shortDesc: 'A WordPress website for JK Finlaw & Tax Advisory LLP, built for performance, usability, and content management flexibility with dynamic blog, newsletter, and event modules.',
    tags: ['WordPress', 'Elementor', 'PHP', 'Responsive Design', 'CMS']
  },
  {
    id: 'vamoch-agency',
    category: 'fullstack',
    title: 'Vamoch Creative Agency – Dynamic Website',
    badge: 'HTML5 + CSS3 + Core PHP',
    shortDesc: 'A fully responsive creative agency website built with HTML, CSS, and Core PHP, featuring a custom dynamic CMS and animated dark-themed UI.',
    tags: ['Core PHP', 'HTML5', 'CSS3', 'Responsive Design', 'Dynamic CMS']
  }
];

document.addEventListener('DOMContentLoaded', () => {
  renderProjects(PROJECTS);
  initProjectFilters();
});

/* Render Projects Grid */
function renderProjects(items) {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = items.map(project => `
    <div class="project-card reveal tilt-card" data-category="${project.category}">
      <div class="project-body">
        
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.shortDesc}</p>
        
        <div class="skill-tags" style="margin-bottom: 0;">
          ${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

/* Project Filter Logic */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-filter');
      if (cat === 'all') {
        renderProjects(PROJECTS);
      } else {
        const filtered = PROJECTS.filter(p => p.category === cat);
        renderProjects(filtered);
      }
    });
  });
}
/* Project Architecture Modal Handler */
function openProjectModal(id) {
  const project = PROJECTS.find(p => p.id === id);
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const body = document.getElementById('modal-body');
  if (!modal || !body) return;

  body.innerHTML = `
    <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
      <span style="font-size: 2.2rem;">${project.icon}</span>
      <div>
        <h2 style="font-size: 1.6rem; color: var(--text-primary);">${project.title}</h2>
        <span style="color: var(--accent-gold); font-size: 0.85rem; font-family: var(--font-code);">${project.badge}</span>
      </div>
    </div>

    <p style="margin-bottom: 24px; color: var(--text-secondary); line-height: 1.7;">${project.shortDesc}</p>

    <h4 style="color: var(--accent-gold); font-size: 1rem; margin-bottom: 10px;">System Architecture</h4>
    <p style="margin-bottom: 20px; font-size: 0.95rem;">${project.architecture}</p>

    <h4 style="color: var(--accent-gold); font-size: 1rem; margin-bottom: 10px;">Key Engineering Accomplishments</h4>
    <ul style="margin-bottom: 24px; padding-left: 20px; color: var(--text-secondary); font-size: 0.92rem;">
      ${project.highlights.map(h => `<li style="margin-bottom: 6px;">${h}</li>`).join('')}
    </ul>

    <h4 style="color: var(--accent-gold); font-size: 1rem; margin-bottom: 10px;">Backend Implementation Code Sample</h4>
    <div class="code-window" style="margin-bottom: 24px;">
      <div class="code-header">
        <div class="code-dots">
          <span class="dot dot-red"></span>
          <span class="dot dot-yellow"></span>
          <span class="dot dot-green"></span>
        </div>
        <span class="code-title">app/Services/${project.title.replace(/[^a-zA-Z]/g, '')}Service.php</span>
      </div>
      <div class="code-body">
        <pre><code>${escapeHtml(project.schema)}</code></pre>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (modal) modal.classList.remove('active');
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
