/* ==========================================================================
   PORTFOLIO - CORE ROUTER & INTERACTIVE TYPEWRITER
   Multi-Page SPA Router, Tabbed Interactive 3D Code Simulator & CV Modal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initRouter();
  initNavbarScroll();
  initMobileMenu();
  initTypewriter();
  initHeroTyping();
});

/* Router for Dynamic View Switching & Hash Navigation */
function initRouter() {
  const views = document.querySelectorAll('.page-view');

  function navigateTo(hash) {
    let targetId = hash.replace('#', '') || 'home';
    const targetView = document.getElementById(`view-${targetId}`);

    if (!targetView) {
      targetId = 'home';
    }

    // Hide all views
    views.forEach(v => {
      v.classList.remove('active-view');
    });

    // Show active view
    const activeView = document.getElementById(`view-${targetId}`);
    if (activeView) {
      activeView.classList.add('active-view');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update active nav state
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${targetId}` || (targetId === 'home' && href === '#home') || href === `${targetId}.html`) {
        link.classList.add('active');
      }
    });

    // Close Mobile Menu if open
    const drawer = document.getElementById('nav-menu');
    if (drawer) drawer.classList.remove('open');

    // Trigger reveal animations
    setTimeout(() => {
      const reveals = activeView ? activeView.querySelectorAll('.reveal, .reveal-left, .reveal-right') : [];
      reveals.forEach(el => el.classList.add('revealed'));
    }, 60);
  }

  window.addEventListener('hashchange', () => {
    navigateTo(window.location.hash);
  });

  // Handle initial page load
  navigateTo(window.location.hash);
}

/* Navbar Scroll Glassmorphism */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* Mobile Navigation Toggle & Backdrop */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const backdrop = document.getElementById('mobile-nav-backdrop');

  function setMenuState(open) {
    if (navMenu) navMenu.classList.toggle('open', open);
    if (backdrop) backdrop.classList.toggle('active', open);
    if (toggleBtn) {
      toggleBtn.classList.toggle('active', open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.innerHTML = open ? '✕' : '☰';
    }
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !navMenu.classList.contains('open');
      setMenuState(willOpen);
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => {
      setMenuState(false);
    });
  }

  // Close menu when tapping any navigation link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      setMenuState(false);
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('open')) {
      setMenuState(false);
    }
  });
}

/* Interactive Laravel Controller Typewriter & Execution Simulator */
const SNIPPETS = {
  candidate: {
    title: 'CandidateController.php',
    code: [
      "namespace App\\Http\\Controllers;",
      "use App\\Models\\DeveloperProfile;",
      "use App\\Services\\JobMatchingService;",
      "",
      "class CandidateController extends Controller {",
      "    public function evaluateCandidate(): JsonResponse {",
      "        $candidate = DeveloperProfile::name('Jordan Blake')",
      "            ->role('Backend Developer')",
      "            ->experience('3 Years')",
      "            ->projects(['Nimbus Cart', 'Fleetly', 'Bright Books', 'Aster Park'])",
      "            ->status('Open to New Opportunities');",
      "",
      "        return response()->json([",
      "            'candidate' => 'Jordan Blake',",
      "            'notice_period' => '2 Weeks',",
      "            'preferred_location' => 'Remote / Hybrid',",
      "            'verified_skills' => $candidate->getSkills()",
      "        ], 200);",
      "    }",
      "}"
    ],
    output: '<div style="color: #34d399; font-weight: 600;">[HTTP 200 OK] Candidate Query Executed in 1.4ms</div><div style="color: var(--accent-gold); font-size: 0.8rem; margin-top: 4px;">{ "status": "Profile Verified", "candidate": "Jordan Blake", "exp": "3 Years commercial" }</div>'
  },
  orders: {
    title: 'OrderController.php',
    code: [
      "namespace App\\Http\\Controllers\\Admin;",
      "use App\\Models\\StoreOrder;",
      "use App\\Events\\OrderDispatched;",
      "",
      "class OrderController extends Controller {",
      "    public function dispatchOrder(StoreOrder $order): JsonResponse {",
      "        $order->update(['status' => 'out_for_delivery']);",
      "        event(new OrderDispatched($order));",
      "",
      "        return response()->json([",
      "            'order_id' => $order->id,",
      "            'status' => 'Dispatched to Delivery Partner',",
      "            'store' => $order->store->name",
      "        ]);",
      "    }",
      "}"
    ],
    output: '<div style="color: #34d399; font-weight: 600;">[HTTP 200 OK] Order #ORD-4417 Dispatched</div><div style="color: var(--accent-gold); font-size: 0.8rem; margin-top: 4px;">{ "event": "OrderDispatched", "driver_notified": true }</div>'
  },
  fleet: {
    title: 'FleetService.php',
    code: [
      "namespace App\\Services;",
      "use App\\Models\\Vehicle;",
      "use Illuminate\\Support\\Facades\\Notification;",
      "",
      "class FleetService {",
      "    public function checkServiceDue(): int {",
      "        $flagged = Vehicle::whereColumn('odometer', '>=', 'next_service_km')",
      "            ->update(['status' => 'maintenance_due']);",
      "",
      "        return $flagged;",
      "    }",
      "}"
    ],
    output: '<div style="color: #34d399; font-weight: 600;">[CRON SUCCESS] 9 Vehicles Flagged for Scheduled Maintenance</div><div style="color: var(--accent-gold); font-size: 0.8rem; margin-top: 4px;">{ "alerts_sent": 9, "fleet_status": "synced" }</div>'
  }
};

let currentSnippetKey = 'candidate';
let typewriterTimeout = null;

function initTypewriter() {
  switchSnippet('candidate');
}

function switchSnippet(key) {
  if (!SNIPPETS[key]) return;
  currentSnippetKey = key;

  // Clear existing typewriter timeout
  if (typewriterTimeout) clearTimeout(typewriterTimeout);

  const target = document.getElementById('typewriter-code');
  const titleEl = document.getElementById('code-window-filename');
  const outputConsole = document.getElementById('typewriter-output');
  if (!target) return;

  if (titleEl) titleEl.textContent = SNIPPETS[key].title;
  if (outputConsole) outputConsole.style.display = 'none';

  // Update snippet tab buttons UI
  document.querySelectorAll('.code-tab').forEach(tab => {
    tab.classList.remove('active');
    if (tab.getAttribute('data-snippet') === key) tab.classList.add('active');
  });

  const lines = SNIPPETS[key].code;
  let currentLine = 0;
  let currentChar = 0;
  let htmlOutput = "";

  function type() {
    if (currentLine < lines.length) {
      const lineText = lines[currentLine];
      if (currentChar < lineText.length) {
        htmlOutput += escapeChar(lineText.charAt(currentChar));
        target.innerHTML = htmlOutput + '<span class="typing-cursor"></span>';
        currentChar++;
        typewriterTimeout = setTimeout(type, 14);
      } else {
        htmlOutput += "\n";
        currentLine++;
        currentChar = 0;
        typewriterTimeout = setTimeout(type, 80);
      }
    } else {
      target.innerHTML = htmlOutput + '<span class="typing-cursor"></span>';
      if (outputConsole) {
        outputConsole.style.display = 'block';
        outputConsole.innerHTML = SNIPPETS[key].output;
      }
    }
  }

  function escapeChar(c) {
    if (c === '<') return '&lt;';
    if (c === '>') return '&gt;';
    if (c === '&') return '&amp;';
    return c;
  }

  typewriterTimeout = setTimeout(type, 200);
}

/* Resume Modal Handlers */
function openResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (modal) modal.classList.add('active');
}

function closeResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (modal) modal.classList.remove('active');
}

/* Hero Title Dynamic Typing Animation */
function initHeroTyping() {
  const typingText = document.querySelector(".typing-text");
  if (!typingText) return;

  const designations = [
    "PHP Developer",
    "Backend Developer",
    "Laravel Developer",
    "Web Developer",
    "Web Application Developer"
  ];

  let designationIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentText = designations[designationIndex];

    if (!isDeleting) {
      typingText.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
        return;
      }
    } else {
      typingText.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        designationIndex++;

        if (designationIndex >= designations.length) {
          designationIndex = 0;
        }
      }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 100);
  }

  typeEffect();
}