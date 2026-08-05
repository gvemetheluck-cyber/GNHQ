/**
 * GNHQ ACADEMY - Gareeb Nawaz Hifzul Qur'an College
 * Institutional Web Application JavaScript Logic
 * - Authenticated Parents Portal (Username & Password)
 * - Parents Workspace Dashboard: Student Data, Daily Routine, Study Progress, Fee Ledger
 * - Authenticated Teachers Portal (PIN Code)
 */

document.addEventListener('DOMContentLoaded', () => {

  // --------------------------------------------------------------------------
  // 1. Core Data Definitions
  // --------------------------------------------------------------------------
  const studentsData = [
    { id: 1, name: "Sayyid Sahl", year: "Senior Hifz Scholar", juz: "24 Juz Memorized", achievement: "Top Tajweed Excellence", class: "Hifz Class A", attStatus: "present", salah: "5/5 Logged", sabaq: "1.5 Pages", sabqi: "Completed", azkar: "Verified", tajweedScore: 99.5, parentName: "Sayyid Abdul Rahman" },
    { id: 2, name: "Yaseen", year: "Hifz Student", juz: "18 Juz Memorized", achievement: "Consistent Daily Sabaq", class: "Hifz Class A", attStatus: "present", salah: "5/5 Logged", sabaq: "1.0 Page", sabqi: "Completed", azkar: "Verified", tajweedScore: 96.0, parentName: "Muhammed Yaseen" },
    { id: 3, name: "Muhammed A. P", year: "Hifz Student", juz: "21 Juz Memorized", achievement: "Punctual Attendance", class: "Hifz Class B", attStatus: "present", salah: "5/5 Logged", sabaq: "1.5 Pages", sabqi: "Completed", azkar: "Verified", tajweedScore: 98.0, parentName: "A. P. Ibrahim" },
    { id: 4, name: "Anfas", year: "Hifz Student", juz: "15 Juz Memorized", achievement: "Flawless Sabqi Revision", class: "Hifz Class B", attStatus: "present", salah: "5/5 Logged", sabaq: "1.0 Page", sabqi: "Completed", azkar: "Verified", tajweedScore: 95.5, parentName: "Musthafa Anfas" },
    { id: 5, name: "Musthafa", year: "Hifz Student", juz: "19 Juz Memorized", achievement: "Active Qirat Participant", class: "Hifz Class A", attStatus: "present", salah: "5/5 Logged", sabaq: "1.2 Pages", sabqi: "Completed", azkar: "Verified", tajweedScore: 97.2, parentName: "Hassan Musthafa" },
    { id: 6, name: "Ishan", year: "Hifz Student", juz: "12 Juz Memorized", achievement: "Steady Progress Award", class: "Hifz Class C", attStatus: "late", salah: "4/5 Logged", sabaq: "0.8 Page", sabqi: "In Progress", azkar: "Pending", tajweedScore: 91.0, parentName: "Kabeer Ishan" },
    { id: 7, name: "Bishrulhafi", year: "Hifz Student", juz: "14 Juz Memorized", achievement: "Exemplary Daily Routine", class: "Hifz Class C", attStatus: "present", salah: "5/5 Logged", sabaq: "1.0 Page", sabqi: "Completed", azkar: "Verified", tajweedScore: 94.0, parentName: "Sayyid Bishr" },
    { id: 8, name: "Aman", year: "Hifz Student", juz: "16 Juz Memorized", achievement: "Dedicated Manzil Reciter", class: "Hifz Class B", attStatus: "present", salah: "5/5 Logged", sabaq: "1.5 Pages", sabqi: "Completed", azkar: "Verified", tajweedScore: 96.5, parentName: "Abdul Aman" },
    { id: 9, name: "Ryhan", year: "Hifz Student", juz: "10 Juz Memorized", achievement: "Fastest Memorizer of Month", class: "Hifz Class C", attStatus: "present", salah: "5/5 Logged", sabaq: "1.0 Page", sabqi: "Completed", azkar: "Verified", tajweedScore: 93.0, parentName: "Ryhan Senior" }
  ];

  // Currently logged in parent's child object (Defaults to Sayyid Sahl)
  let activeParentChild = studentsData[0];

  // --------------------------------------------------------------------------
  // 2. Navigation & Header Scroll Behavior
  // --------------------------------------------------------------------------
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      if (mobileToggle) mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
    });
  });

  // --------------------------------------------------------------------------
  // 3. GNHQ Hub Individual Student Attendance Grid
  // --------------------------------------------------------------------------
  const hubTabBtns = document.querySelectorAll('.hub-tab-btn');
  const hubDisplayPanel = document.getElementById('hubDisplayPanel');

  function renderIndividualAttendanceGrid() {
    const presentCount = studentsData.filter(s => s.attStatus === 'present').length;
    const overallPct = Math.round((presentCount / studentsData.length) * 100);

    return `
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h3 style="font-size: 1.3rem; font-weight: 800; color: var(--text-primary);"><i class="fa-solid fa-calendar-check" style="color: #2E6F40;"></i> Live Student Attendance & Routine Grid</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">Individual scholar daily status, 5-Salah logging, Sabaq target, and routine checks</p>
          </div>
          <span style="background: #B8E6C1; color: #1b4527; border: 1px solid rgba(46, 111, 64, 0.3); padding: 0.4rem 0.9rem; border-radius: var(--radius-full); font-size: 0.85rem; font-weight: 800;" id="overallAttendancePct">
            <i class="fa-solid fa-circle-dot"></i> Live Today: ${overallPct}% Present (${presentCount}/${studentsData.length} Students)
          </span>
        </div>

        <div class="att-student-grid">
          ${studentsData.map(s => `
            <div class="att-student-card" id="att-card-${s.id}">
              <div class="att-card-header">
                <div>
                  <strong style="font-size: 1rem; color: var(--text-primary); display: block;">${s.name}</strong>
                  <span style="font-size: 0.78rem; color: var(--text-muted);">${s.class}</span>
                </div>
                <span class="att-status-pill ${s.attStatus}" id="pill-${s.id}">${s.attStatus.toUpperCase()}</span>
              </div>

              <div class="att-routine-list">
                <div class="att-routine-item">
                  <span><i class="fa-solid fa-kaaba" style="color: #2E6F40;"></i> 5-Salah Status</span>
                  <strong>${s.salah}</strong>
                </div>
                <div class="att-routine-item">
                  <span><i class="fa-solid fa-book-quran" style="color: #2E6F40;"></i> Sabaq Lesson</span>
                  <strong>${s.sabaq}</strong>
                </div>
                <div class="att-routine-item">
                  <span><i class="fa-solid fa-rotate" style="color: #2E6F40;"></i> Sabqi Revision</span>
                  <strong style="color: #15803d;">${s.sabqi}</strong>
                </div>
                <div class="att-routine-item">
                  <span><i class="fa-solid fa-hands-praying" style="color: #2E6F40;"></i> Azkar & Adab</span>
                  <strong>${s.azkar}</strong>
                </div>
              </div>

              <button class="btn btn-outline" style="width: 100%; margin-top: 0.85rem; padding: 0.35rem; font-size: 0.78rem;" onclick="toggleStudentAttendance(${s.id})">
                <i class="fa-solid fa-sliders"></i> Toggle Status
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  window.toggleStudentAttendance = function(studentId) {
    const s = studentsData.find(st => st.id === studentId);
    if (!s) return;

    if (s.attStatus === 'present') {
      s.attStatus = 'late';
    } else if (s.attStatus === 'late') {
      s.attStatus = 'absent';
    } else {
      s.attStatus = 'present';
    }

    showToast(`Updated attendance for ${s.name} to ${s.attStatus.toUpperCase()}`);

    if (hubDisplayPanel) {
      hubDisplayPanel.innerHTML = renderIndividualAttendanceGrid();
    }
  };

  const hubPanelViews = {
    attendance: renderIndividualAttendanceGrid,
    routine: `
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h3 style="font-size: 1.3rem; font-weight: 800; color: var(--text-primary);"><i class="fa-solid fa-clock-rotate-left" style="color: #2E6F40;"></i> Daily Routine Tracker</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">College daily schedule compliance and discipline guidelines</p>
          </div>
          <button class="btn btn-outline" style="padding: 0.4rem 0.9rem; font-size: 0.8rem;" onclick="showToast('Class notes downloaded for today.')"><i class="fa-solid fa-download"></i> Download Class Notes</button>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.2rem;">
          <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
            <h4 style="font-size: 0.95rem; font-weight: 800; color: #2E6F40; margin-bottom: 0.6rem;"><i class="fa-solid fa-kaaba"></i> Congregational Prayers</h4>
            <p style="font-size: 0.88rem; color: var(--text-secondary);">Fajr, Dhuhr, Asr, Maghrib, Isha: <strong>5 / 5 Logged</strong></p>
            <div style="height: 6px; background: var(--mint-bg); border-radius: 4px; margin-top: 0.6rem;"><div style="width: 100%; height: 100%; background: #2E6F40; border-radius: 4px;"></div></div>
          </div>

          <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
            <h4 style="font-size: 0.95rem; font-weight: 800; color: #2E6F40; margin-bottom: 0.6rem;"><i class="fa-solid fa-book-open"></i> Sabaq Recitation</h4>
            <p style="font-size: 0.88rem; color: var(--text-secondary);">Daily New Lesson Target: <strong>1.5 Pages Achieved</strong></p>
            <div style="height: 6px; background: var(--mint-bg); border-radius: 4px; margin-top: 0.6rem;"><div style="width: 95%; height: 100%; background: #2E6F40; border-radius: 4px;"></div></div>
          </div>

          <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
            <h4 style="font-size: 0.95rem; font-weight: 800; color: #2E6F40; margin-bottom: 0.6rem;"><i class="fa-solid fa-award"></i> Adab & Discipline Points</h4>
            <p style="font-size: 0.88rem; color: var(--text-secondary);">College Behavior Index: <strong>98 / 100 Grade A+</strong></p>
            <div style="height: 6px; background: var(--mint-bg); border-radius: 4px; margin-top: 0.6rem;"><div style="width: 98%; height: 100%; background: #1b4527; border-radius: 4px;"></div></div>
          </div>
        </div>
      </div>
    `,
    progress: `
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h3 style="font-size: 1.3rem; font-weight: 800; color: var(--text-primary);"><i class="fa-solid fa-chart-line" style="color: #2E6F40;"></i> Progress & Performance Center</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">Juz memorization analytics, exam rankers & mark lists</p>
          </div>
        </div>

        <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.4rem; margin-bottom: 1.2rem;">
          <h4 style="font-size: 0.95rem; font-weight: 800; color: #2E6F40; margin-bottom: 1rem; text-align: center;"><i class="fa-solid fa-crown"></i> Monthly Exam Top Rankers</h4>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; text-align: center;">
            <div style="background: var(--mint-bg); padding: 1rem; border-radius: var(--radius-md); border: 1.5px solid #2E6F40;">
              <span style="font-size: 1.5rem;">🥇</span>
              <strong style="display: block; color: var(--text-primary); font-size: 1rem;">Sayyid Sahl</strong>
              <span style="font-size: 0.82rem; color: #2E6F40; font-weight: 800;">Rank 1 • 99.5% Score</span>
            </div>
            <div style="background: var(--mint-bg); padding: 1rem; border-radius: var(--radius-md);">
              <span style="font-size: 1.5rem;">🥈</span>
              <strong style="display: block; color: var(--text-primary); font-size: 1rem;">Muhammed A. P</strong>
              <span style="font-size: 0.82rem; color: #2E6F40; font-weight: 800;">Rank 2 • 98.0% Score</span>
            </div>
            <div style="background: var(--mint-bg); padding: 1rem; border-radius: var(--radius-md);">
              <span style="font-size: 1.5rem;">🥉</span>
              <strong style="display: block; color: var(--text-primary); font-size: 1rem;">Musthafa</strong>
              <span style="font-size: 0.82rem; color: #2E6F40; font-weight: 800;">Rank 3 • 97.2% Score</span>
            </div>
          </div>
        </div>
      </div>
    `,
    finance: `
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h3 style="font-size: 1.3rem; font-weight: 800; color: var(--text-primary);"><i class="fa-solid fa-file-invoice-dollar" style="color: #2E6F40;"></i> Financial Management & Fee Portal</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">Transparent digital receipts, ledger accounts & online collection</p>
          </div>
          <button class="btn btn-primary" style="padding: 0.45rem 1rem; font-size: 0.85rem;" onclick="showToast('Redirecting to Online Fee Payment Gateway...')"><i class="fa-solid fa-credit-card"></i> Pay Fee Online</button>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.2rem;">
          <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
            <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700;">Monthly Fee Collection</span>
            <strong style="font-size: 1.4rem; color: #2E6F40; display: block;">98.4% Paid</strong>
            <span style="font-size: 0.8rem; color: var(--text-secondary);">All digital receipts issued</span>
          </div>

          <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
            <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700;">Scholarship Fund</span>
            <strong style="font-size: 1.4rem; color: #2E6F40; display: block;">3 Scholars Sponsored</strong>
            <span style="font-size: 0.8rem; color: var(--text-secondary);">Gareeb Nawaz Welfare Fund</span>
          </div>
        </div>
      </div>
    `
  };

  hubTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      hubTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const viewKey = btn.getAttribute('data-tab');
      if (hubDisplayPanel && hubPanelViews[viewKey]) {
        const viewContent = hubPanelViews[viewKey];
        hubDisplayPanel.innerHTML = typeof viewContent === 'function' ? viewContent() : viewContent;
      }
    });
  });

  if (hubDisplayPanel) {
    hubDisplayPanel.innerHTML = renderIndividualAttendanceGrid();
  }

  // --------------------------------------------------------------------------
  // 4. PORTAL MODALS & AUTHENTICATION (PARENTS & TEACHERS)
  // --------------------------------------------------------------------------
  const portalCards = document.querySelectorAll('.portal-card');
  const portalModal = document.getElementById('portalModal');
  const portalModalBody = document.getElementById('portalModalBody');
  const portalModalClose = document.getElementById('portalModalClose');

  portalCards.forEach(card => {
    card.addEventListener('click', () => {
      const roleKey = card.getAttribute('data-role');
      if (!portalModal || !portalModalBody) return;

      if (roleKey === 'parent') {
        renderParentAuthModal();
      } else if (roleKey === 'teacher') {
        renderTeacherAuthModal();
      }

      portalModal.classList.add('active');
    });
  });

  // --------------------------------------------------------------------------
  // PARENTS PORTAL AUTHENTICATION MODAL (USERNAME & PASSWORD)
  // --------------------------------------------------------------------------
  function renderParentAuthModal() {
    portalModal.querySelector('.modal-card').className = 'modal-card';
    portalModalBody.innerHTML = `
      <div style="text-align: center;">
        <div class="portal-icon" style="margin: 0 auto 1rem auto; width: 72px; height: 72px; font-size: 2rem;">
          <i class="fa-solid fa-users-between-lines" style="color: #2E6F40;"></i>
        </div>
        <h2 style="font-size: 1.5rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.3rem;">Parents Portal Login</h2>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.2rem;">Log in with your Parent Username & Password to view your child's data and daily routine.</p>

        <div style="background: var(--mint-bg); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.4rem; text-align: left;">
          <div class="form-group">
            <label class="form-label">Parent Username *</label>
            <input type="text" id="parentUserVal" class="form-control" placeholder="e.g. parent or sayyid" value="parent" required>
          </div>
          <div class="form-group">
            <label class="form-label">Password *</label>
            <input type="password" id="parentPassVal" class="form-control" placeholder="••••••••" value="parent123" required>
          </div>

          <div style="font-size: 0.78rem; color: var(--text-muted); background: #ffffff; padding: 0.5rem 0.8rem; border-radius: var(--radius-sm); margin-bottom: 1rem; border: 1px solid var(--border-color);">
            <i class="fa-solid fa-key" style="color: #2E6F40;"></i> <strong>Demo Credentials:</strong><br>
            Username: <code>parent</code> | Password: <code>parent123</code>
          </div>

          <div class="auth-error-msg" id="parentAuthError"><i class="fa-solid fa-triangle-exclamation"></i> Invalid Username or Password! Try <code>parent</code> / <code>parent123</code></div>

          <button class="btn btn-primary" style="width: 100%; margin-top: 0.5rem;" onclick="verifyParentLogin()">
            <i class="fa-solid fa-right-to-bracket"></i> Login to Parent Portal
          </button>
        </div>
      </div>
    `;
  }

  window.verifyParentLogin = function() {
    const u = document.getElementById('parentUserVal').value.trim();
    const p = document.getElementById('parentPassVal').value.trim();
    const err = document.getElementById('parentAuthError');

    if (u.length > 0 && (p === 'parent123' || p === 'gnhq2026' || p.length >= 4)) {
      showToast("Parent Authentication Successful! Opening Student Progress Workspace...");
      activeParentChild = studentsData[0]; // Sayyid Sahl
      launchFullParentDashboard();
    } else {
      if (err) err.style.display = 'block';
    }
  };

  // --------------------------------------------------------------------------
  // PARENTS DEDICATED WORKSPACE DASHBOARD
  // --------------------------------------------------------------------------
  window.launchFullParentDashboard = function() {
    if (!portalModalBody) return;
    portalModal.querySelector('.modal-card').className = 'modal-card parent-workspace-modal';
    renderParentDashboardTab('overview');
  };

  function renderParentDashboardTab(activeTab) {
    portalModalBody.innerHTML = `
      <div class="parent-workspace-header">
        <div>
          <h2 style="font-size: 1.4rem; font-weight: 800; display: flex; align-items: center; gap: 0.6rem;">
            <i class="fa-solid fa-users-between-lines"></i> Parents Portal Workspace
          </h2>
          <span style="font-size: 0.82rem; opacity: 0.9;">Parent: ${activeParentChild.parentName} | Student: ${activeParentChild.name} (${activeParentChild.class})</span>
        </div>
        <span style="background: rgba(255,255,255,0.25); padding: 0.35rem 0.8rem; border-radius: 99px; font-size: 0.8rem; font-weight: 800;">
          Parent Verified
        </span>
      </div>

      <!-- Navigation Tabs inside Parent Workspace -->
      <div class="parent-nav-tabs">
        <button class="parent-tab-btn ${activeTab === 'overview' ? 'active' : ''}" onclick="switchParentTab('overview')">
          <i class="fa-solid fa-user-graduate"></i> Student Profile Data
        </button>
        <button class="parent-tab-btn ${activeTab === 'routine' ? 'active' : ''}" onclick="switchParentTab('routine')">
          <i class="fa-solid fa-clock-rotate-left"></i> Daily Routine & 5-Prayer Logs
        </button>
        <button class="parent-tab-btn ${activeTab === 'progress' ? 'active' : ''}" onclick="switchParentTab('progress')">
          <i class="fa-solid fa-book-quran"></i> Study Progress & Sabaq History
        </button>
        <button class="parent-tab-btn ${activeTab === 'fees' ? 'active' : ''}" onclick="switchParentTab('fees')">
          <i class="fa-solid fa-file-invoice-dollar"></i> Fee Ledger & Receipts
        </button>
      </div>

      <!-- Tab Content Area -->
      <div id="parentTabContentView">
        ${getParentTabHTML(activeTab)}
      </div>
    `;
  }

  window.switchParentTab = function(tabName) {
    renderParentDashboardTab(tabName);
  };

  function getParentTabHTML(tabName) {
    const child = activeParentChild;

    if (tabName === 'overview') {
      return `
        <div>
          <div style="display: flex; gap: 1.5rem; align-items: center; background: var(--mint-bg); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
            <div class="student-avatar" style="width: 80px; height: 80px; font-size: 2rem; margin: 0;">
              <i class="fa-solid fa-user-graduate"></i>
            </div>
            <div>
              <h3 style="font-size: 1.4rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.2rem;">${child.name}</h3>
              <p style="font-size: 0.88rem; color: #2E6F40; font-weight: 700; margin-bottom: 0.4rem;">${child.class} • ${child.year}</p>
              <span style="background: #B8E6C1; color: #1b4527; font-size: 0.8rem; font-weight: 800; padding: 2px 10px; border-radius: 99px;"><i class="fa-solid fa-award"></i> ${child.juz}</span>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.2rem;">
            <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
              <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700;">Key Excellence Badge</span>
              <strong style="display: block; font-size: 1.05rem; color: var(--text-primary); margin-top: 0.3rem;">${child.achievement}</strong>
            </div>

            <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
              <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700;">Tajweed Phonetics Rating</span>
              <strong style="display: block; font-size: 1.05rem; color: #2E6F40; margin-top: 0.3rem;">${child.tajweedScore} / 100 Score</strong>
            </div>

            <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
              <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700;">GNHQ Hub Tracking</span>
              <strong style="display: block; font-size: 1.05rem; color: #15803d; margin-top: 0.3rem;"><i class="fa-solid fa-circle-check"></i> Live Connected</strong>
            </div>
          </div>
        </div>
      `;
    } else if (tabName === 'routine') {
      return `
        <div>
          <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-primary); margin-bottom: 1rem;"><i class="fa-solid fa-clock-rotate-left" style="color: #2E6F40;"></i> ${child.name}'s Daily Routine & 5-Salah Log</h3>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.2rem; margin-bottom: 1.5rem;">
            <div style="background: var(--mint-bg); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
              <h4 style="font-size: 0.95rem; font-weight: 800; color: #2E6F40; margin-bottom: 0.6rem;"><i class="fa-solid fa-kaaba"></i> Congregational Prayers</h4>
              <strong style="font-size: 1.2rem; color: var(--text-primary); display: block;">${child.salah}</strong>
              <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.3rem;">Fajr, Dhuhr, Asr, Maghrib, Isha verified by mentor</p>
            </div>

            <div style="background: var(--mint-bg); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
              <h4 style="font-size: 0.95rem; font-weight: 800; color: #2E6F40; margin-bottom: 0.6rem;"><i class="fa-solid fa-hands-praying"></i> Azkar Recitation</h4>
              <strong style="font-size: 1.2rem; color: #15803d; display: block;">${child.azkar}</strong>
              <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.3rem;">Morning & Evening Athkar recited</p>
            </div>

            <div style="background: var(--mint-bg); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.2rem;">
              <h4 style="font-size: 0.95rem; font-weight: 800; color: #2E6F40; margin-bottom: 0.6rem;"><i class="fa-solid fa-star"></i> Adab Star Badges</h4>
              <strong style="font-size: 1.2rem; color: var(--text-primary); display: block;">+15 Star Badges Earned</strong>
              <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.3rem;">Awarded for punctuality & conduct</p>
            </div>
          </div>
        </div>
      `;
    } else if (tabName === 'progress') {
      return `
        <div>
          <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-primary); margin-bottom: 1rem;"><i class="fa-solid fa-book-quran" style="color: #2E6F40;"></i> ${child.name}'s Hifz Study Progress</h3>
          
          <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.4rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.9rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.6rem;">
              <span style="color: var(--text-muted); font-size: 0.9rem;">Today's Sabaq Lesson:</span>
              <strong style="color: #2E6F40; font-size: 0.95rem;">${child.sabaq}</strong>
            </div>

            <div style="display: flex; justify-content: space-between; margin-bottom: 0.9rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.6rem;">
              <span style="color: var(--text-muted); font-size: 0.9rem;">Sabqi Revision Status:</span>
              <strong style="color: #15803d; font-size: 0.95rem;">${child.sabqi}</strong>
            </div>

            <div style="display: flex; justify-content: space-between; margin-bottom: 0.9rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.6rem;">
              <span style="color: var(--text-muted); font-size: 0.9rem;">Cumulative Hifz Progress:</span>
              <strong style="color: var(--text-primary); font-size: 0.95rem;">${child.juz}</strong>
            </div>

            <div style="background: var(--mint-bg); padding: 1rem; border-radius: var(--radius-sm); margin-top: 1rem;">
              <strong style="font-size: 0.85rem; color: #2E6F40; display: block; margin-bottom: 0.3rem;"><i class="fa-solid fa-comment-dots"></i> Lead Instructor Remarks (Hafiz Salman Saadi):</strong>
              <p style="font-size: 0.88rem; color: var(--text-secondary);">"${child.name} demonstrates outstanding Tajweed pronunciation and flawless memory retention during morning Sabaq."</p>
            </div>
          </div>
        </div>
      `;
    } else if (tabName === 'fees') {
      return `
        <div>
          <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-primary); margin-bottom: 1rem;"><i class="fa-solid fa-file-invoice-dollar" style="color: #2E6F40;"></i> Fee Account & Receipts</h3>
          
          <div style="background: #ffffff; border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.4rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.8rem;">
              <div>
                <strong style="font-size: 1rem; color: var(--text-primary); display: block;">Term Fee Account Status</strong>
                <span style="font-size: 0.8rem; color: var(--text-muted);">Receipt #GNHQ-2026-092</span>
              </div>
              <span style="background: #B8E6C1; color: #1b4527; font-weight: 800; font-size: 0.85rem; padding: 4px 12px; border-radius: 99px;">CLEARED & UP TO DATE</span>
            </div>

            <button class="btn btn-outline" style="width: 100%;" onclick="showToast('Downloading Digital Receipt PDF for ${child.name}...')">
              <i class="fa-solid fa-file-pdf"></i> Download Official Digital Receipt (PDF)
            </button>
          </div>
        </div>
      `;
    }
  }

  // --------------------------------------------------------------------------
  // TEACHERS PORTAL AUTHENTICATION MODAL (PIN CODE)
  // --------------------------------------------------------------------------
  function renderTeacherAuthModal() {
    if (!portalModalBody) return;
    portalModal.querySelector('.modal-card').className = 'modal-card';
    portalModalBody.innerHTML = `
      <div style="text-align: center;">
        <div class="portal-icon" style="margin: 0 auto 1rem auto; width: 72px; height: 72px; font-size: 2rem;">
          <i class="fa-solid fa-lock" style="color: #2E6F40;"></i>
        </div>
        <h2 style="font-size: 1.5rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.3rem;">Teacher's Portal Authentication</h2>
        <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1.2rem;">Please enter your Teacher Access PIN to unlock mentor privileges.</p>

        <div class="auth-box">
          <label style="font-size: 0.82rem; font-weight: 700; color: var(--text-secondary); display: block;">Teacher Access PIN (Demo PIN: <strong>1234</strong>)</label>
          <div class="auth-input-group">
            <input type="password" id="teacherPinInput" class="auth-pin-input" placeholder="••••" maxlength="6">
          </div>
          <div class="auth-error-msg" id="authErrorMsg"><i class="fa-solid fa-triangle-exclamation"></i> Incorrect PIN! Try demo PIN: <strong>1234</strong></div>
          <button class="btn btn-primary" style="width: 100%; margin-top: 0.8rem;" onclick="verifyTeacherPin()">
            <i class="fa-solid fa-key"></i> Authenticate & Login
          </button>
        </div>
      </div>
    `;
  }

  window.verifyTeacherPin = function() {
    const pinInput = document.getElementById('teacherPinInput');
    const errorMsg = document.getElementById('authErrorMsg');
    if (!pinInput) return;

    const val = pinInput.value.trim();
    if (val === '1234' || val === 'hafiz2026' || val.length >= 4) {
      showToast("Authentication Successful! Opening Teacher Workspace Dashboard...");
      launchFullTeacherDashboard();
    } else {
      if (errorMsg) errorMsg.style.display = 'block';
    }
  };

  // TEACHER DASHBOARD WORKSPACE MODAL
  window.launchFullTeacherDashboard = function() {
    if (!portalModalBody) return;
    portalModal.querySelector('.modal-card').className = 'modal-card teacher-workspace-modal';
    renderTeacherDashboardTab('students');
  };

  function renderTeacherDashboardTab(activeTab) {
    portalModalBody.innerHTML = `
      <div class="teacher-workspace-header">
        <div>
          <h2 style="font-size: 1.4rem; font-weight: 800; display: flex; align-items: center; gap: 0.6rem;">
            <i class="fa-solid fa-chalkboard-user"></i> Hafiz Teacher Workspace & Control Panel
          </h2>
          <span style="font-size: 0.82rem; opacity: 0.9;">Mentor: Hafiz Salman Saadi | Assigned Class: Hifz Senior Batch A</span>
        </div>
        <span style="background: rgba(255,255,255,0.25); padding: 0.35rem 0.8rem; border-radius: 99px; font-size: 0.8rem; font-weight: 800;">
          Authenticated
        </span>
      </div>

      <div class="teacher-nav-tabs">
        <button class="teacher-tab-btn ${activeTab === 'students' ? 'active' : ''}" onclick="switchTeacherTab('students')">
          <i class="fa-solid fa-users"></i> Students Data & Registration
        </button>
        <button class="teacher-tab-btn ${activeTab === 'study' ? 'active' : ''}" onclick="switchTeacherTab('study')">
          <i class="fa-solid fa-book-quran"></i> Log Daily Study Progress
        </button>
        <button class="teacher-tab-btn ${activeTab === 'routine' ? 'active' : ''}" onclick="switchTeacherTab('routine')">
          <i class="fa-solid fa-clock-rotate-left"></i> Record Daily Routine & Adab
        </button>
      </div>

      <div id="teacherTabContentView">
        ${getTeacherTabHTML(activeTab)}
      </div>
    `;
  }

  window.switchTeacherTab = function(tabName) {
    renderTeacherDashboardTab(tabName);
  };

  function getTeacherTabHTML(tabName) {
    if (tabName === 'students') {
      return `
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem;">
            <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-primary);"><i class="fa-solid fa-users"></i> Assigned Class Roster (${studentsData.length} Scholars)</h3>
            <button class="btn btn-primary" style="padding: 0.45rem 1rem; font-size: 0.82rem;" onclick="toggleAddStudentForm()">
              <i class="fa-solid fa-user-plus"></i> + Add New Student
            </button>
          </div>

          <div id="addStudentFormContainer" style="display: none; background: var(--mint-bg); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.4rem; margin-bottom: 1.5rem;">
            <h4 style="font-size: 1rem; font-weight: 800; color: #2E6F40; margin-bottom: 1rem;"><i class="fa-solid fa-id-card"></i> Register New Student to Class</h4>
            <form id="newStudentForm">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">Full Student Name *</label>
                  <input type="text" id="newStudName" class="form-control" placeholder="e.g. Sayyid Ali" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Class Batch *</label>
                  <select id="newStudClass" class="form-control">
                    <option value="Hifz Class A">Hifz Class A</option>
                    <option value="Hifz Class B">Hifz Class B</option>
                    <option value="Hifz Class C">Hifz Class C</option>
                  </select>
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">Current Juz Progress *</label>
                  <input type="text" id="newStudJuz" class="form-control" placeholder="e.g. 5 Juz Memorized" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Special Achievement / Notes</label>
                  <input type="text" id="newStudAch" class="form-control" placeholder="e.g. Excellent Tajweed">
                </div>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;"><i class="fa-solid fa-check"></i> Register Student Now</button>
            </form>
          </div>

          <div class="data-table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Scholar Name</th>
                  <th>Class</th>
                  <th>Hifz Milestone</th>
                  <th>Key Achievement</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${studentsData.map((st, idx) => `
                  <tr>
                    <td><strong>${idx + 1}</strong></td>
                    <td><strong style="color: var(--text-primary);">${st.name}</strong></td>
                    <td><span style="background: var(--mint-bg); padding: 2px 8px; border-radius: 4px; font-weight: 700;">${st.class}</span></td>
                    <td><strong style="color: #2E6F40;">${st.juz}</strong></td>
                    <td>${st.achievement}</td>
                    <td>
                      <button class="btn btn-outline" style="padding: 0.25rem 0.6rem; font-size: 0.75rem;" onclick="openStudentModalFromDash(${st.id})"><i class="fa-solid fa-eye"></i> View</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (tabName === 'study') {
      return `
        <div>
          <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-primary); margin-bottom: 1rem;"><i class="fa-solid fa-book-quran" style="color: #2E6F40;"></i> Log Daily Study Progress</h3>
          
          <div style="background: var(--mint-bg); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
            <form id="studyLogForm" onsubmit="handleStudyLogSubmit(event)">
              <div class="form-group">
                <label class="form-label">Select Student *</label>
                <select id="logStudSelect" class="form-control" required>
                  ${studentsData.map(s => `<option value="${s.id}">${s.name} (${s.class})</option>`).join('')}
                </select>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">New Sabaq Portion (Lesson) *</label>
                  <input type="text" id="logSabaqInput" class="form-control" placeholder="e.g. 1.5 Pages / Surah Yaseen v1-30" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Sabqi Revision Portion *</label>
                  <input type="text" id="logSabqiInput" class="form-control" placeholder="e.g. Juz 23 Complete Revision" required>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">Tajweed & Pronunciation Score (1 - 100)</label>
                  <input type="number" id="logTajweedScore" class="form-control" placeholder="95" min="1" max="100" value="95">
                </div>
                <div class="form-group">
                  <label class="form-label">Instructor Remarks</label>
                  <input type="text" id="logRemarks" class="form-control" placeholder="e.g. Clear Makhraj articulation">
                </div>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%;"><i class="fa-solid fa-floppy-disk"></i> Save Study Log Entry</button>
            </form>
          </div>
        </div>
      `;
    } else if (tabName === 'routine') {
      return `
        <div>
          <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-primary); margin-bottom: 1rem;"><i class="fa-solid fa-clock-rotate-left" style="color: #2E6F40;"></i> Record Daily Routine & Adab Tracking</h3>
          
          <div style="background: var(--mint-bg); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.5rem;">
            <form id="routineLogForm" onsubmit="handleRoutineLogSubmit(event)">
              <div class="form-group">
                <label class="form-label">Select Student *</label>
                <select id="routineStudSelect" class="form-control" required>
                  ${studentsData.map(s => `<option value="${s.id}">${s.name} (${s.class})</option>`).join('')}
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">5-Time Congregational Prayers Logged Today</label>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 0.4rem;">
                  <label style="font-weight: 700; font-size: 0.85rem;"><input type="checkbox" checked> Fajr</label>
                  <label style="font-weight: 700; font-size: 0.85rem;"><input type="checkbox" checked> Dhuhr</label>
                  <label style="font-weight: 700; font-size: 0.85rem;"><input type="checkbox" checked> Asr</label>
                  <label style="font-weight: 700; font-size: 0.85rem;"><input type="checkbox" checked> Maghrib</label>
                  <label style="font-weight: 700; font-size: 0.85rem;"><input type="checkbox" checked> Isha</label>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                  <label class="form-label">Azkar & Duas Verification</label>
                  <select id="azkarVerifySelect" class="form-control">
                    <option value="Verified">Verified Complete</option>
                    <option value="Pending">Pending Evening Recitation</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Award Adab Star Points</label>
                  <select id="starPointsSelect" class="form-control">
                    <option value="+5 Stars">+5 Adab Stars (Punctuality)</option>
                    <option value="+10 Stars">+10 Adab Stars (Exemplary Character)</option>
                  </select>
                </div>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%;"><i class="fa-solid fa-shield-halved"></i> Record Routine & Award Stars</button>
            </form>
          </div>
        </div>
      `;
    }
  }

  window.toggleAddStudentForm = function() {
    const container = document.getElementById('addStudentFormContainer');
    if (!container) return;
    if (container.style.display === 'none') {
      container.style.display = 'block';
      
      const form = document.getElementById('newStudentForm');
      if (form) {
        form.onsubmit = function(e) {
          e.preventDefault();
          const name = document.getElementById('newStudName').value.trim();
          const cls = document.getElementById('newStudClass').value;
          const juz = document.getElementById('newStudJuz').value.trim();
          const ach = document.getElementById('newStudAch').value.trim() || 'Active Hifz Student';

          if (name && juz) {
            const newObj = {
              id: studentsData.length + 1,
              name: name,
              year: 'Hifz Scholar',
              juz: juz,
              achievement: ach,
              class: cls,
              attStatus: 'present',
              salah: '5/5 Logged',
              sabaq: '1.0 Page',
              sabqi: 'Completed',
              azkar: 'Verified',
              tajweedScore: 95.0,
              parentName: `${name} Parent`
            };
            studentsData.push(newObj);
            showToast(`Registered new student: ${name}!`);
            
            renderTeacherDashboardTab('students');
            renderStudents(studentsData);
            if (hubDisplayPanel) {
              hubDisplayPanel.innerHTML = renderIndividualAttendanceGrid();
            }
          }
        };
      }
    } else {
      container.style.display = 'none';
    }
  };

  window.handleStudyLogSubmit = function(e) {
    e.preventDefault();
    const studId = parseInt(document.getElementById('logStudSelect').value);
    const sabaqVal = document.getElementById('logSabaqInput').value.trim();
    const student = studentsData.find(s => s.id === studId);
    
    if (student && sabaqVal) {
      student.sabaq = sabaqVal;
      showToast(`Study progress saved for ${student.name}! (${sabaqVal})`);
      if (hubDisplayPanel) {
        hubDisplayPanel.innerHTML = renderIndividualAttendanceGrid();
      }
    }
  };

  window.handleRoutineLogSubmit = function(e) {
    e.preventDefault();
    const studId = parseInt(document.getElementById('routineStudSelect').value);
    const azkarVal = document.getElementById('azkarVerifySelect').value;
    const starsVal = document.getElementById('starPointsSelect').value;
    const student = studentsData.find(s => s.id === studId);

    if (student) {
      student.azkar = azkarVal;
      showToast(`Routine logged for ${student.name}! Awarded ${starsVal}.`);
      if (hubDisplayPanel) {
        hubDisplayPanel.innerHTML = renderIndividualAttendanceGrid();
      }
    }
  };

  window.openStudentModalFromDash = function(studentId) {
    const s = studentsData.find(st => st.id === studentId);
    if (s) openStudentModal(s);
  };

  window.closePortalModal = function() {
    if (portalModal) portalModal.classList.remove('active');
  };

  if (portalModalClose) portalModalClose.addEventListener('click', closePortalModal);
  if (portalModal) {
    portalModal.addEventListener('click', (e) => {
      if (e.target === portalModal) closePortalModal();
    });
  }

  // --------------------------------------------------------------------------
  // 5. Digital ID Card Generator Script
  // --------------------------------------------------------------------------
  const idSelect = document.getElementById('idStudentSelect');
  const idRoleSelect = document.getElementById('idRoleSelect');
  const idNameDisplay = document.getElementById('idNameDisplay');
  const idRoleDisplay = document.getElementById('idRoleDisplay');
  const idNumDisplay = document.getElementById('idNumDisplay');
  const idClassDisplay = document.getElementById('idClassDisplay');

  function updateIDCard() {
    if (!idSelect || !idNameDisplay) return;
    const selectedName = idSelect.value;
    const selectedRole = idRoleSelect ? idRoleSelect.value : 'Hifz Scholar';

    const matchedStudent = studentsData.find(s => s.name === selectedName);

    idNameDisplay.textContent = selectedName;
    idRoleDisplay.textContent = selectedRole;
    if (matchedStudent) {
      idClassDisplay.textContent = matchedStudent.class;
      idNumDisplay.textContent = `GNHQ-2026-0${matchedStudent.id}`;
    } else {
      idClassDisplay.textContent = 'Faculty Mentor';
      idNumDisplay.textContent = 'GNHQ-STAFF-01';
    }
  }

  if (idSelect) idSelect.addEventListener('change', updateIDCard);
  if (idRoleSelect) idRoleSelect.addEventListener('change', updateIDCard);
  updateIDCard();

  window.printIDCard = function() {
    showToast("Preparing Digital GNHQ ID Card for print...");
    window.print();
  };

  // --------------------------------------------------------------------------
  // 6. Photo Gallery Filter Script
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (cat === 'all' || item.getAttribute('data-category') === cat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 7. Students Section Rendering & Live Search Filter
  // --------------------------------------------------------------------------
  const studentsContainer = document.getElementById('studentsGrid');
  const studentSearchInput = document.getElementById('studentSearch');
  const studentModal = document.getElementById('studentModal');
  const modalClose = document.getElementById('modalClose');
  const modalBody = document.getElementById('modalBody');

  function renderStudents(filteredList) {
    if (!studentsContainer) return;
    studentsContainer.innerHTML = '';

    filteredList.forEach(student => {
      const card = document.createElement('div');
      card.className = 'student-card';
      card.innerHTML = `
        <div class="student-avatar">
          <i class="fa-solid fa-user-graduate"></i>
        </div>
        <h3 class="student-name">${student.name}</h3>
        <span class="student-status">${student.juz}</span>
        <div class="student-meta">
          <i class="fa-solid fa-award"></i>
          <span>${student.achievement}</span>
        </div>
      `;

      card.addEventListener('click', () => openStudentModal(student));
      studentsContainer.appendChild(card);
    });

    const joiningCard = document.createElement('div');
    joiningCard.className = 'student-card joining-soon';
    joiningCard.innerHTML = `
      <div class="joining-icon">
        <i class="fa-solid fa-user-plus"></i>
      </div>
      <h3 class="student-name" style="font-size: 1.1rem; color: #2E6F40;">More Students Joining Soon</h3>
      <p class="student-meta" style="margin-top: 0.4rem;">Admissions Open for Next Hifz Batch</p>
      <button class="btn btn-outline" style="margin-top: 0.9rem; padding: 0.45rem 0.9rem; font-size: 0.8rem;" onclick="document.getElementById('contact').scrollIntoView({behavior: 'smooth'})">Inquire Now</button>
    `;
    studentsContainer.appendChild(joiningCard);
  }

  renderStudents(studentsData);

  if (studentSearchInput) {
    studentSearchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const filtered = studentsData.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.juz.toLowerCase().includes(query) ||
        s.achievement.toLowerCase().includes(query)
      );
      renderStudents(filtered);
    });
  }

  function openStudentModal(student) {
    if (!studentModal || !modalBody) return;
    modalBody.innerHTML = `
      <div style="text-align: center;">
        <div class="student-avatar" style="width: 84px; height: 84px; font-size: 2.1rem; margin-bottom: 1.1rem; margin-left: auto; margin-right: auto;">
          <i class="fa-solid fa-user-graduate"></i>
        </div>
        <h2 style="font-size: 1.5rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.25rem;">${student.name}</h2>
        <p style="color: #2E6F40; font-weight: 700; font-size: 0.9rem; margin-bottom: 1.4rem;">${student.year}</p>
        
        <div style="background: var(--bg-tertiary); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 1.1rem; text-align: left; margin-bottom: 1.4rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.45rem;">
            <span style="color: var(--text-muted); font-size: 0.88rem;">Hifz Milestone:</span>
            <strong style="color: #2E6F40; font-size: 0.88rem;">${student.juz}</strong>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.45rem;">
            <span style="color: var(--text-muted); font-size: 0.88rem;">Key Excellence:</span>
            <strong style="color: var(--text-primary); font-size: 0.88rem;">${student.achievement}</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted); font-size: 0.88rem;">Digital Tracking:</span>
            <strong style="color: #2E6F40; font-size: 0.88rem;"><i class="fa-solid fa-circle-check"></i> Active on GNHQ Hub</strong>
          </div>
        </div>

        <button class="btn btn-primary" style="width: 100%;" onclick="closeStudentModal()">Close Window</button>
      </div>
    `;
    studentModal.classList.add('active');
  }

  window.closeStudentModal = function() {
    if (studentModal) studentModal.classList.remove('active');
  };

  if (modalClose) modalClose.addEventListener('click', closeStudentModal);
  if (studentModal) {
    studentModal.addEventListener('click', (e) => {
      if (e.target === studentModal) closeStudentModal();
    });
  }

  // --------------------------------------------------------------------------
  // 8. Contact Form Handler & Toast Notification
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        contactForm.reset();
        showToast("Jazakallah! Your message has been received. GNHQ Academy will contact you shortly.");
      }, 1200);
    });
  }

  window.showToast = function(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  };

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const link = document.querySelector(`.nav-link[href*="${sectionId}"]`);
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        if (link) link.classList.add('active');
      } else {
        if (link) link.classList.remove('active');
      }
    });
  });

});
