/* ============================================================
   CityConnect – app.js
   Covers all 10 HTML5 exercises using vanilla JavaScript only
   ============================================================ */

/* ─────────────────────────────────────────────────────────────
   EXERCISE 1 — HTML5 Base Template
   The base template is in index.html (DOCTYPE, lang, charset,
   comments). This block logs the document structure on load.
───────────────────────────────────────────────────────────────*/
console.group('📄 Exercise 1 – Document Structure');
console.log('DOCTYPE :', document.doctype.name);
console.log('HTML lang:', document.documentElement.lang);
console.log('Charset :', document.querySelector('meta[charset]').getAttribute('charset'));
console.log('Sections:', [...document.querySelectorAll('section')].map(s => s.id));
console.groupEnd();

/* ─────────────────────────────────────────────────────────────
   EXERCISE 2 — Navigation and Linking
   Smooth scroll for all anchor links + mobile nav toggle.
───────────────────────────────────────────────────────────────*/
(function initNavigation() {
  /* Mobile nav toggle */
  const toggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => navLinks.classList.toggle('open'));

  /* Close mobile nav on link click */
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* Highlight active nav link on scroll */
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(s => obs.observe(s));
  console.log('✅ Exercise 2 – Navigation initialised');
})();

/* ─────────────────────────────────────────────────────────────
   EXERCISE 3 — Welcome Banner (id / class / inline styles)
   The banner is in HTML. Here we apply JS-driven class toggles.
───────────────────────────────────────────────────────────────*/
(function initWelcomeBanner() {
  const banner = document.getElementById('welcomeBanner');
  banner.style.backgroundColor = '#1a1a2e'; // blue-dark via JS

  /* Apply .highlight to the bold tag inside the banner */
  const bold = banner.querySelector('strong');
  if (bold) bold.classList.add('highlight');

  console.log('✅ Exercise 3 – Welcome banner styled');
})();

/* ─────────────────────────────────────────────────────────────
   EXERCISE 4 — Image Gallery (table, img, alt, title, class)
───────────────────────────────────────────────────────────────*/
(function buildGallery() {
  const galleryData = [
    { src: 'https://placehold.co/400x250/1a1a2e/e0c97e?text=Town+Hall+2024',      alt: 'Town Hall Meeting 2024',   title: 'Annual Town Hall Meeting', caption: '📋 Town Hall Meeting — March 2024' },
    { src: 'https://placehold.co/400x250/1e2a1a/7ec97e?text=Art+Fair+2024',       alt: 'Art Fair 2024',            title: 'Community Art Fair',       caption: '🎨 Art Fair — April 2024'         },
    { src: 'https://placehold.co/400x250/2a1a1e/c97e7e?text=Marathon+2024',       alt: 'City Marathon 2024',       title: 'Annual City Marathon',     caption: '🏃 City Marathon — May 2024'      },
    { src: 'https://placehold.co/400x250/1a2a2a/7ec9c9?text=Garden+Festival',     alt: 'Garden Festival 2024',     title: 'Garden & Nature Festival', caption: '🌿 Garden Festival — June 2024'   },
    { src: 'https://placehold.co/400x250/2a2a1a/c9c97e?text=Tech+Workshop',       alt: 'Tech Workshop 2024',       title: 'Annual Tech Workshop',     caption: '💻 Tech Workshop — July 2024'    },
    { src: 'https://placehold.co/400x250/2a1a2a/c97ec9?text=Cultural+Night',      alt: 'Cultural Night 2024',      title: 'Cultural Night Gala',      caption: '🎭 Cultural Night — August 2024' },
  ];

  const tbody = document.querySelector('#galleryTable tbody');
  // 2 rows × 3 columns
  for (let row = 0; row < 2; row++) {
    const tr = document.createElement('tr');
    for (let col = 0; col < 3; col++) {
      const item = galleryData[row * 3 + col];
      const td = document.createElement('td');
      td.innerHTML = `
        <img src="${item.src}"
             alt="${item.alt}"
             title="${item.title}"
             class="gallery-img"
             ondblclick="enlargeImage(this)" />
        <div class="gallery-caption">${item.caption}</div>`;
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  console.log('✅ Exercise 4 – Gallery table built');
})();

/* ─────────────────────────────────────────────────────────────
   EXERCISE 5 — Event Registration Form
───────────────────────────────────────────────────────────────*/
const EVENT_FEES = {
  townhall: 'Free',
  artfair:  '₹150',
  marathon: '₹200',
  garden:   '₹100',
  workshop: '₹300',
};

/* Show fee when event type changes (also used by feedback form) */
document.getElementById('eventType').addEventListener('change', function () {
  const display = document.getElementById('feeDisplay');
  const amount  = document.getElementById('feeAmount');
  if (this.value) {
    amount.textContent = EVENT_FEES[this.value] || '–';
    display.style.display = 'block';
  } else {
    display.style.display = 'none';
  }
});

/* Form submit handler (called via onclick in HTML too) */
function handleRegister(e) {
  if (e) e.preventDefault();

  const name      = document.getElementById('fullName').value.trim();
  const email     = document.getElementById('email').value.trim();
  const date      = document.getElementById('eventDate').value;
  const eventType = document.getElementById('eventType').value;
  const output    = document.getElementById('formOutput');

  if (!name || !email || !date || !eventType) {
    output.textContent = '⚠️  Please fill in all required fields.';
    output.className = 'form-output error';
    return;
  }

  const fee = EVENT_FEES[eventType] || 'Free';
  output.innerHTML = `✅ Registration confirmed!<br/>
    <strong>${name}</strong>, you've registered for the <strong>${eventType}</strong> event on
    <strong>${date}</strong>. Fee: <strong>${fee}</strong>.<br/>
    A confirmation will be sent to <strong>${email}</strong>.`;
  output.className = 'form-output success';

  /* Store registration in sessionStorage */
  sessionStorage.setItem('lastRegistration', JSON.stringify({ name, email, date, eventType, fee }));
  console.log('✅ Exercise 5 – Registration saved to sessionStorage');
}

document.getElementById('registrationForm').addEventListener('submit', handleRegister);

/* ─────────────────────────────────────────────────────────────
   EXERCISE 6 — Event Feedback with Event Handling
   blur, change, click, dblclick, keyboard events
───────────────────────────────────────────────────────────────*/

/* onblur – phone validation */
function validatePhone(input) {
  const hint = document.getElementById(
    input.id === 'phone' ? 'phoneHint' : 'fbPhoneHint'
  );
  const raw = input.value.replace(/\D/g, '');
  if (input.value === '') {
    hint.textContent = '';
    hint.className = 'field-hint';
  } else if (raw.length >= 10 && raw.length <= 13) {
    hint.textContent = '✔ Valid phone number';
    hint.className = 'field-hint success';
  } else {
    hint.textContent = '✘ Enter a valid phone number (10–13 digits)';
    hint.className = 'field-hint error';
  }
}

/* Attach blur to the registration phone too */
document.getElementById('phone').addEventListener('blur', function () {
  validatePhone(this);
});

/* onchange – show event fee in feedback form */
function showEventFee(select) {
  const tag = document.getElementById('eventFeeTag');
  const opt = select.options[select.selectedIndex];
  if (select.value) {
    const fee = opt.getAttribute('data-fee') || '–';
    tag.textContent = `💰 Event Fee: ${fee}`;
  } else {
    tag.textContent = '';
  }
}

/* onkeyup/onkeydown – character counter */
function countChars(textarea) {
  const counter = document.getElementById('charCounter');
  const len = textarea.value.length;
  const max = textarea.maxLength || 300;
  counter.textContent = `${len} / ${max}`;
  counter.style.color = len >= max * 0.85 ? '#ff4d6d' : '';
}

/* onclick – feedback submission */
function submitFeedback() {
  const event = document.getElementById('fbEvent').value;
  const phone = document.getElementById('fbPhone').value.trim();
  const text  = document.getElementById('fbText').value.trim();
  const out   = document.getElementById('feedbackOutput');

  if (!event || !text) {
    out.textContent = '⚠️  Please select an event and write your feedback.';
    out.className = 'form-output error';
    return;
  }

  out.innerHTML = `✅ Thank you! Your feedback for <strong>${event}</strong> has been received.`;
  out.className = 'form-output success';
  console.log('Exercise 6 – Feedback submitted', { event, phone, text });
}

/* ondblclick – enlarge gallery image */
function enlargeImage(img) {
  if (img.classList.contains('enlarged')) {
    img.classList.remove('enlarged');
  } else {
    // Remove any existing enlarged image first
    document.querySelectorAll('.gallery-img.enlarged').forEach(i => i.classList.remove('enlarged'));
    img.classList.add('enlarged');
    // Click anywhere to close
    const close = (ev) => {
      if (ev.target !== img) { img.classList.remove('enlarged'); document.removeEventListener('click', close); }
    };
    setTimeout(() => document.addEventListener('click', close), 10);
  }
}

console.log('✅ Exercise 6 – Event handlers registered');

/* ─────────────────────────────────────────────────────────────
   EXERCISE 7 — Video Invite & Media Events + onbeforeunload
───────────────────────────────────────────────────────────────*/
function videoReady() {
  const status = document.getElementById('videoStatus');
  status.textContent = '▶ Video ready to play!';
  status.classList.add('ready');
  console.log('Exercise 7 – oncanplay fired: video is ready');
}

/* onbeforeunload warning when registration form has unsaved data */
let formDirty = false;
document.getElementById('registrationForm').addEventListener('input', () => { formDirty = true; });
document.getElementById('registrationForm').addEventListener('submit', () => { formDirty = false; });

window.addEventListener('beforeunload', (e) => {
  if (formDirty) {
    const msg = 'You have unsubmitted registration details. Are you sure you want to leave?';
    e.preventDefault();
    e.returnValue = msg;
    console.log('Exercise 7 – onbeforeunload triggered');
    return msg;
  }
});

console.log('✅ Exercise 7 – Media events set up');

/* ─────────────────────────────────────────────────────────────
   EXERCISE 8 — Saving User Preferences (localStorage / sessionStorage)
───────────────────────────────────────────────────────────────*/
(function initPreferences() {
  const select = document.getElementById('prefEventType');
  const status = document.getElementById('prefStatus');

  /* On load, restore saved preference */
  const saved = localStorage.getItem('preferredEventType');
  if (saved) {
    select.value = saved;
    status.textContent = `🔖 Restored preference: ${saved}`;
    status.style.color = 'var(--clr-gold)';
  }

  console.log('✅ Exercise 8 – Preferences loaded from localStorage');
})();

function savePreference() {
  const val    = document.getElementById('prefEventType').value;
  const status = document.getElementById('prefStatus');
  if (!val) { status.textContent = '⚠️  Select an event type first.'; status.style.color = '#ff4d6d'; return; }

  localStorage.setItem('preferredEventType', val);
  sessionStorage.setItem('sessionPref', val);
  status.textContent = `✔ "${val}" saved to localStorage.`;
  status.style.color = '#4dff91';
  console.log('Exercise 8 – Preference saved:', val);
}

function clearPreferences() {
  localStorage.clear();
  sessionStorage.clear();
  document.getElementById('prefEventType').value = '';
  const status = document.getElementById('prefStatus');
  status.textContent = '🗑 All preferences cleared.';
  status.style.color = '#ff4d6d';
  console.log('Exercise 8 – localStorage & sessionStorage cleared');
}

/* ─────────────────────────────────────────────────────────────
   EXERCISE 9 — Geolocation for Event Mapping
───────────────────────────────────────────────────────────────*/
const NEARBY_EVENTS_MOCK = [
  { name: 'Town Hall Meeting', dist: '0.8 km', date: 'Jun 5',  tag: 'Civic'   },
  { name: 'Art Fair',          dist: '1.2 km', date: 'Jun 12', tag: 'Culture' },
  { name: 'City Marathon',     dist: '2.0 km', date: 'Jun 20', tag: 'Sports'  },
  { name: 'Garden Festival',   dist: '3.5 km', date: 'Jul 3',  tag: 'Nature'  },
];

function findLocation() {
  const output   = document.getElementById('locationOutput');
  const nearby   = document.getElementById('nearbyEvents');

  output.innerHTML = '<p class="placeholder-text">📡 Detecting your location...</p>';
  nearby.innerHTML = '';

  if (!navigator.geolocation) {
    output.innerHTML = '<div class="location-error">❌ Geolocation is not supported by your browser.</div>';
    return;
  }

  navigator.geolocation.getCurrentPosition(
    /* Success */
    (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      output.innerHTML = `
        <div class="location-box">
          <strong>📍 Your Location</strong><br/>
          Latitude:  <strong>${latitude.toFixed(5)}</strong><br/>
          Longitude: <strong>${longitude.toFixed(5)}</strong><br/>
          Accuracy:  <strong>±${Math.round(accuracy)} m</strong>
        </div>`;

      /* Render nearby events mock */
      NEARBY_EVENTS_MOCK.forEach((ev, i) => {
        const card = document.createElement('div');
        card.className = 'nearby-card';
        card.style.animationDelay = `${i * 0.1}s`;
        card.innerHTML = `
          <div class="tag">${ev.tag}</div>
          <strong>${ev.name}</strong>
          <p>📅 ${ev.date} &nbsp;|&nbsp; 📍 ${ev.dist} away</p>`;
        nearby.appendChild(card);
      });

      console.log('Exercise 9 – Position obtained:', { latitude, longitude, accuracy });
    },
    /* Error */
    (err) => {
      const msgs = {
        1: '🔒 Permission denied. Please allow location access.',
        2: '📡 Position unavailable. Try again.',
        3: '⏱ Request timed out. Check your connection.',
      };
      output.innerHTML = `<div class="location-error">${msgs[err.code] || '❌ An unknown error occurred.'}</div>`;
      console.warn('Exercise 9 – Geolocation error:', err.message);
    },
    /* Options – high accuracy */
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    }
  );
}

console.log('✅ Exercise 9 – Geolocation handler ready');

/* ─────────────────────────────────────────────────────────────
   EXERCISE 10 — Debugging helpers (Chrome DevTools)
   Add log group, a reachable breakpoint, and expose helpers.
───────────────────────────────────────────────────────────────*/
(function initDebugging() {
  console.group('🛠 Exercise 10 – Debug Information');

  /* Log all sections for inspect-element practice */
  document.querySelectorAll('section').forEach((s, i) => {
    console.log(`Section ${i + 1}:`, s.id, '→', s.className || '(no class)');
  });

  /* Expose debug utility on window for Console tab exploration */
  window.debugPortal = {
    getRegistration: () => JSON.parse(sessionStorage.getItem('lastRegistration') || 'null'),
    getPreference:   () => localStorage.getItem('preferredEventType'),
    getAllSections:  () => [...document.querySelectorAll('section[id]')].map(s => s.id),
    triggerBreakpoint() {
      /* Put a breakpoint on the next line in DevTools → Sources */
      debugger; // eslint-disable-line no-debugger
      console.log('Breakpoint hit! Inspect variables in DevTools → Sources tab.');
    }
  };

  console.log('💡 Tip: Type window.debugPortal in the Console to explore helpers.');
  console.groupEnd();
})();

/* ─────────────────────────────────────────────────────────────
   EVENTS DATA — Render event cards (Exercise 4 + bonus UI)
───────────────────────────────────────────────────────────────*/
(function buildEventsGrid() {
  const events = [
    { tag: 'Civic',   title: 'Town Hall Meeting',  date: 'Jun 5, 2025',  loc: 'City Hall, Central',  fee: 'Free',  color: '#4d8fff', src: 'https://placehold.co/400x250/1a1a2e/4d8fff?text=Town+Hall'   },
    { tag: 'Culture', title: 'Community Art Fair', date: 'Jun 12, 2025', loc: 'Riverside Park',       fee: '₹150',  color: '#e0c97e', src: 'https://placehold.co/400x250/2a2000/e0c97e?text=Art+Fair'    },
    { tag: 'Sports',  title: 'City Marathon',       date: 'Jun 20, 2025', loc: 'Stadium Road',         fee: '₹200',  color: '#ff4d6d', src: 'https://placehold.co/400x250/2a0010/ff4d6d?text=Marathon'    },
    { tag: 'Nature',  title: 'Garden Festival',     date: 'Jul 3, 2025',  loc: 'Botanical Gardens',   fee: '₹100',  color: '#4dff91', src: 'https://placehold.co/400x250/002a10/4dff91?text=Garden'      },
    { tag: 'Tech',    title: 'Tech Workshop',       date: 'Jul 15, 2025', loc: 'Innovation Hub',       fee: '₹300',  color: '#c97eff', src: 'https://placehold.co/400x250/1a002a/c97eff?text=Workshop'   },
    { tag: 'Social',  title: 'Cultural Night',      date: 'Aug 1, 2025',  loc: 'Town Square',          fee: '₹50',   color: '#ff9f4d', src: 'https://placehold.co/400x250/2a1000/ff9f4d?text=Cultural'   },
  ];

  const grid = document.getElementById('eventsGrid');
  events.forEach((ev, i) => {
    const card = document.createElement('article');
    card.className = 'event-card';
    card.style.animationDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <img src="${ev.src}" alt="${ev.title}" title="${ev.title}" class="event-card-img" />
      <div class="event-card-body">
        <div class="event-card-tag" style="color:${ev.color}">${ev.tag}</div>
        <div class="event-card-title">${ev.title}</div>
        <div class="event-card-meta">📅 ${ev.date} &nbsp;|&nbsp; 📍 ${ev.loc}</div>
        <span class="event-card-fee">${ev.fee}</span>
      </div>`;
    grid.appendChild(card);
  });

  console.log('✅ Events grid rendered');
})();

/* ─────────────────────────────────────────────────────────────
   Scroll-reveal animation for sections
───────────────────────────────────────────────────────────────*/
(function scrollReveal() {
  const items = document.querySelectorAll('.event-card, .nearby-card, .preferences-card, .feedback-form, .video-wrapper');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animation = 'fadeUp .6s ease both';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => obs.observe(el));
})();
