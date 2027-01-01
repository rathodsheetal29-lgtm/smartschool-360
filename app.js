/* ============================================================================
   SMARTSCHOOL 360 — INTERACTIVE STORYTELLING & DATA CONTROLLER
   All school, student, fee, and revenue data are fictional DEMO scenarios.
   ============================================================================ */

(function () {
  'use strict';

  window.SMARTSCHOOL_SCENE_INDEX = 0;

  const scenes = Array.from(document.querySelectorAll('.scene'));
  const topbar = document.getElementById('topbar');
  const progressFill = document.getElementById('progress-fill');
  const dockDots = document.getElementById('dock-dots');
  const dockCounter = document.getElementById('dock-counter');
  const prevBtn = document.getElementById('prev-scene-btn');
  const nextBtn = document.getElementById('next-scene-btn');
  const drawerList = document.getElementById('drawer-list');
  const drawer = document.getElementById('scene-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');

  // ---------------------------------------------------------------------------
  // 1. Navigation, Scene Drawer, Keyboard & Fullscreen
  // ---------------------------------------------------------------------------
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function jumpToScene(index) {
    const clamped = Math.max(0, Math.min(scenes.length - 1, index));
    scenes[clamped].scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveScene(clamped);
    closeDrawer();
  }

  function setActiveScene(index) {
    window.SMARTSCHOOL_SCENE_INDEX = index;
    const activeEl = scenes[index];
    const theme = activeEl.getAttribute('data-theme') || 'dark';
    topbar.classList.toggle('is-light', theme === 'light');

    const pct = ((index + 1) / scenes.length) * 100;
    progressFill.style.width = `${pct}%`;
    dockCounter.textContent = `${pad2(index + 1)} / ${pad2(scenes.length)}`;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === scenes.length - 1;

    document.querySelectorAll('.dock-dot').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
    document.querySelectorAll('.drawer-item').forEach((item, i) => {
      item.classList.toggle('active', i === index);
    });
  }

  scenes.forEach((sc, i) => {
    const title = sc.getAttribute('data-title') || `Scene ${pad2(i + 1)}`;
    const dot = document.createElement('button');
    dot.className = 'dock-dot' + (i === 0 ? ' active' : '');
    dot.type = 'button';
    dot.title = `${pad2(i + 1)} · ${title}`;
    dot.setAttribute('aria-label', `Jump to ${title}`);
    dot.addEventListener('click', () => jumpToScene(i));
    dockDots.appendChild(dot);

    const item = document.createElement('button');
    item.className = 'drawer-item' + (i === 0 ? ' active' : '');
    item.type = 'button';
    item.innerHTML = `<span class="drawer-num">${pad2(i + 1)}</span><span class="drawer-label">${title}</span>`;
    item.addEventListener('click', () => jumpToScene(i));
    drawerList.appendChild(item);
  });

  prevBtn.addEventListener('click', () => jumpToScene(window.SMARTSCHOOL_SCENE_INDEX - 1));
  nextBtn.addEventListener('click', () => jumpToScene(window.SMARTSCHOOL_SCENE_INDEX + 1));

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-jump');
      const idx = scenes.findIndex((s) => s.id === targetId);
      if (idx >= 0) jumpToScene(idx);
    });
  });

  function openDrawer() {
    drawer.classList.add('open');
    drawerBackdrop.classList.add('open');
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
  }
  document.getElementById('drawer-open-btn').addEventListener('click', openDrawer);
  document.getElementById('drawer-close-btn').addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  document.getElementById('fullscreen-btn').addEventListener('click', toggleFullscreen);
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
      if (drawer.classList.contains('open')) return;
      e.preventDefault();
      jumpToScene(window.SMARTSCHOOL_SCENE_INDEX + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
      if (drawer.classList.contains('open')) return;
      e.preventDefault();
      jumpToScene(window.SMARTSCHOOL_SCENE_INDEX - 1);
    } else if (e.key === 'Escape') {
      closeDrawer();
    } else if (e.key.toLowerCase() === 'f') {
      toggleFullscreen();
    }
  });

  // Track active scene on scroll via IntersectionObserver
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
          const idx = scenes.indexOf(entry.target);
          if (idx >= 0) setActiveScene(idx);
        }
      });
    },
    { threshold: [0.45, 0.7] }
  );
  scenes.forEach((s) => io.observe(s));

  // Optional GSAP gentle entrance polish
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    scenes.forEach((sec) => {
      const inner = sec.querySelector('.scene-inner');
      if (!inner) return;
      gsap.fromTo(
        inner,
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { trigger: sec, start: 'top 80%', once: true },
        }
      );
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Scene 02 — Interactive Communication Chaos → Centralized Platform
  // ---------------------------------------------------------------------------
  const chaosStage = document.getElementById('chaos-stage');
  const chaosItems = [
    { ch: 'Class Chat', type: 'PDF', title: 'Homework PDF', sub: 'Grade 6 · Math Ch. 4', sx: -295, sy: -150, sr: -9, cx: -210, cy: -115 },
    { ch: 'Broadcast List', type: 'DOC', title: 'Exam Timetable', sub: 'Term 2 Schedule', sx: 260, sy: -158, sr: 7, cx: 210, cy: -115 },
    { ch: 'Email Thread', type: 'NOTICE', title: 'School Circular', sub: 'PTM Saturday 10 AM', sx: -335, sy: 12, sr: 6, cx: -255, cy: 0 },
    { ch: 'SMS Alert', type: 'LIVE', title: 'Attendance Update', sub: 'Marked Present 8:15 AM', sx: 315, sy: -10, sr: -6, cx: 255, cy: 0 },
    { ch: 'Video Link', type: 'MEDIA', title: 'Video Lesson', sub: 'Science Lab Walkthrough', sx: -255, sy: 145, sr: -5, cx: -210, cy: 115 },
    { ch: 'Paper Slip', type: 'FEE', title: 'Fee Reminder', sub: 'Quarter 3 Due Date', sx: 250, sy: 140, sr: 8, cx: 210, cy: 115 },
    { ch: 'Group Post', type: 'EVENT', title: 'Sports Announcement', sub: 'Inter-house Trials', sx: -25, sy: -175, sr: 4, cx: 0, cy: -156 },
    { ch: 'Phone Call', type: 'TICKET', title: 'Parent Complaint', sub: 'Bus Route 4 Delay', sx: 35, sy: 165, sr: -4, cx: 0, cy: 156 },
  ];

  const chaosEls = chaosItems.map((it) => {
    const el = document.createElement('div');
    el.className = 'chaos-card';
    el.innerHTML = `<div class="chaos-channel"><span>${it.ch}</span><span>${it.type}</span></div><h4>${it.title}</h4><p>${it.sub}</p>`;
    el.style.transform = `translate(calc(-50% + ${it.sx}px), calc(-50% + ${it.sy}px)) rotate(${it.sr}deg)`;
    el.addEventListener('click', () => setChaosMode(!chaosStage.classList.contains('centralized')));
    chaosStage.appendChild(el);
    return { el, data: it };
  });

  function setChaosMode(central) {
    chaosStage.classList.toggle('centralized', central);
    document.getElementById('chaos-scattered-btn').classList.toggle('active', !central);
    document.getElementById('chaos-central-btn').classList.toggle('active', central);
    chaosEls.forEach(({ el, data }) => {
      if (central) {
        el.style.transform = `translate(calc(-50% + ${data.cx}px), calc(-50% + ${data.cy}px)) rotate(0deg) scale(0.92)`;
      } else {
        el.style.transform = `translate(calc(-50% + ${data.sx}px), calc(-50% + ${data.sy}px)) rotate(${data.sr}deg) scale(1)`;
      }
    });
  }
  document.getElementById('chaos-scattered-btn').addEventListener('click', () => setChaosMode(false));
  document.getElementById('chaos-central-btn').addEventListener('click', () => setChaosMode(true));

  // ---------------------------------------------------------------------------
  // 3. Scene 03 — 12-Module Interactive Ecosystem Orbit
  // ---------------------------------------------------------------------------
  const modulesData = [
    { id: 'comm', name: 'Communication', icon: '💬', phase: 'MVP Core', users: 'Admin · Teachers · Parents', pct: 94, desc: 'Structured school circulars, class updates, and moderated parent-teacher messaging without noisy group chats.', pts: ['Read receipts for critical notices', 'Class & division targeted broadcasts', 'Archived searchable history'] },
    { id: 'hw', name: 'Homework', icon: '📘', phase: 'MVP Core', users: 'Teachers · Parents · Students', pct: 92, desc: 'Subject-wise homework with attachments, due dates, and parent acknowledgement tracking.', pts: ['PDF, image & video attachments', 'Due-date reminders', 'Acknowledged vs pending view'] },
    { id: 'att', name: 'Attendance', icon: '✅', phase: 'MVP Core', users: 'Teachers · Parents · Admin', pct: 96, desc: 'One-tap daily classroom attendance with instant absence alerts and monthly analytics.', pts: ['Fast class roll call', 'Automated parent alerts', 'Monthly trend reports'] },
    { id: 'res', name: 'Results', icon: '📊', phase: 'MVP Core', users: 'Teachers · Parents · Admin', pct: 88, desc: 'Term exam marks entry, digital report cards, and subject-wise performance tracking.', pts: ['Configurable grading scales', 'Downloadable digital marksheets', 'Progress comparison'] },
    { id: 'fees', name: 'Fees', icon: '₹', phase: 'Growth Module', users: 'Accounts · Parents · Principal', pct: 82, desc: 'Fee schedules, payment status visibility, digital receipts, and gentle due reminders.', pts: ['Installment tracking', 'Receipt archive for parents', 'Pending dues dashboard'] },
    { id: 'events', name: 'Events', icon: '📅', phase: 'Growth Module', users: 'All School Roles', pct: 78, desc: 'Unified school calendar for annual days, PTMs, holidays, exams, and competitions.', pts: ['RSVPs & reminders', 'Grade-specific event filtering', 'Attachment support'] },
    { id: 'sports', name: 'Sports', icon: '🏅', phase: 'Optional Module', users: 'Coaches · Students · Parents', pct: 70, desc: 'Track house activities, team selections, practice schedules, and achievement badges.', pts: ['Fixture schedules', 'Coach announcements', 'Student achievement logs'] },
    { id: 'comp', name: 'Complaints', icon: '🛠️', phase: 'Growth Module', users: 'Parents · Admin · Principal', pct: 76, desc: 'Structured grievance ticketing with routing, status updates, and resolution audit trails.', pts: ['Category-based routing', 'Ticket SLA visibility', 'Closed-loop parent feedback'] },
    { id: 'trans', name: 'Transport', icon: '🚌', phase: 'Optional Module', users: 'Transport Mgr · Parents', pct: 74, desc: 'Route rosters, pickup schedules, driver contact details, and delay notifications.', pts: ['Route & stop mapping', 'Instant delay notices', 'Bus capacity management'] },
    { id: 'docs', name: 'Documents', icon: '🗂️', phase: 'MVP Core', users: 'Admin · Teachers · Parents', pct: 85, desc: 'Central vault for circulars, forms, bonafide certificates, syllabi, and policies.', pts: ['Role-scoped visibility', 'Versioned school policies', 'Easy parent downloads'] },
    { id: 'gallery', name: 'Gallery', icon: '🖼️', phase: 'Optional Module', users: 'Teachers · Parents · Admin', pct: 68, desc: 'Curated, privacy-respecting photo albums of campus events and student milestones.', pts: ['Album moderation before publish', 'Class-level sharing controls', 'High-clarity organization'] },
    { id: 'ai', name: 'AI Assistant', icon: '✦', phase: 'Future Roadmap', users: 'All Roles (Role-Scoped)', pct: 62, desc: 'Future-ready assistant for drafting circulars, answering FAQs, translating notices, and spotting trends.', pts: ['Clearly scoped post-MVP', 'Human-in-the-loop approvals', 'Multilingual parent summaries'] },
  ];

  const orbitStage = document.getElementById('orbit-stage');
  const orbitSvg = document.getElementById('orbit-svg');
  const cx = 350;
  const cy = 270;

  function renderModuleInspector(mod) {
    document.getElementById('mod-icon').textContent = mod.icon;
    const badge = document.getElementById('mod-phase');
    badge.textContent = mod.phase;
    badge.className = mod.phase === 'Future Roadmap' ? 'badge-future' : 'badge-mvp';
    document.getElementById('mod-title').textContent = mod.name;
    document.getElementById('mod-desc').textContent = mod.desc;
    document.getElementById('mod-metric-value').textContent = mod.users;
    document.getElementById('mod-bar').style.width = `${mod.pct}%`;
    document.getElementById('mod-list').innerHTML = mod.pts.map((p) => `<li>${p}</li>`).join('');
  }

  modulesData.forEach((mod, i) => {
    const angle = (i / modulesData.length) * Math.PI * 2 - Math.PI / 2;
    const rx = i % 2 === 0 ? 228 : 162;
    const ry = i % 2 === 0 ? 196 : 142;
    const px = 50 + ((Math.cos(angle) * rx) / 700) * 100;
    const py = 50 + ((Math.sin(angle) * ry) / 540) * 100;

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', cx);
    line.setAttribute('y1', cy);
    line.setAttribute('x2', cx + Math.cos(angle) * rx);
    line.setAttribute('y2', cy + Math.sin(angle) * ry);
    line.setAttribute('stroke', 'rgba(200,169,106,0.28)');
    line.setAttribute('stroke-width', '1.2');
    line.setAttribute('stroke-dasharray', '4 5');
    orbitSvg.appendChild(line);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'module-node' + (i === 0 ? ' active' : '');
    btn.style.left = `${px}%`;
    btn.style.top = `${py}%`;
    btn.innerHTML = `<span>${mod.icon}</span><span>${mod.name}</span>`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.module-node').forEach((n) => n.classList.remove('active'));
      btn.classList.add('active');
      renderModuleInspector(mod);
    });
    orbitStage.appendChild(btn);
  });
  renderModuleInspector(modulesData[0]);

  // ---------------------------------------------------------------------------
  // 4. Scene 04 — Interactive 3D User Tree & Multi-Tenant RBAC Inspector
  // ---------------------------------------------------------------------------
  const rolesData = {
    platform: {
      scope: 'Control Plane · Multi-Tenant SaaS',
      title: 'SmartSchool 360 Platform',
      summary: 'Central cloud foundation hosting shared application capabilities while keeping every school strictly isolated.',
      access: ['Tenant provisioning & onboarding', 'Global module catalog control', 'Platform uptime & audit oversight'],
      actions: ['Activate or pause tenant environments', 'Roll out feature updates safely', 'Manage SLA & support tiers'],
      visibility: ['No routine access to private student content', 'Aggregate operational health metrics only'],
    },
    tenant: {
      scope: 'Isolated School Environment',
      title: 'School Tenant Workspace',
      summary: 'Each school operates as an independent tenant with its own branding, users, academic calendar, and module toggles.',
      access: ['Strict tenant_id data isolation', 'School-specific login domain/branding', 'Custom academic year setup'],
      actions: ['Enable or disable optional modules', 'Define classes, divisions & subjects', 'Assign RBAC roles to staff'],
      visibility: ['Strictly restricted to this school’s students, parents & staff'],
    },
    admin_group: {
      scope: 'School Leadership & Operations',
      title: 'School Admin Portal',
      summary: 'Desktop command center governing academics, staffing, finance, communications, and permissions.',
      access: ['Full tenant operational modules', 'Delegated sub-role controls'],
      actions: ['Approve circulars & announcements', 'Manage admissions & promotions', 'Configure permissions & audit logs'],
      visibility: ['School-wide dashboards, attendance trends & fee summaries'],
    },
    principal: {
      scope: 'School Admin · Executive Role',
      title: 'Principal',
      summary: 'Highest school-level authority with bird’s-eye oversight across academics, staff, and parent escalations.',
      access: ['Full read/approve across all modules', 'Staff & teacher oversight'],
      actions: ['Approve key circulars & results', 'Review escalated complaints', 'View academic analytics'],
      visibility: ['Complete school performance, attendance & operations'],
    },
    admin_staff: {
      scope: 'School Admin · Operations Role',
      title: 'Admin Staff',
      summary: 'Manages daily records, student rosters, class assignments, circulars, and document vaults.',
      access: ['Student & teacher directory', 'Circulars, events & documents'],
      actions: ['Onboard students & link parent accounts', 'Update timetables & divisions', 'Publish approved notices'],
      visibility: ['Operational student & class data (no restricted finance edit)'],
    },
    accounts_staff: {
      scope: 'School Admin · Finance Role',
      title: 'Accounts Staff',
      summary: 'Focused workspace strictly scoped to fee structures, payment status, receipts, and reminders.',
      access: ['Fees, invoices & receipts module'],
      actions: ['Configure fee installments', 'Issue digital receipts', 'Send due reminders'],
      visibility: ['Financial ledgers & payment status only'],
    },
    transport_mgr: {
      scope: 'School Admin · Logistics Role',
      title: 'Transport Manager',
      summary: 'Coordinates school bus routes, stop allocations, driver records, and delay alerts.',
      access: ['Transport & route management'],
      actions: ['Assign students to routes/stops', 'Broadcast route delay alerts', 'Maintain vehicle schedules'],
      visibility: ['Route rosters & linked emergency contacts only'],
    },
    teachers_group: {
      scope: 'Faculty Workspace',
      title: 'Teachers Experience',
      summary: 'Streamlined mobile & web tools built to cut daily admin work and keep parents informed cleanly.',
      access: ['Assigned classes & subjects only'],
      actions: ['Mark daily attendance', 'Upload homework & study material', 'Publish exam marks & notices'],
      visibility: ['Only students in assigned classes/divisions'],
    },
    class_teacher: {
      scope: 'Teachers · Homeroom Lead',
      title: 'Class Teacher',
      summary: 'Owns daily attendance, parent communication, and holistic oversight for an assigned division.',
      access: ['Full assigned class roster', 'Attendance & parent messaging'],
      actions: ['Take roll call & alert absences', 'Coordinate parent queries', 'Approve class-level announcements'],
      visibility: ['All subjects’ overview for their homeroom class'],
    },
    subject_teacher: {
      scope: 'Teachers · Subject Specialist',
      title: 'Subject Teacher',
      summary: 'Focused workspace for uploading homework, sharing lessons, and entering marks for assigned subjects.',
      access: ['Assigned subject-class mappings'],
      actions: ['Post homework & video lessons', 'Upload term exam marks', 'Share subject notices'],
      visibility: ['Subject-relevant student progress only'],
    },
    parents_group: {
      scope: 'Family Mobile Experience',
      title: 'Parents Portal',
      summary: 'Calm, verified access exclusively to their own linked child’s school journey.',
      access: ['Verified parent-child account link'],
      actions: ['Acknowledge homework & circulars', 'Message teachers directly', 'Track fees, events & complaints'],
      visibility: ['Strictly linked child/children only — zero peer exposure'],
    },
    parent_1: {
      scope: 'Parents · Primary Guardian',
      title: 'Parent 1 (Primary)',
      summary: 'Primary linked guardian receiving real-time academic, attendance, fee, and urgent alerts.',
      access: ['Full linked child view & approvals'],
      actions: ['Submit leave requests & complaints', 'View fee receipts & report cards', 'Receive instant notifications'],
      visibility: ['Linked child academic & operational timeline'],
    },
    parent_2: {
      scope: 'Parents · Secondary Guardian',
      title: 'Parent 2 (Secondary)',
      summary: 'Equal visibility option for the second guardian so neither parent misses important school updates.',
      access: ['Synced linked child access'],
      actions: ['View homework, notices & events', 'Acknowledge school updates', 'Track transport status'],
      visibility: ['Linked child records per school policy'],
    },
    students_group: {
      scope: 'Learner Profile Layer',
      title: 'Students Experience',
      summary: 'Structured digital profile capturing homework, schedules, and cumulative academic growth.',
      access: ['Age-appropriate student access (optional)'],
      actions: ['View homework & timetable', 'Review exam results & badges', 'Access learning documents'],
      visibility: ['Own profile & academic record only'],
    },
    student_profile: {
      scope: 'Students · Identity Node',
      title: 'Student Profile',
      summary: 'Single verified identity record tying together class, division, house, transport stop, and guardians.',
      access: ['Read-only verified details'],
      actions: ['Update permitted preferences via admin', 'View house & club membership'],
      visibility: ['Personal profile scoped strictly within tenant'],
    },
    academic_record: {
      scope: 'Students · Growth Record',
      title: 'Academic Record',
      summary: 'Year-on-year history of attendance, homework completion, exam results, and co-curricular milestones.',
      access: ['Authorized parent, teacher & admin view'],
      actions: ['Export digital report cards', 'Track subject progress trends'],
      visibility: ['Protected by RBAC & tenant encryption'],
    },
  };

  function renderRole(key) {
    const r = rolesData[key];
    if (!r) return;
    document.getElementById('role-scope').textContent = r.scope;
    document.getElementById('role-title').textContent = r.title;
    document.getElementById('role-summary').textContent = r.summary;
    document.getElementById('role-access').innerHTML = r.access.map((x) => `<li>• ${x}</li>`).join('');
    document.getElementById('role-actions').innerHTML = r.actions.map((x) => `<li>• ${x}</li>`).join('');
    document.getElementById('role-visibility').innerHTML = r.visibility.map((x) => `<li>• ${x}</li>`).join('');
  }

  document.querySelectorAll('[data-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-role]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderRole(btn.getAttribute('data-role'));
    });
  });

  document.querySelectorAll('.tenant-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.tenant-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      document.getElementById('tree-tenant-label').textContent =
        `SCHOOL TENANT · ${pill.getAttribute('data-tenant')}`;
    });
  });
  renderRole('platform');

  // ---------------------------------------------------------------------------
  // 5. Scene 05 — Parent Interactive Smartphone Mockup (DEMO)
  // ---------------------------------------------------------------------------
  const parentMods = [
    { id: 'overview', icon: '🧒', title: 'Child Profile', sub: 'Daily summary', html: `<div class="phone-mini-grid"><div class="phone-kpi"><small>Attendance</small><strong>Present</strong></div><div class="phone-kpi"><small>Term Score</small><strong>89%</strong></div><div class="phone-kpi"><small>Homework</small><strong>2 Due</strong></div><div class="phone-kpi"><small>Bus Route 4</small><strong>On Time</strong></div></div><p style="font-size:0.8rem;color:var(--charcoal-muted);margin-top:6px;">All school updates for Aarav Mehta in one calm feed — zero forwarded chat clutter.</p>` },
    { id: 'attendance', icon: '✅', title: "Today's Attendance", sub: 'Marked 8:15 AM', html: `<strong style="color:var(--forest)">Present Today · 94.6% Monthly</strong><div class="phone-mini-grid" style="margin-top:8px;"><div class="phone-kpi"><small>Present Days</small><strong>17 / 18</strong></div><div class="phone-kpi"><small>Late Marks</small><strong>0</strong></div></div><p style="font-size:0.78rem;color:var(--charcoal-muted);">Checked in by Ms. Kavita Nair (Class Teacher).</p>` },
    { id: 'homework', icon: '📘', title: 'Homework', sub: '2 active items', html: `<strong style="color:var(--forest)">Active Assignments</strong><div class="phone-kpi" style="margin-top:8px;"><small>Mathematics · Due Tomorrow</small><strong style="font-size:0.86rem;">Fractions Worksheet (PDF)</strong></div><div class="phone-kpi"><small>Science · Due Friday</small><strong style="font-size:0.86rem;">Solar System Diagram</strong></div>` },
    { id: 'results', icon: '📊', title: 'Exam Results', sub: 'Term 1 published', html: `<strong style="color:var(--forest)">Term 1 Summary · Grade A</strong><div class="phone-mini-grid" style="margin-top:8px;"><div class="phone-kpi"><small>Mathematics</small><strong>92 / 100</strong></div><div class="phone-kpi"><small>Science</small><strong>88 / 100</strong></div><div class="phone-kpi"><small>English</small><strong>86 / 100</strong></div><div class="phone-kpi"><small>Social Studies</small><strong>90 / 100</strong></div></div>` },
    { id: 'notices', icon: '📣', title: 'School Notices', sub: '2 unread circulars', html: `<strong style="color:var(--forest)">Official Circulars</strong><div class="phone-kpi" style="margin-top:8px;"><small>Published by Principal</small><strong style="font-size:0.84rem;">PTM Scheduled — Saturday 10:00 AM</strong></div><div class="phone-kpi"><small>Administration</small><strong style="font-size:0.84rem;">Annual Sports Day Registration Open</strong></div>` },
    { id: 'fees', icon: '₹', title: 'Fee Status', sub: 'Q3 paid receipt', html: `<strong style="color:var(--forest)">Fee Account · Clear</strong><div class="phone-mini-grid" style="margin-top:8px;"><div class="phone-kpi"><small>Q3 Tuition</small><strong style="color:var(--emerald)">Paid</strong></div><div class="phone-kpi"><small>Next Due</small><strong>15 Apr</strong></div></div><p style="font-size:0.78rem;color:var(--charcoal-muted);">Digital receipt #DEMO-4821 available for download.</p>` },
    { id: 'events', icon: '📅', title: 'Upcoming Events', sub: 'Next 14 days', html: `<strong style="color:var(--forest)">School Calendar</strong><div class="phone-kpi" style="margin-top:8px;"><small>12 Jan</small><strong style="font-size:0.84rem;">Science Exhibition</strong></div><div class="phone-kpi"><small>20 Jan</small><strong style="font-size:0.84rem;">Inter-House Sports Trials</strong></div>` },
    { id: 'chat', icon: '💬', title: 'Teacher Messages', sub: 'Direct 1:1 thread', html: `<strong style="color:var(--forest)">Ms. Kavita Nair (Class 6-B)</strong><div class="phone-kpi" style="margin-top:8px;"><small>Yesterday · 3:10 PM</small><strong style="font-size:0.82rem;">"Aarav presented his lab model confidently today!"</strong></div>` },
    { id: 'complaints', icon: '🛠️', title: 'Complaint Tracking', sub: '1 resolved ticket', html: `<strong style="color:var(--forest)">Ticket #DEMO-109</strong><div class="phone-kpi" style="margin-top:8px;"><small>Status: Resolved</small><strong style="font-size:0.82rem;">Evening pickup stop timing adjusted.</strong></div>` },
    { id: 'transport', icon: '🚌', title: 'Transport Updates', sub: 'Route 4 active', html: `<strong style="color:var(--forest)">Route 4 · Oakridge Stop</strong><div class="phone-mini-grid" style="margin-top:8px;"><div class="phone-kpi"><small>Morning Pickup</small><strong>7:32 AM</strong></div><div class="phone-kpi"><small>Status</small><strong style="color:var(--emerald)">On Time</strong></div></div>` },
  ];

  const parentGrid = document.getElementById('parent-module-grid');
  const phoneDetail = document.getElementById('phone-detail-view');

  function showParentMod(m) {
    phoneDetail.innerHTML = `<div style="font-family:var(--font-mono);font-size:0.62rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--terracotta-deep);">${m.icon} ${m.title} · DEMO</div>${m.html}`;
  }

  parentMods.forEach((m, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'parent-mod-btn' + (i === 0 ? ' active' : '');
    b.innerHTML = `<span style="font-size:1.25rem;">${m.icon}</span><div><strong>${m.title}</strong><span>${m.sub}</span></div>`;
    b.addEventListener('click', () => {
      document.querySelectorAll('.parent-mod-btn').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      showParentMod(m);
    });
    parentGrid.appendChild(b);
  });
  showParentMod(parentMods[0]);

  // ---------------------------------------------------------------------------
  // 6. Scene 06 — Interactive 7-Step Teacher Workflow
  // ---------------------------------------------------------------------------
  const teacherSteps = [
    { t: 'Teacher Login', d: 'Secure role-based sign-in opens only assigned classes, subjects, and timetables.', k: 'School: Greenfield Public', m: '3 Classes Assigned Today' },
    { t: 'Select Class', d: 'Tap Grade 6-B to load the live student roster, pending notices, and daily schedule.', k: 'Active Class: Grade 6-B', m: '32 Students · Room 204' },
    { t: 'Mark Attendance', d: 'Mark present or absent in seconds. Exceptions automatically trigger parent notifications.', k: 'Attendance Saved · 8:15 AM', m: '31 Present · 1 Absent' },
    { t: 'Upload Homework', d: 'Attach worksheets, PDFs, or reference links once — mapped cleanly to the right students.', k: 'Math Ch. 4 Worksheet', m: 'Due: Tomorrow · 32 Mapped' },
    { t: 'Add Marks', d: 'Enter quiz or term scores in a calm spreadsheet-like view with instant validation.', k: 'Unit Test 2 · Mathematics', m: 'Class Avg: 84.2% (DEMO)' },
    { t: 'Send Announcement', d: 'Broadcast exam reminders or field-trip notes without managing WhatsApp group admins.', k: 'Circular Ready to Send', m: 'Approved Format · Targeted' },
    { t: 'Parents Receive Updates', d: 'Every linked parent receives structured, timely alerts with read/acknowledgement tracking.', k: 'Delivery Complete', m: '29 / 32 Parents Read' },
  ];

  let twIndex = 0;
  let twTimer = null;
  const wfTrack = document.getElementById('workflow-track');

  teacherSteps.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wf-step' + (i === 0 ? ' active' : '');
    btn.innerHTML = `<span class="wf-num">0${i + 1}</span><strong>${s.t}</strong>`;
    btn.addEventListener('click', () => {
      stopTeacherPlay();
      setTeacherStep(i);
    });
    wfTrack.appendChild(btn);
  });

  function setTeacherStep(idx) {
    twIndex = Math.max(0, Math.min(teacherSteps.length - 1, idx));
    const s = teacherSteps[twIndex];
    document.querySelectorAll('.wf-step').forEach((el, i) => {
      el.classList.toggle('active', i === twIndex);
      el.classList.toggle('done', i < twIndex);
    });
    document.getElementById('tw-step-tag').textContent = `Step 0${twIndex + 1} of 07`;
    document.getElementById('tw-title').textContent = s.t;
    document.getElementById('tw-desc').textContent = s.d;
    document.getElementById('tw-preview').innerHTML = `
      <div style="font-family:var(--font-mono);font-size:0.65rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--gold-soft);margin-bottom:10px;">Live Teacher App Preview · DEMO</div>
      <div style="font-family:var(--font-display);font-size:1.75rem;margin-bottom:6px;">${s.k}</div>
      <div style="font-size:0.9rem;opacity:0.84;margin-bottom:16px;">${s.m}</div>
      <div class="preview-bar"><span style="width:${((twIndex + 1) / teacherSteps.length) * 100}%"></span></div>
      <div style="font-family:var(--font-mono);font-size:0.66rem;opacity:0.7;margin-top:8px;">Workflow completion: ${Math.round(((twIndex + 1) / teacherSteps.length) * 100)}%</div>
    `;
  }

  function stopTeacherPlay() {
    if (twTimer) {
      clearInterval(twTimer);
      twTimer = null;
      document.getElementById('teacher-play-btn').textContent = '▶ Play Workflow';
    }
  }

  document.getElementById('teacher-play-btn').addEventListener('click', () => {
    if (twTimer) {
      stopTeacherPlay();
      return;
    }
    document.getElementById('teacher-play-btn').textContent = '⏸ Pause';
    setTeacherStep(0);
    twTimer = setInterval(() => {
      if (twIndex >= teacherSteps.length - 1) {
        stopTeacherPlay();
      } else {
        setTeacherStep(twIndex + 1);
      }
    }, 1700);
  });
  document.getElementById('tw-prev-btn').addEventListener('click', () => { stopTeacherPlay(); setTeacherStep(twIndex - 1); });
  document.getElementById('tw-next-btn').addEventListener('click', () => { stopTeacherPlay(); setTeacherStep(twIndex + 1); });
  setTeacherStep(0);

  // ---------------------------------------------------------------------------
  // 7. Scene 07 — School Admin Desktop Dashboard (11 selectable modules)
  // ---------------------------------------------------------------------------
  const adminModules = [
    { id: 'students', label: 'Student Management', kpis: [['Total Students', '1,240'], ['Active Divisions', '36'], ['Linked Parents', '2,180'], ['New Admissions', '48']], cols: ['Student', 'Class', 'Parent Link', 'Status'], rows: [['Aarav Mehta', '6-B', 'Verified', 'Active'], ['Diya Sharma', '8-A', 'Verified', 'Active'], ['Kabir Patel', '4-C', 'Pending', 'Review']] },
    { id: 'teachers', label: 'Teacher Management', kpis: [['Total Faculty', '68'], ['Class Teachers', '36'], ['On Leave Today', '2'], ['Avg Attendance', '97%']], cols: ['Faculty', 'Department', 'Role', 'Status'], rows: [['Ms. Kavita Nair', 'Mathematics', 'Class Teacher', 'Active'], ['Mr. Rohan Desai', 'Science', 'Subject Teacher', 'Active'], ['Ms. Meera Joshi', 'Languages', 'Subject Teacher', 'Leave']] },
    { id: 'classes', label: 'Classes & Divisions', kpis: [['Grades', '12'], ['Divisions', '36'], ['Subjects', '18'], ['Avg Class Size', '34']], cols: ['Grade', 'Divisions', 'Class Lead', 'Status'], rows: [['Grade 6', 'A · B · C', '3 Assigned', 'Configured'], ['Grade 8', 'A · B · C', '3 Assigned', 'Configured'], ['Grade 10', 'A · B · C', '3 Assigned', 'Configured']] },
    { id: 'attendance', label: 'Attendance Overview', kpis: [['Present Today', '95.2%'], ['Absent Alerts', '59'], ['Pending Classes', '1'], ['Monthly Avg', '94.8%']], cols: ['Division', 'Present', 'Absent', 'Status'], rows: [['Grade 6-B', '31 / 32', '1 Alert Sent', 'Done'], ['Grade 7-A', '33 / 35', '2 Alerts Sent', 'Done'], ['Grade 9-C', 'Pending', '—', 'Awaiting']] },
    { id: 'exams', label: 'Exam Management', kpis: [['Active Term', 'Term 2'], ['Published Results', '64%'], ['Scheduled Papers', '24'], ['Pass Rate (DEMO)', '98%']], cols: ['Exam', 'Grades', 'Marks Status', 'Status'], rows: [['Mid-Term Math', '6–8', 'Complete', 'Published'], ['Science Unit 2', '9–10', 'In Review', 'Draft'], ['English Oral', '1–5', 'Pending', 'Scheduled']] },
    { id: 'fees', label: 'Fee Management', kpis: [['Collected (Q3)', '₹42.8L'], ['Pending Dues', '₹4.1L'], ['Receipts Issued', '1,118'], ['Reminders Sent', '122']], cols: ['Grade', 'Collected', 'Pending', 'Status'], rows: [['Primary (1–5)', '94%', '6%', 'On Track'], ['Middle (6–8)', '91%', '9%', 'Reminder'], ['Senior (9–12)', '89%', '11%', 'Reminder']] },
    { id: 'circulars', label: 'Circulars', kpis: [['This Month', '14'], ['Avg Read Rate', '88%'], ['Targeted Groups', '9'], ['Drafts', '2']], cols: ['Title', 'Audience', 'Read Rate', 'Status'], rows: [['PTM Saturday Schedule', 'All Parents', '92%', 'Published'], ['Science Fair Brief', 'Grades 6–9', '84%', 'Published'], ['Winter Uniform Note', 'All Roles', '—', 'Draft']] },
    { id: 'events', label: 'Events', kpis: [['Upcoming', '6'], ['Registrations', '412'], ['This Term', '19'], ['Venues Booked', '4']], cols: ['Event', 'Date', 'Audience', 'Status'], rows: [['Science Exhibition', '12 Jan', 'Grades 5–10', 'Confirmed'], ['Sports Trials', '20 Jan', 'All Houses', 'Open'], ['Annual Day Rehearsal', '04 Feb', 'Participants', 'Planned']] },
    { id: 'complaints', label: 'Complaints', kpis: [['Open Tickets', '5'], ['Resolved (Mo)', '34'], ['Avg Resolution', '1.4 Days'], ['Escalated', '1']], cols: ['Ticket', 'Category', 'Assigned To', 'Status'], rows: [['#DEMO-109', 'Transport', 'Transport Mgr', 'Resolved'], ['#DEMO-112', 'Timetable', 'Admin Staff', 'Open'], ['#DEMO-114', 'Fees', 'Accounts Staff', 'Review']] },
    { id: 'reports', label: 'Reports', kpis: [['Scheduled Exports', '8'], ['Attendance PDFs', 'Ready'], ['Fee Ledgers', 'Ready'], ['Audit Trails', 'Logged']], cols: ['Report', 'Period', 'Format', 'Status'], rows: [['Monthly Attendance', 'Dec 2026', 'PDF / CSV', 'Ready'], ['Fee Reconciliation', 'Q3', 'XLSX', 'Ready'], ['Parent Engagement', 'Term 1', 'PDF', 'Ready']] },
    { id: 'permissions', label: 'User Permissions', kpis: [['Active Roles', '8'], ['RBAC Policies', '24'], ['Audit Events', '142'], ['Tenant Scope', 'Isolated']], cols: ['Role', 'Modules', 'Data Scope', 'Status'], rows: [['Accounts Staff', 'Fees Only', 'Tenant', 'Enforced'], ['Transport Mgr', 'Transport', 'Assigned Routes', 'Enforced'], ['Parent', 'Child View', 'Linked Child', 'Enforced']] },
  ];

  const adminSidebar = document.getElementById('admin-sidebar');
  const adminMain = document.getElementById('admin-main');

  function renderAdminMod(mod) {
    adminMain.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <div style="font-family:var(--font-mono);font-size:0.64rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--terracotta-deep);">Greenfield Public School · Admin View</div>
          <h3 style="font-family:var(--font-display);font-size:1.9rem;color:var(--forest);">${mod.label}</h3>
        </div>
        <span class="demo-badge">DEMO METRICS</span>
      </div>
      <div class="admin-top-kpis">
        ${mod.kpis.map(([k, v]) => `<div class="kpi-tile"><small>${k}</small><strong>${v}</strong></div>`).join('')}
      </div>
      <table class="admin-table">
        <thead><tr>${mod.cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
        <tbody>
          ${mod.rows.map((r) => `<tr>${r.map((cell, ci) => (ci === r.length - 1 ? `<td><span class="status-chip ${/Pending|Open|Review|Leave|Draft/.test(cell) ? 'warn' : ''}">${cell}</span></td>` : `<td>${cell}</td>`)).join('')}</tr>`).join('')}
        </tbody>
      </table>
    `;
  }

  adminModules.forEach((mod, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'admin-nav-btn' + (i === 0 ? ' active' : '');
    b.textContent = mod.label;
    b.addEventListener('click', () => {
      document.querySelectorAll('.admin-nav-btn').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      renderAdminMod(mod);
    });
    adminSidebar.appendChild(b);
  });
  renderAdminMod(adminModules[0]);

  // ---------------------------------------------------------------------------
  // 8. Scene 08 — Dynamic Multi-School Configurator
  // ---------------------------------------------------------------------------
  const allToggleMods = ['Transport', 'Sports', 'Fees', 'Homework', 'Results', 'AI Assistant', 'Events', 'Attendance', 'Gallery', 'Communication'];
  const schoolsConfig = [
    { name: 'School A — Greenfield Public School', tag: 'CBSE · K–12 · 1,240 Students', swatch: '#102B27', lang: 'English / Hindi', enabled: { Transport: true, Sports: true, Fees: true, Homework: true, Results: false, 'AI Assistant': false, Events: false, Attendance: true, Gallery: false, Communication: true } },
    { name: 'School B — Sunrise International School', tag: 'IB / Cambridge · 860 Students', swatch: '#C87855', lang: 'English / French', enabled: { Transport: false, Sports: false, Fees: false, Homework: true, Results: true, 'AI Assistant': true, Events: true, Attendance: true, Gallery: false, Communication: true } },
    { name: 'School C — Little Scholars Academy', tag: 'Preschool & Primary · 420 Students', swatch: '#668B78', lang: 'English / Gujarati', enabled: { Transport: false, Sports: false, Fees: true, Homework: false, Results: false, 'AI Assistant': false, Events: false, Attendance: true, Gallery: true, Communication: true } },
  ];

  let activeSchoolIdx = 0;
  const schoolTabs = document.getElementById('school-tabs');
  const configPanel = document.getElementById('config-panel');

  function renderSchoolTabs() {
    schoolTabs.innerHTML = '';
    schoolsConfig.forEach((sc, i) => {
      const count = Object.values(sc.enabled).filter(Boolean).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'school-tab' + (i === activeSchoolIdx ? ' active' : '');
      btn.innerHTML = `<div><div style="font-weight:600;font-size:0.94rem;"><span class="school-swatch" style="background:${sc.swatch}"></span>${sc.name}</div><div style="font-size:0.74rem;opacity:0.72;margin-left:24px;">${sc.tag}</div></div><span style="font-family:var(--font-mono);font-size:0.72rem;color:${i === activeSchoolIdx ? 'var(--gold-soft)' : 'var(--terracotta-deep)'}">${count} ON</span>`;
      btn.addEventListener('click', () => {
        activeSchoolIdx = i;
        renderSchoolTabs();
        renderConfigPanel();
      });
      schoolTabs.appendChild(btn);
    });
  }

  function renderConfigPanel() {
    const sc = schoolsConfig[activeSchoolIdx];
    const activeMods = allToggleMods.filter((m) => sc.enabled[m]);
    configPanel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--dark-hairline);">
        <div>
          <div style="font-family:var(--font-mono);font-size:0.64rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--terracotta-deep);">Live Tenant Configuration · ${sc.lang}</div>
          <h3 style="font-family:var(--font-display);font-size:1.75rem;color:var(--forest);">${sc.name}</h3>
        </div>
        <span class="status-chip">${activeMods.length} / ${allToggleMods.length} Enabled</span>
      </div>
      <div class="config-toggles" id="config-toggle-grid"></div>
      <div style="padding:14px 16px;border-radius:12px;background:rgba(16,43,39,0.05);font-size:0.8rem;color:var(--charcoal-muted);">
        <strong style="color:var(--forest);">Active Tenant App Navigation:</strong> ${activeMods.join(' · ')}
      </div>
    `;
    const grid = document.getElementById('config-toggle-grid');
    allToggleMods.forEach((mod) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'toggle-row' + (sc.enabled[mod] ? ' on' : '');
      row.innerHTML = `<span>${mod}</span><span class="switch-ui"></span>`;
      row.addEventListener('click', () => {
        sc.enabled[mod] = !sc.enabled[mod];
        renderSchoolTabs();
        renderConfigPanel();
      });
      grid.appendChild(row);
    });
  }
  renderSchoolTabs();
  renderConfigPanel();

  // ---------------------------------------------------------------------------
  // 9. Scene 09 — Complete Information Flow (Homework & Attendance)
  // ---------------------------------------------------------------------------
  const flowSets = {
    homework: [
      { t: 'Teacher Uploads Homework', p: 'PDF or note attached once in class workspace.' },
      { t: 'Platform Processes Update', p: 'Stored securely under the school tenant.' },
      { t: 'Class & Student Mapping', p: 'Targeted only to Grade 6-B linked families.' },
      { t: 'Parents Receive Alert', p: 'Instant structured mobile notification.' },
      { t: 'Parent Opens Homework', p: 'Clear subject, due date & attachments.' },
      { t: 'View / Download / Acknowledge', p: 'Teacher sees read & completion confirmation.' },
    ],
    attendance: [
      { t: 'Teacher Marks Absent', p: 'Single tap during morning classroom roll call.' },
      { t: 'Attendance Updated', p: 'Student timeline & register synced immediately.' },
      { t: 'Parent Receives Alert', p: 'Verified guardian notified in real time.' },
      { t: 'Admin Views Analytics', p: 'School-wide trends & absence alerts visible.' },
    ],
  };

  let curFlow = 'homework';
  let flowIdx = 0;
  let flowTimer = null;

  function renderFlow() {
    const steps = flowSets[curFlow];
    const row = document.getElementById('flow-nodes-row');
    row.innerHTML = '';
    steps.forEach((s, i) => {
      const node = document.createElement('button');
      node.type = 'button';
      node.className = 'flow-node' + (i === flowIdx ? ' active' : '');
      node.innerHTML = `<span class="flow-node-num">0${i + 1}</span><strong>${s.t}</strong><p>${s.p}</p>`;
      node.addEventListener('click', () => {
        stopFlowTimer();
        flowIdx = i;
        renderFlow();
      });
      row.appendChild(node);
      if (i < steps.length - 1) {
        const arr = document.createElement('span');
        arr.className = 'flow-arrow-connector';
        arr.textContent = '→';
        row.appendChild(arr);
      }
    });
    document.getElementById('flow-caption-text').textContent =
      `Step 0${flowIdx + 1}: ${steps[flowIdx].t} — ${steps[flowIdx].p}`;
  }

  function stopFlowTimer() {
    if (flowTimer) {
      clearInterval(flowTimer);
      flowTimer = null;
      document.getElementById('flow-play-btn').textContent = '▶ Animate Pulse';
    }
  }

  document.querySelectorAll('.flow-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopFlowTimer();
      curFlow = btn.getAttribute('data-flow');
      flowIdx = 0;
      document.querySelectorAll('.flow-mode-btn').forEach((b) => {
        b.style.borderColor = '';
        b.style.background = '';
      });
      btn.style.borderColor = 'var(--gold)';
      btn.style.background = 'rgba(200,169,106,0.16)';
      renderFlow();
    });
  });

  document.getElementById('flow-play-btn').addEventListener('click', () => {
    if (flowTimer) {
      stopFlowTimer();
      return;
    }
    document.getElementById('flow-play-btn').textContent = '⏸ Stop';
    flowIdx = 0;
    renderFlow();
    flowTimer = setInterval(() => {
      const steps = flowSets[curFlow];
      if (flowIdx >= steps.length - 1) {
        stopFlowTimer();
      } else {
        flowIdx++;
        renderFlow();
      }
    }, 1200);
  });
  renderFlow();

  // ---------------------------------------------------------------------------
  // 10. Scene 10 — AI-Powered School Intelligence
  // ---------------------------------------------------------------------------
  const aiFeatures = [
    { badge: 'Future AI Roadmap', title: 'AI Notice Generator', desc: 'Draft clear, polite circulars and event invitations from brief bullet points with principal review.' },
    { badge: 'Future AI Roadmap', title: 'AI Parent Assistant', desc: 'Answer routine parent questions about timings, exam dates, and policies using verified school documents.' },
    { badge: 'Future AI Roadmap', title: 'Multilingual Translation', desc: 'Automatically translate school notices into parents’ preferred regional languages.' },
    { badge: 'Future AI Roadmap', title: 'Performance Insights', desc: 'Surface early subject-level dips and strengths across terms to support timely teacher guidance.' },
    { badge: 'Core + AI Enhancement', title: 'Smart Attendance Alerts', desc: 'Highlight unusual absence patterns for class teachers before issues escalate.' },
    { badge: 'Future AI Roadmap', title: 'Homework Assistant', desc: 'Help teachers summarize key takeaways and give students structured revision prompts.' },
    { badge: 'Future AI Roadmap', title: 'Administrative Reporting', desc: 'Generate executive monthly briefings across attendance, fees, events, and open tickets.' },
  ];
  document.getElementById('ai-grid').innerHTML = aiFeatures
    .map(
      (f) => `
      <div class="ai-card">
        <span class="${f.badge.includes('Core') ? 'badge-mvp' : 'badge-future'}">${f.badge}</span>
        <h4>${f.title}</h4>
        <p>${f.desc}</p>
      </div>`
    )
    .join('');

  // ---------------------------------------------------------------------------
  // 11. Scene 11 — Interactive Revenue Scenario Calculator (INR)
  // ---------------------------------------------------------------------------
  const rSchools = document.getElementById('range-schools');
  const rStudents = document.getElementById('range-students');
  const rPrice = document.getElementById('range-price');

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function updateCalculator() {
    const schools = Number(rSchools.value);
    const studentsPer = Number(rStudents.value);
    const price = Number(rPrice.value);
    const totalStudents = schools * studentsPer;
    const mrr = totalStudents * price;
    const arr = mrr * 12;

    document.getElementById('val-schools').textContent = schools;
    document.getElementById('val-students').textContent = studentsPer.toLocaleString('en-IN');
    document.getElementById('val-price').textContent = `₹${price}`;
    document.getElementById('out-total-students').textContent = totalStudents.toLocaleString('en-IN');
    document.getElementById('out-mrr').textContent = formatINR(mrr);
    document.getElementById('out-arr').textContent = formatINR(arr);

    const barsEl = document.getElementById('rev-bars');
    const scenarios = [0.25, 0.5, 0.75, 1.0];
    barsEl.innerHTML = scenarios
      .map((s, idx) => {
        const h = Math.max(14, Math.round(s * 64));
        const col = idx === 3 ? 'var(--gold)' : idx === 2 ? 'var(--emerald)' : 'rgba(200,169,106,0.4)';
        return `<div title="Scale ${Math.round(s * 100)}%" style="width:16px;height:${h}px;border-radius:4px 4px 0 0;background:${col};transition:height 0.25s ease;"></div>`;
      })
      .join('');
  }
  [rSchools, rStudents, rPrice].forEach((el) => el.addEventListener('input', updateCalculator));
  updateCalculator();
})();

/* ============================================================================
   STRATEGIC PITCH INTERACTIVITY — 5 DIFFERENTIATORS & COMPETITIVE MATRIX
   ============================================================================ */
(function () {
  'use strict';

  // ---- 1. Competitive Differentiation Matrix (11 capabilities) ----
  const matrixRows = [
    ['Basic School Management', 'Standard capability', 'Standard capability', 'Standard capability', 'm-std', 'm-std', 'm-std'],
    ['Parent and Teacher Apps', 'Available in some platforms', 'Standard capability', 'Standard capability', 'm-some', 'm-std', 'm-std'],
    ['Attendance and Homework', 'Standard capability', 'Standard capability', 'Standard capability', 'm-std', 'm-std', 'm-std'],
    ['Fees and Results', 'Standard capability', 'Standard capability', 'Standard capability', 'm-std', 'm-std', 'm-std'],
    ['Dynamic School Builder', 'Available in some platforms', 'Available in some platforms', 'Differentiation target', 'm-some', 'm-some', 'm-target'],
    ['No-Code Workflow Builder', 'Available in some platforms', 'Available in some platforms', 'Differentiation target', 'm-some', 'm-some', 'm-target'],
    ['Unified Family Account', 'Available in some platforms', 'Available in some platforms', 'Proposed SmartSchool capability', 'm-some', 'm-some', 'm-prop'],
    ['AI School Assistant', 'Available in some platforms', 'Available in some platforms', 'Differentiation target', 'm-some', 'm-some', 'm-target'],
    ['Dynamic Form Builder', 'Available in some platforms', 'Available in some platforms', 'Proposed SmartSchool capability', 'm-some', 'm-some', 'm-prop'],
    ['Complaint Escalation Engine', 'Available in some platforms', 'Available in some platforms', 'Proposed SmartSchool capability', 'm-some', 'm-some', 'm-prop'],
    ['Self-Service SaaS Onboarding', 'Available in some platforms', 'Available in some platforms', 'Differentiation target', 'm-some', 'm-some', 'm-target'],
  ];

  const matrixBody = document.getElementById('matrix-tbody');
  if (matrixBody) {
    matrixBody.innerHTML = matrixRows
      .map(
        ([cap, trad, mod, ss, c1, c2, c3]) => `
        <tr>
          <td><strong>${cap}</strong></td>
          <td><span class="m-badge ${c1}">${trad}</span></td>
          <td><span class="m-badge ${c2}">${mod}</span></td>
          <td class="col-ss"><span class="m-badge ${c3}">${ss}</span></td>
        </tr>`
      )
      .join('');
  }

  // ---- 2. Five Major Differentiators Interactive Stage ----
  const diffStage = document.getElementById('diff-stage');
  if (!diffStage) return;

  const builderSchools = [
    { name: 'Greenfield Public School', board: 'CBSE · K–12', color: '#102B27', menu: ['Home', 'Homework', 'Transport', 'Sports', 'Fees'] },
    { name: 'Sunrise International', board: 'IB / Cambridge', color: '#C87855', menu: ['Dashboard', 'Academics', 'Results', 'Events', 'AI Helper'] },
    { name: 'Little Scholars Academy', board: 'Preschool & Primary', color: '#668B78', menu: ['Daily Feed', 'Attendance', 'Gallery', 'Fees', 'Notices'] },
  ];
  let bSchoolIdx = 0;
  let bColor = '#102B27';
  const bSwatches = ['#102B27', '#668B78', '#C87855', '#202723', '#9E7D3F'];

  const wfFlows = {
    absent: [
      { t: 'Student Marked Absent', d: 'Teacher flags absence during morning roll call in 1 tap.' },
      { t: 'Attendance Updated', d: 'Student register and monthly percentage recalculate immediately.' },
      { t: 'Parent Notification', d: 'Verified parent receives structured alert with time stamp.' },
      { t: 'Class Teacher Alert', d: 'Consecutive absences surface gently for teacher follow-up.' },
      { t: 'Admin Dashboard Updated', d: 'Live division & school-wide attendance summary refreshes.' },
    ],
    homework: [
      { t: 'Homework Uploaded', d: 'Subject teacher attaches worksheet PDF or brief instructions.' },
      { t: 'Class & Division Mapping', d: 'Platform routes content solely to mapped students & families.' },
      { t: 'Parent Notification', d: 'Linked parents get a clean, categorized homework alert.' },
      { t: 'Homework Viewed', d: 'Read status logged so teachers know who received the task.' },
      { t: 'Completion Tracking', d: 'Parents acknowledge completion; pending lists stay transparent.' },
    ],
  };
  let wfKey = 'absent';
  let wfNodeIdx = 0;

  const familyChildren = [
    { id: 0, label: 'Child 1 · Grade 3A', school: 'Greenfield Public School', att: '96.2%', hw: '1 Due', res: '91%', fee: 'Paid (Q3)', note: 'Show & Tell Activity on Friday.' },
    { id: 1, label: 'Child 2 · Grade 7B', school: 'Greenfield Public School', att: '93.8%', hw: '2 Due', res: '87%', fee: 'Paid (Q3)', note: 'Science Lab Record due Thursday.' },
    { id: 2, label: 'Child 3 · Grade 1A', school: 'Another School (Sunrise Intl)', att: '98.0%', hw: 'Reading', res: 'Grade A', fee: 'Due 15 Apr', note: 'Storybook Day celebration next Monday.' },
  ];
  let famIdx = 0;

  const aiSamples = {
    gu: {
      label: 'ગુજરાતી (Gujarati)',
      q: 'આજે મારા બાળકને homework શું આપ્યું છે?',
      a: 'DEMO (Greenfield Public School · Grade 6-B): આજે Aarav ને 2 homework આપવામાં આવ્યા છે — (1) ગણિત: Fractions Worksheet PDF (કાલે જમા કરાવવું), અને (2) વિજ્ઞાન: Solar System આકૃતિ (શુક્રવારે).',
    },
    hi: {
      label: 'हिंदी (Hindi)',
      q: 'आज मेरे बच्चे को क्या होमवर्क दिया गया है?',
      a: 'DEMO (Greenfield Public School · Grade 6-B): आज Aarav के लिए 2 होमवर्क हैं — (1) गणित: Fractions Worksheet PDF (कल जमा), और (2) विज्ञान: Solar System चित्र (शुक्रवार)।',
    },
    en: {
      label: 'English',
      q: 'What homework is assigned to my child today?',
      a: 'DEMO (Greenfield Public School · Grade 6-B): Aarav has 2 authorized assignments today — (1) Math: Fractions Worksheet PDF (due tomorrow), and (2) Science: Solar System diagram (due Friday).',
    },
  };
  let aiLang = 'gu';

  const formTemplates = {
    Leave: ['Student Name (Auto)', 'Class & Division', 'Leave Date Range', 'Reason Category', 'Supporting Note / PDF'],
    Complaint: ['Category (Transport / Academics / Fees)', 'Priority Level', 'Description', 'Photo Attachment (Optional)', 'Preferred Contact Slot'],
    Transport: ['Route Preference', 'Pickup Stop Name', 'Effective Date', 'Emergency Contact'],
    Event: ['Event Name', 'Student Participation', 'Parent Consent Checkbox', 'Volunteer Option'],
    Permission: ['Trip / Activity Title', 'Guardian Signature', 'Medical / Allergy Note', 'Approval Toggle'],
    Feedback: ['Topic', 'Rating (1–5)', 'Suggestions', 'Optional Follow-up'],
  };
  let formKey = 'Complaint';
  const complaintSteps = [
    'Parent Submits Complaint',
    'Department Assignment',
    'Staff Response',
    'Status Tracking',
    'Resolution',
    'Parent Feedback',
  ];
  let compStepIdx = 0;

  function renderDiff(tab) {
    document.querySelectorAll('.diff-tab').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-diff') === tab);
    });

    if (tab === 'builder') {
      const sc = builderSchools[bSchoolIdx];
      diffStage.innerHTML = `
        <div class="diff-split">
          <div>
            <div style="font-family:var(--font-mono);font-size:0.66rem;color:var(--gold-soft);letter-spacing:0.14em;text-transform:uppercase;">01 · School Builder</div>
            <h3 style="font-family:var(--font-display);font-size:2.1rem;font-weight:500;margin:6px 0 8px;">Every School Builds Its Own Digital Experience.</h3>
            <p style="font-size:0.9rem;opacity:0.84;margin-bottom:14px;">Switch school presets and customize app branding colors live. All three fictional schools run on one shared core platform.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
              ${builderSchools.map((s, i) => `<button type="button" class="lang-btn ${i === bSchoolIdx ? 'active' : ''}" data-bschool="${i}">${s.name.split(' ')[0]}</button>`).join('')}
            </div>
            <div style="font-family:var(--font-mono);font-size:0.64rem;opacity:0.75;text-transform:uppercase;">App Brand Accent</div>
            <div class="swatch-row">
              ${bSwatches.map((c) => `<button type="button" class="color-swatch-btn ${c === bColor ? 'active' : ''}" data-bcolor="${c}" style="background:${c}" aria-label="Brand color ${c}"></button>`).join('')}
            </div>
            <div class="custom-axes" style="margin-top:16px;">
              <span class="axis-chip" style="color:var(--ivory);border-color:var(--ivory-hairline);background:rgba(244,240,231,0.08);">Logo & Branding</span>
              <span class="axis-chip" style="color:var(--ivory);border-color:var(--ivory-hairline);background:rgba(244,240,231,0.08);">Dashboard</span>
              <span class="axis-chip" style="color:var(--ivory);border-color:var(--ivory-hairline);background:rgba(244,240,231,0.08);">Nav Menu</span>
              <span class="axis-chip" style="color:var(--ivory);border-color:var(--ivory-hairline);background:rgba(244,240,231,0.08);">Permissions</span>
              <span class="axis-chip" style="color:var(--ivory);border-color:var(--ivory-hairline);background:rgba(244,240,231,0.08);">Notifications</span>
            </div>
          </div>
          <div class="builder-preview-shell">
            <div class="builder-brand-bar" style="background:${bColor}">
              <div><strong style="display:block;font-size:0.98rem;">${sc.name}</strong><small style="opacity:0.8;font-size:0.7rem;">${sc.board} · DEMO Preview</small></div>
              <span style="font-family:var(--font-mono);font-size:0.62rem;padding:4px 8px;border-radius:99px;background:rgba(255,255,255,0.2);">LIVE THEME</span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.64rem;text-transform:uppercase;color:var(--charcoal-muted);margin-bottom:8px;">Configured Navigation Menu</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">
              ${sc.menu.map((m) => `<span style="padding:7px 12px;border-radius:8px;background:#FFFFFF;border:1px solid var(--dark-hairline);font-size:0.8rem;font-weight:600;color:${bColor};">${m}</span>`).join('')}
            </div>
            <div style="padding:12px 14px;border-radius:10px;background:rgba(16,43,39,0.06);font-size:0.78rem;color:var(--charcoal-muted);">
              Same underlying codebase · Independent logo, colors, dashboard widgets, academic structure, and notification preferences.
            </div>
          </div>
        </div>`;

      diffStage.querySelectorAll('[data-bschool]').forEach((btn) =>
        btn.addEventListener('click', () => {
          bSchoolIdx = Number(btn.getAttribute('data-bschool'));
          bColor = builderSchools[bSchoolIdx].color;
          renderDiff('builder');
        })
      );
      diffStage.querySelectorAll('[data-bcolor]').forEach((btn) =>
        btn.addEventListener('click', () => {
          bColor = btn.getAttribute('data-bcolor');
          renderDiff('builder');
        })
      );
    } else if (tab === 'workflow') {
      const nodes = wfFlows[wfKey];
      diffStage.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
            <div>
              <div style="font-family:var(--font-mono);font-size:0.66rem;color:var(--gold-soft);letter-spacing:0.14em;text-transform:uppercase;">02 · No-Code Workflow Builder</div>
              <h3 style="font-family:var(--font-display);font-size:2.05rem;font-weight:500;">Automate School Operations Without Developers.</h3>
            </div>
            <div class="lang-pill-row">
              <button type="button" class="lang-btn ${wfKey === 'absent' ? 'active' : ''}" data-wf="absent">Absence Automation</button>
              <button type="button" class="lang-btn ${wfKey === 'homework' ? 'active' : ''}" data-wf="homework">Homework Automation</button>
            </div>
          </div>
          <p style="font-size:0.88rem;opacity:0.82;margin-bottom:14px;">Click any workflow node below to inspect its automated trigger or action.</p>
          <div class="wf-builder-nodes">
            ${nodes
              .map(
                (n, i) => `
                <button type="button" class="wf-bnode ${i === wfNodeIdx ? 'active' : ''}" data-wfnode="${i}">
                  <small>NODE 0${i + 1}</small>
                  <strong>${n.t}</strong>
                </button>${i < nodes.length - 1 ? '<span style="color:var(--gold);font-size:1.1rem;">→</span>' : ''}`
              )
              .join('')}
          </div>
          <div style="margin-top:20px;padding:18px 20px;border-radius:14px;background:rgba(200,169,106,0.12);border:1px solid var(--gold-hairline);">
            <div style="font-family:var(--font-mono);font-size:0.64rem;color:var(--gold-soft);text-transform:uppercase;">Selected Node Purpose · 0${wfNodeIdx + 1}</div>
            <strong style="display:block;font-size:1.08rem;margin:4px 0;">${nodes[wfNodeIdx].t}</strong>
            <p style="font-size:0.86rem;opacity:0.88;">${nodes[wfNodeIdx].d}</p>
          </div>
        </div>`;

      diffStage.querySelectorAll('[data-wf]').forEach((b) =>
        b.addEventListener('click', () => {
          wfKey = b.getAttribute('data-wf');
          wfNodeIdx = 0;
          renderDiff('workflow');
        })
      );
      diffStage.querySelectorAll('[data-wfnode]').forEach((b) =>
        b.addEventListener('click', () => {
          wfNodeIdx = Number(b.getAttribute('data-wfnode'));
          renderDiff('workflow');
        })
      );
    } else if (tab === 'family') {
      const ch = familyChildren[famIdx];
      diffStage.innerHTML = `
        <div>
          <div style="font-family:var(--font-mono);font-size:0.66rem;color:var(--gold-soft);letter-spacing:0.14em;text-transform:uppercase;">03 · Unified Family Account</div>
          <h3 style="font-family:var(--font-display);font-size:2.05rem;font-weight:500;margin:6px 0 8px;">One Family. Multiple Children. One Connected Experience.</h3>
          <p style="font-size:0.88rem;opacity:0.82;margin-bottom:16px;">Switch between children across the same or different schools from a single verified parent login.</p>
          <div class="family-children-row">
            ${familyChildren
              .map(
                (c, i) => `
                <button type="button" class="child-switch-btn ${i === famIdx ? 'active' : ''}" data-child="${i}">
                  <strong>${c.label}</strong>
                  <span>${c.school}</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="builder-preview-shell">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <strong style="font-size:1rem;color:var(--forest);">${ch.label} · ${ch.school}</strong>
              <span class="demo-badge">Authorized Link · DEMO</span>
            </div>
            <div class="admin-top-kpis">
              <div class="kpi-tile"><small>Attendance</small><strong style="font-size:1.45rem;">${ch.att}</strong></div>
              <div class="kpi-tile"><small>Homework</small><strong style="font-size:1.45rem;">${ch.hw}</strong></div>
              <div class="kpi-tile"><small>Results</small><strong style="font-size:1.45rem;">${ch.res}</strong></div>
              <div class="kpi-tile"><small>Fees</small><strong style="font-size:1.35rem;">${ch.fee}</strong></div>
            </div>
            <p style="font-size:0.82rem;color:var(--charcoal-muted);margin-top:12px;"><strong>Latest School Update:</strong> ${ch.note}</p>
          </div>
          <p style="font-size:0.76rem;opacity:0.74;margin-top:12px;">
            Privacy note: Cross-school visibility strictly requires authorized parent linking and tenant-level permissions per school policy.
          </p>
        </div>`;

      diffStage.querySelectorAll('[data-child]').forEach((b) =>
        b.addEventListener('click', () => {
          famIdx = Number(b.getAttribute('data-child'));
          renderDiff('family');
        })
      );
    } else if (tab === 'ai') {
      const sample = aiSamples[aiLang];
      diffStage.innerHTML = `
        <div class="diff-split">
          <div>
            <div style="font-family:var(--font-mono);font-size:0.66rem;color:var(--gold-soft);letter-spacing:0.14em;text-transform:uppercase;">04 · AI School Assistant (Proposed)</div>
            <h3 style="font-family:var(--font-display);font-size:2.05rem;font-weight:500;margin:6px 0 8px;">Intelligence That Understands Every School.</h3>
            <p style="font-size:0.88rem;opacity:0.84;margin-bottom:14px;">Multilingual support answering strictly from approved school information while protecting student privacy.</p>
            <div class="lang-pill-row" style="margin-bottom:16px;">
              ${Object.entries(aiSamples)
                .map(([k, v]) => `<button type="button" class="lang-btn ${k === aiLang ? 'active' : ''}" data-ailang="${k}">${v.label}</button>`)
                .join('')}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:7px;">
              <span class="badge-future">AI Notice Generation</span>
              <span class="badge-future">Circular Translation</span>
              <span class="badge-future">Homework Assistance</span>
              <span class="badge-future">Performance Insights</span>
              <span class="badge-future">Admin Reporting</span>
            </div>
          </div>
          <div class="ai-chat-shell">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--dark-hairline);padding-bottom:8px;">
              <strong style="font-size:0.84rem;color:var(--forest);">✦ SmartSchool AI Assistant</strong>
              <span class="demo-badge">Proposed · DEMO</span>
            </div>
            <div class="ai-bubble user">${sample.q}</div>
            <div class="ai-bubble bot">${sample.a}</div>
            <div style="font-size:0.72rem;color:var(--charcoal-muted);border-top:1px solid var(--dark-hairline);padding-top:8px;">
              ✓ Grounded strictly in authorized school records · Student privacy enforced by RBAC
            </div>
          </div>
        </div>`;

      diffStage.querySelectorAll('[data-ailang]').forEach((b) =>
        b.addEventListener('click', () => {
          aiLang = b.getAttribute('data-ailang');
          renderDiff('ai');
        })
      );
    } else if (tab === 'forms') {
      const fields = formTemplates[formKey];
      diffStage.innerHTML = `
        <div class="diff-split">
          <div>
            <div style="font-family:var(--font-mono);font-size:0.66rem;color:var(--gold-soft);letter-spacing:0.14em;text-transform:uppercase;">05 · Dynamic Form & Complaint Engine</div>
            <h3 style="font-family:var(--font-display);font-size:2rem;font-weight:500;margin:6px 0 8px;">Every School Has Different Processes. Build Them Your Way.</h3>
            <div class="form-palette">
              ${Object.keys(formTemplates)
                .map((fk) => `<button type="button" class="form-type-btn ${fk === formKey ? 'active' : ''}" data-ftype="${fk}">${fk} Form</button>`)
                .join('')}
            </div>
            <div style="font-family:var(--font-mono);font-size:0.62rem;color:var(--gold-soft);margin-bottom:8px;">Drag-and-Drop Schema Preview — ${formKey}</div>
            ${fields.map((f, idx) => `<div class="form-field-chip"><span>⋮⋮ &nbsp; ${f}</span><span style="font-family:var(--font-mono);font-size:0.62rem;color:var(--charcoal-muted);">Field ${idx + 1}</span></div>`).join('')}
          </div>
          <div>
            <div style="font-family:var(--font-mono);font-size:0.64rem;color:var(--gold-soft);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:10px;">Complaint Lifecycle (Click to trace)</div>
            <div style="display:grid;gap:8px;">
              ${complaintSteps
                .map(
                  (cs, i) => `
                  <button type="button" class="wf-bnode ${i === compStepIdx ? 'active' : ''}" data-cstep="${i}" style="display:flex;justify-content:space-between;align-items:center;text-align:left;padding:10px 14px;">
                    <span><small style="display:inline;margin-right:8px;">0${i + 1}</small><strong>${cs}</strong></span>
                    <span style="font-family:var(--font-mono);font-size:0.6rem;opacity:0.75;">${i === 0 ? 'SLA Starts' : i === 2 ? 'Escalate 48h' : i === 5 ? 'Audit Logged' : 'Tracked'}</span>
                  </button>`
                )
                .join('')}
            </div>
            <p style="font-size:0.76rem;opacity:0.76;margin-top:10px;">Includes configurable deadlines, escalation rules, and full resolution audit history.</p>
          </div>
        </div>`;

      diffStage.querySelectorAll('[data-ftype]').forEach((b) =>
        b.addEventListener('click', () => {
          formKey = b.getAttribute('data-ftype');
          renderDiff('forms');
        })
      );
      diffStage.querySelectorAll('[data-cstep]').forEach((b) =>
        b.addEventListener('click', () => {
          compStepIdx = Number(b.getAttribute('data-cstep'));
          renderDiff('forms');
        })
      );
    }
  }

  document.querySelectorAll('.diff-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderDiff(btn.getAttribute('data-diff')));
  });
  renderDiff('builder');
})();
