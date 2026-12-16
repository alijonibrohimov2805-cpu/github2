const roleConfig = {
  manager: { password: "317962485", label: "Manager", limit: 1 },
  admin: { password: "24863179", label: "Admin", limit: 5 },
  teacher: { password: null, label: "O'qituvchi", limit: 15 },
  student: { password: null, label: "O'quvchi", limit: null }
};

const icons = {
  overview: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  students: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 15a5 5 0 0 1 4 5"/></svg>',
  attendance: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18M8 15l2 2 5-5"/></svg>',
  grades: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20V7"/></svg>',
  finance: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 14h.01M7 10h4M3 10h18"/></svg>',
  dorm: '<svg viewBox="0 0 24 24"><path d="M3 21V5a2 2 0 0 1 2-2h10v18M15 8h4a2 2 0 0 1 2 2v11M7 7h4M7 11h4M7 15h4M7 19h4"/></svg>',
  clubs: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  meals: '<svg viewBox="0 0 24 24"><path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3v18M17 3c3 2 3 8 0 10"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M21 15a3 3 0 0 1-3 3H9l-6 3v-3.5A3 3 0 0 1 2 15V6a3 3 0 0 1 3-3h13a3 3 0 0 1 3 3Z"/></svg>',
  issues: '<svg viewBox="0 0 24 24"><path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v5M12 17.5v.01"/></svg>',
  staff: '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M2 20v-2a6 6 0 0 1 12 0v2M14 15a5 5 0 0 1 8 4"/></svg>',
  teachers: '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M2 20v-2a6 6 0 0 1 12 0v2M14 15a5 5 0 0 1 8 4"/></svg>'
};

let currentRole = "manager";
let currentUser = null;
let activePage = "overview";
let activeChat = "";
const chatHistory = {};
const botChatState = {
  userMessages: [],
  sentResponses: [],
  bannedUntil: 0,
  banCount: 0
};
let clubSchedules = [
  { name: "Fizika", day: "Har chor.", time: "15:00", teacher: "Fizika o'qituvchisi" },
  { name: "Rus tili", day: "Dushanba, Juma", time: "14:30", teacher: "Rus tili o'qituvchisi" },
  { name: "Tarix", day: "Seshanba", time: "15:30", teacher: "Tarix o'qituvchisi" },
  { name: "Ingliz tili", day: "Juma", time: "16:00", teacher: "Ingliz tili o'qituvchisi" },
  { name: "Biologiya", day: "Payshanba", time: "15:00", teacher: "Biologiya o'qituvchisi" },
  { name: "Kimyo", day: "Dushanba", time: "16:30", teacher: "Kimyo o'qituvchisi" },
  { name: "Matematika", day: "Har kuni", time: "14:00", teacher: "Matematika o'qituvchisi" }
];
const telegramNotifications = [];
const issueReports = [
  { id: 1, page: "chat", area: "Chat", title: "Chat xabari yuborilmayapti", priority: "Yuqori", status: "Kutilmoqda", author: "O'qituvchi" },
  { id: 2, page: "attendance", area: "Davomat", title: "Kechqoldi holati yangilanmayapti", priority: "O'rta", status: "Ko'rib chiqildi", author: "Admin" }
];

const students = [
  { name: "Aziza Karimova", grade: "7-A", dues: 0, attendance: "96%", initials: "AK", dorm: true },
  { name: "Bekzod Rahimov", grade: "8-B", dues: 200000, attendance: "91%", initials: "BR", dorm: false },
  { name: "Dilshod Aliyev", grade: "6-A", dues: 150000, attendance: "88%", initials: "DA", dorm: true },
  { name: "Madina Saidova", grade: "9-A", dues: 0, attendance: "98%", initials: "MS", dorm: false },
  { name: "Sardor Umarov", grade: "7-B", dues: 350000, attendance: "84%", initials: "SU", dorm: true }
];

const firstNames = [
  "Ali", "Aziza", "Bekzod", "Madina", "Sardor", "Dilnoza", "Jamshid", "Nodira",
  "Aziz", "Malika", "Shahzoda", "Umid", "Zarina", "Otabek", "Kamola", "Javohir",
  "Diyor", "Laylo", "Muhammad", "Sevara", "Akmal", "Gulnoza", "Temur", "Nigora"
];
const lastNames = [
  "Aliyev", "Karimova", "Rahimov", "Saidova", "Umarov", "Qodirova", "Ergashev",
  "Karimova", "Toshev", "Aliyeva", "Xolmatova", "Rahmonov", "Sobirova", "Nazarov",
  "Ismoilova", "Jalilov", "Husanov", "Sharipova", "Hakimov", "Abdullayeva"
];

const grades = ["5-A","5-B","6-A","6-B","7-A","7-B","8-A","8-B","9-A","9-B","10-A","10-B"];
let selectedGrade = "5-A";
let studentPage = 1;
let studentSearch = "";
let attendanceFilter = "all";
let attendanceStatuses = {};
let attendanceSearch = "";
let financeFilter = "all";

while (students.length < 486) {
  const index = students.length;
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[(index * 7) % lastNames.length];
  students.push({
    name: `${firstName} ${lastName}`,
    grade: grades[index % grades.length],
    dues: index % 11 === 0 ? (150000 + (index % 4) * 100000) : 0,
    attendance: `${84 + (index % 15)}%`,
    initials: `${firstName.charAt(0)}${lastName.charAt(0)}`,
    dorm: index % 3 !== 0
  });
}

const navByRole = {
  manager: [
    ["overview","Umumiy ko'rinish"], ["students","O'quvchilar"], ["attendance","Davomat"],
    ["finance","To'lovlar"], ["dorm","Yotoqxona"], ["meals","Ovqatlanish"],
    ["clubs","To'garaklar"], ["staff","Xodimlar"], ["chat","Muloqot"], ["issues","Xatoliklar"]
  ],
  admin: [
    ["overview","Umumiy ko'rinish"], ["students","O'quvchilar"], ["attendance","Davomat"],
    ["grades","Baholar"], ["finance","To'lovlar"], ["dorm","Yotoqxona"], ["meals","Ovqatlanish"],
    ["teachers","O'qituvchilar"], ["chat","Muloqot"], ["issues","Xatoliklar"]
  ],
  teacher: [
    ["overview","Bosh sahifa"], ["attendance","Davomat"], ["grades","Baholar"],
    ["students","O'quvchilar"], ["chat","Muloqot"], ["clubs","To'garaklar"], ["issues","Xatoliklar"]
  ],
  student: [
    ["overview","Bosh sahifa"], ["grades","Mening baholarim"],
    ["finance","Mening to'lovlarim"], ["dorm","Yotoqxona"], ["meals","Ovqatlanish"],
    ["clubs","To'garaklar"], ["chat","Muloqot"], ["issues","Xatoliklar"]
  ]
};

document.querySelectorAll(".role-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".role-tab").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    currentRole = tab.dataset.role;
    const passwordInput = document.querySelector("#loginPassword");
    passwordInput.value = "";
    const passwordless = currentRole === "teacher" || currentRole === "student";
    passwordInput.disabled = passwordless;
    passwordInput.required = !passwordless;
    passwordInput.placeholder = passwordless ? "Bu rol uchun shart emas" : "••••••••";
    document.querySelector("#togglePassword").disabled = passwordless;
    document.querySelector("#loginError").textContent = "";
  });
});

document.querySelector("#togglePassword").addEventListener("click", () => {
  const input = document.querySelector("#loginPassword");
  input.type = input.type === "password" ? "text" : "password";
});

document.querySelector("#loginForm").onsubmit = event => {
  event.preventDefault();
  const name = document.querySelector("#loginName").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const config = roleConfig[currentRole];

  if (!name) {
    document.querySelector("#loginError").textContent = "Iltimos, ism familiyangizni kiriting.";
    return;
  }

  if (currentRole === "manager" && password !== config.password) {
    document.querySelector("#loginError").textContent = "Manager paroli noto'g'ri.";
    return;
  }
  if (currentRole === "admin" && password !== config.password) {
    document.querySelector("#loginError").textContent = "Admin paroli noto'g'ri.";
    return;
  }

  currentUser = { name, role: currentRole };
  activePage = "overview";
  enterApp();
};

function enterApp() {
  document.querySelector("#loginScreen").classList.add("hidden");
  document.querySelector("#app").classList.remove("hidden");
  const initial = currentUser.name.charAt(0).toUpperCase();
  document.querySelector("#sidebarName").textContent = currentUser.name;
  document.querySelector("#sidebarRole").textContent = roleConfig[currentRole].label;
  document.querySelector("#sidebarAvatar").textContent = initial;
  document.querySelector("#headerAvatar").textContent = initial;
  renderNav();
  renderPage();
}

function renderNav() {
  const nav = document.querySelector("#sideNav");
  nav.innerHTML = navByRole[currentRole].map(([id, label]) =>
    `<button class="nav-item ${id === activePage ? "active" : ""}" data-page="${id}" type="button">
      ${icons[id] || icons.overview}<span>${label}</span>
    </button>`
  ).join("");

  nav.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
      activePage = button.dataset.page;
      renderNav();
      renderPage();
      document.querySelector(".sidebar").classList.remove("open");
    });
  });
}

function renderPage() {
  const pageNames = {
    overview: ["Boshqaruv paneli", "Umumiy ko'rinish"],
    students: ["Ro'yxat", "O'quvchilar"],
    attendance: ["Davomat", "Sinflar bo'yicha"],
    grades: ["Baholar", "Dars natijalari"],
    finance: ["Moliya", "O'quv to'lovlari"],
    staff: ["Kadrlar", "Xodimlar"],
    chat: ["Muloqot", "Xabarlar"],
    issues: ["Xatoliklar", "Texnik muammolar"],
    teachers: ["Xodimlar", "O'qituvchilar"],
    dorm: ["Yotoqxona", "Talabalar"],
    clubs: ["To'garaklar", "Qo'shimcha mashg'ulotlar"],
    meals: ["Ovqatlanish", "Taomnoma"]
  };
  const [eyebrow, title] = pageNames[activePage] || pageNames.overview;
  document.querySelector("#pageEyebrow").textContent = eyebrow;
  document.querySelector("#pageTitle").textContent = title;

  const renderers = {
    overview: renderOverview,
    students: renderStudents,
    attendance: renderAttendance,
    grades: renderGrades,
    finance: renderFinance,
    staff: renderStaff,
    teachers: renderTeachers,
    chat: renderChat,
    issues: renderIssues,
    clubs: renderClubs,
    meals: renderMeals,
    dorm: renderDorm
  };
  document.querySelector("#pageContent").innerHTML = renderers[activePage]();
  bindPageActions();
}

function metricCard(label, value, note, icon, pageLink = "") {
  return `<article class="metric-card${pageLink ? " clickable" : ""}" ${pageLink ? `data-page-link="${pageLink}" role="button" tabindex="0"` : ""}><div class="metric-head"><span>${label}</span><span class="metric-icon">${icon}</span></div><strong>${value}</strong><small>${note}</small></article>`;
}

function renderOverview() {
  const isTeacher = currentRole === "teacher";
  return `
    <div class="metrics-grid">
      ${metricCard("Jami o'quvchilar", String(students.length), "+12 bu oy", "↗", "students")}
      ${metricCard(
        isTeacher ? "Mening sinflarim" : "Xodimlar",
        isTeacher ? String(grades.length) : "21",
        isTeacher ? `${grades.length} ta sinf davomatga ulangan` : "1 manager, 5 admin, 15 o'qituvchi",
        "◎",
        isTeacher ? "attendance" : (currentRole === "admin" ? "teachers" : "staff")
      )}
      ${metricCard("Davomat", "94%", "+2.4% o'tgan hafta", "✓", "attendance")}
      ${metricCard("Kutilayotgan to'lov", "18.6M", "28 ta o'quvchi", "UZS", "finance:due")}
    </div>
    <div class="dashboard-grid">
      <section class="panel">
        <div class="panel-header"><h3>Bugungi davomat</h3><button class="text-button" data-page-link="attendance">Barchasi</button></div>
        <div class="attendance-list">
          ${[
            ["7-A","Aziza Karimova","28 / 30","96%","good"],
            ["8-B","Bekzod Rahimov","25 / 29","91%","warning"],
            ["6-A","Dilshod Aliyev","24 / 27","88%","warning"],
            ["9-A","Madina Saidova","31 / 32","98%","good"]
          ].map(row => `<div class="attendance-row"><div class="class-chip">${row[0]}</div><strong>${row[1]}</strong><span>${row[2]} o'quvchi</span><span class="status ${row[4]}">${row[3]}</span></div>`).join("")}
        </div>
      </section>
      <section class="panel">
        <div class="panel-header"><h3>${isTeacher ? "Dars jadvali" : "Bugungi jadval"}</h3><button class="text-button">SANA</button></div>
        <div class="schedule">
          ${[
            ["08:30","Matematika","7-A · 101-xona"],
            ["10:00","Fizika","8-B · Laboratoriya"],
            ["12:15","Algebra","9-A · 204-xona"],
            ["14:30","Qo'shimcha dars","Matematika to'garagi"]
          ].map(item => `<div class="schedule-item"><span class="schedule-time">${item[0]}</span><div class="schedule-info"><strong>${item[1]}</strong><span>${item[2]}</span></div></div>`).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderStudents() {
  const normalizedSearch = studentSearch.trim().toLowerCase();
  const filteredStudents = normalizedSearch
    ? students.filter(student =>
        student.name.toLowerCase().includes(normalizedSearch) ||
        student.grade.toLowerCase().includes(normalizedSearch)
      )
    : students;
  const pageSize = 20;
  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / pageSize));
  studentPage = Math.min(studentPage, totalPages);
  const start = (studentPage - 1) * pageSize;
  const visibleStudents = filteredStudents.slice(start, start + pageSize);

  return `
    <div class="toolbar">
      <input id="studentSearch" class="search-input" type="search" placeholder="O'quvchi yoki sinf izlash..." value="${studentSearch}">
      <button class="secondary-button">+ O'quvchi qo'shish</button>
    </div>
    <section class="panel">
      <table class="data-table">
        <thead><tr><th>O'quvchi</th><th>Sinf</th><th>Davomat</th><th>Qarz</th><th>Holat</th></tr></thead>
        <tbody>${visibleStudents.map(student => `
          <tr>
            <td><div class="table-avatar"><div class="avatar">${student.initials}</div><strong>${student.name}</strong></div></td>
            <td>${student.grade}</td><td>${student.attendance}</td>
            <td><span class="amount ${student.dues ? "due" : ""}">${student.dues ? student.dues.toLocaleString("uz-UZ") + " so'm" : "To'liq"}</span></td>
            <td><span class="status ${student.dues ? "danger" : "good"}">${student.dues ? "To'lov kerak" : "Faol"}</span></td>
          </tr>`).join("")}</tbody>
      </table>
      <div class="pagination">
        <span>${start + 1}-${Math.min(start + pageSize, filteredStudents.length)} / ${filteredStudents.length} o'quvchi</span>
        <div>
          <button class="pagination-button" data-student-page="${studentPage - 1}" ${studentPage <= 1 ? "disabled" : ""}>←</button>
          <strong>${studentPage} / ${totalPages}</strong>
          <button class="pagination-button" data-student-page="${studentPage + 1}" ${studentPage >= totalPages ? "disabled" : ""}>→</button>
        </div>
      </div>
    </section>`;
}

function renderAttendance() {
  const classSummary = grades.map((grade, gradeIndex) => {
    const classStudents = students.filter(student => student.grade === grade);
    return {
      grade,
      total: classStudents.length,
      present: classStudents.filter((student, index) => {
        const originalIndex = students.indexOf(student);
        if (!attendanceStatuses[originalIndex]) {
          attendanceStatuses[originalIndex] = (originalIndex + gradeIndex) % 9 === 0
            ? "late"
            : (originalIndex + gradeIndex) % 7 === 0
              ? "absent"
              : "present";
        }
        return attendanceStatuses[originalIndex] === "present";
      }).length
    };
  });

  const visibleStudents = students.filter((student, index) => {
    if (!attendanceStatuses[index]) {
      attendanceStatuses[index] = index % 9 === 0 ? "late" : index % 7 === 0 ? "absent" : "present";
    }
    const matchesFilter = attendanceFilter === "all" || attendanceStatuses[index] === attendanceFilter;
    const matchesSearch = !attendanceSearch ||
      student.name.toLowerCase().includes(attendanceSearch) ||
      student.grade.toLowerCase().includes(attendanceSearch);
    return matchesFilter && matchesSearch;
  });

  return `
    <div class="attendance-class-grid">
      ${classSummary.map(item => `
        <button class="attendance-class-card ${attendanceSearch === item.grade.toLowerCase() ? "active" : ""}" data-attendance-class="${item.grade}" type="button">
          <strong>${item.grade}</strong>
          <span>${item.present} keldi · ${item.total} o'quvchi</span>
        </button>
      `).join("")}
    </div>
    <div class="toolbar attendance-toolbar">
      <input id="attendanceSearch" class="search-input" type="search" placeholder="Sinf yoki o'quvchi" value="${attendanceSearch}">
      <div class="attendance-filters">
        <button class="attendance-filter ${attendanceFilter === "all" ? "active" : ""}" data-attendance-filter="all" type="button">Barchasi</button>
        <button class="attendance-filter present ${attendanceFilter === "present" ? "active" : ""}" data-attendance-filter="present" type="button">Keldi</button>
        <button class="attendance-filter absent ${attendanceFilter === "absent" ? "active" : ""}" data-attendance-filter="absent" type="button">Kelmadi</button>
        <button class="attendance-filter late ${attendanceFilter === "late" ? "active" : ""}" data-attendance-filter="late" type="button">Kechqoldi</button>
      </div>
    </div>
    <section class="panel">
      <table class="data-table">
        <thead><tr><th>O'quvchi</th><th>Sinf</th><th>Davomat holati</th><th>Belgilar</th></tr></thead>
        <tbody>
          ${visibleStudents.map(student => {
            const index = students.indexOf(student);
            const status = attendanceStatuses[index] || "present";
            const labels = { present: "Keldi", absent: "Kelmadi", late: "Kechqoldi" };
            return `<tr data-attendance-row="${index}">
              <td><div class="table-avatar"><div class="avatar">${student.initials}</div><strong>${student.name}</strong></div></td>
              <td>${student.grade}</td>
              <td><span class="status attendance-status ${status}">${labels[status]}</span></td>
              <td>
                <div class="attendance-actions">
                  <button class="attendance-mark present ${status === "present" ? "selected" : ""}" data-attendance-status="present" data-student-index="${index}" type="button">Keldi</button>
                  <button class="attendance-mark absent ${status === "absent" ? "selected" : ""}" data-attendance-status="absent" data-student-index="${index}" type="button">Kelmadi</button>
                  <button class="attendance-mark late ${status === "late" ? "selected" : ""}" data-attendance-status="late" data-student-index="${index}" type="button">Kechqoldi</button>
                </div>
              </td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    </section>`;
}

function renderGrades() {
  const selectedStudents = students.filter(student => student.grade === selectedGrade).slice(0, 20);
  return `
    <div class="attendance-class-grid grade-class-grid">
      ${grades.map(grade => {
        const count = students.filter(student => student.grade === grade).length;
        return `<button class="attendance-class-card grade-class-card ${selectedGrade === grade ? "active" : ""}" data-grade-class="${grade}" type="button">
          <strong>${grade}</strong>
          <span>${count} o'quvchi</span>
        </button>`;
      }).join("")}
    </div>
    <div class="toolbar">
      <div><strong>${selectedGrade} sinfi baholari</strong><p class="toolbar-note">Sinfdagi o'quvchilar natijalari</p></div>
      <button id="addGradeButton" class="secondary-button">+ Baho qo'yish</button>
    </div>
    <section class="panel">
      <table class="data-table">
        <thead><tr><th>O'quvchi</th><th>Fan</th><th>O'rtacha baho</th><th>Holat</th></tr></thead>
        <tbody>${selectedStudents.map((student,index) => {
          const subject = ["Matematika","Fizika","Ingliz tili","Tarix","Biologiya","Kimyo"][index % 6];
          const score = 3 + ((students.indexOf(student) % 3));
          return `<tr>
            <td><div class="table-avatar"><div class="avatar">${student.initials}</div><strong>${student.name}</strong></div></td>
            <td>${subject}</td>
            <td><strong>${score}</strong> / 5</td>
            <td><span class="status ${score >= 4 ? "good" : score === 3 ? "warning" : "danger"}">${score >= 4 ? "A'lo" : score === 3 ? "Yaxshi" : "Past"}</span></td>
          </tr>`;
        }).join("")}</tbody>
      </table>
    </section>
    <div class="notice">Baho qo'yilgach o'quvchi o'z natijasini shaxsiy kabinetida ko'radi.</div>`;
}

function renderFinance() {
  const filteredStudents = students.filter(student =>
    financeFilter === "all" ||
    (financeFilter === "due" && student.dues > 0) ||
    (financeFilter === "paid" && student.dues === 0)
  );
  if (currentRole === "student") {
    return `
      <div class="metrics-grid">
        ${metricCard("Oylik narx", "1.200.000", "har oy", "UZS")}
        ${metricCard("Yotoqxona", "1.500.000", "oyiga", "UZS")}
        ${metricCard("To'langan", "1.200.000", "joriy oy", "✓")}
        ${metricCard("Qarz", "0", "qarz yo'q", "UZS")}
      </div>
      <section class="panel" style="margin-top:16px">
        <div class="panel-header"><h3>To'lov ma'lumotlari</h3><button class="text-button">Hisobot</button></div>
        <table class="data-table">
          <thead><tr><th>Davr</th><th>Oylik narx</th><th>Yotoqxona</th><th>To'langan summa</th><th>Qarz</th></tr></thead>
          <tbody><tr><td><strong>Bu oy</strong></td><td>1 200 000 so'm</td><td>1 500 000 so'm</td><td>1 200 000 so'm</td><td><span class="amount">0</span></td></tr></tbody>
        </table>
      </section>`;
  }
  return `
    <div class="metrics-grid">
      ${metricCard("Oylik narx", "1.200.000", "har oy", "UZS")}
      ${metricCard("Yotoqxona", "1.500.000", "oyiga", "UZS")}
      ${metricCard("Yigilgan", "39.4M", "joriy oy", "↗")}
      ${metricCard("Qarz", "18.6M", "28 ta o'quvchi", "!")}
    </div>
    <div class="toolbar">
      <div class="attendance-filters finance-filters">
        <button class="attendance-filter ${financeFilter === "all" ? "active" : ""}" data-finance-filter="all" type="button">Barchasi</button>
        <button class="attendance-filter absent ${financeFilter === "due" ? "active" : ""}" data-finance-filter="due" type="button">Qarzdorlar</button>
        <button class="attendance-filter present ${financeFilter === "paid" ? "active" : ""}" data-finance-filter="paid" type="button">Qarzi yo'q</button>
      </div>
      <span class="issue-count">${filteredStudents.length} ta o'quvchi</span>
    </div>
    <section class="panel" style="margin-top:16px">
      <div class="panel-header"><h3>To'lov holati</h3><button class="text-button">Hisobot</button></div>
      <table class="data-table"><thead><tr><th>O'quvchi</th><th>Oy</th><th>Summa</th><th>Qarz</th><th>Holat</th></tr></thead>
      <tbody>${filteredStudents.map((student,index) => `
        <tr class="finance-row" data-student-index="${students.indexOf(student)}" tabindex="0">
          <td><div class="table-avatar"><div class="avatar">${student.initials}</div><strong>${student.name}</strong></div></td>
          <td>12</td><td>1 200 000 so'm</td>
          <td><span class="amount ${student.dues ? "due" : ""}">${student.dues ? student.dues.toLocaleString("uz-UZ") + " so'm" : "0"}</span></td>
          <td><span class="status ${student.dues ? "danger" : "good"}">${student.dues ? "To'lov kerak" : "To'langan"}</span></td>
        </tr>`).join("")}</tbody></table>
    </section>`;
}

function renderStaff() {
  const teachers = Array.from({length: 15}, (_, index) => `${firstNames[(index + 3) % firstNames.length]} ${lastNames[(index * 5 + 4) % lastNames.length]}`);
  return `
    <div class="toolbar"><input class="search-input" type="search" placeholder="Xodim izlash"><button class="secondary-button">+ Xodim qo'shish</button></div>
    <section class="panel"><table class="data-table"><thead><tr><th>Ism familiya</th><th>Lavozim</th><th>Chegara</th><th>Holat</th></tr></thead>
    <tbody>
      <tr><td><strong>Sardor Abdullayev</strong></td><td>Manager</td><td>1 / 1</td><td><span class="status good">Faol</span></td></tr>
      ${["Dilnoza Qodirova","Jamshid Ergashev","Nodira Karimova","Azizbek Toshev","Madina Aliyeva"].map((name,index) => `<tr><td><strong>${name}</strong></td><td>Admin</td><td>${index+1} / 5</td><td><span class="status good">Faol</span></td></tr>`).join("")}
      ${teachers.map((name,index) => `<tr><td><strong>${name}</strong></td><td>O'qituvchi</td><td>${index+1} / 15</td><td><span class="status good">Faol</span></td></tr>`).join("")}
    </tbody></table></section>`;
}

function renderTeachers() {
  const teachers = Array.from({length: 15}, (_, index) => ({
    name: `${firstNames[(index + 3) % firstNames.length]} ${lastNames[(index * 5 + 4) % lastNames.length]}`,
    subject: ["Matematika","Fizika","Ingliz tili","Tarix","Biologiya","Kimyo","Rus tili"][index % 7]
  }));

  return `
    <div class="toolbar">
      <input id="teacherSearch" class="search-input" type="search" placeholder="O'qituvchi yoki fan izlash">
      <button class="secondary-button">+ O'qituvchi qo'shish</button>
    </div>
    <section class="panel">
      <table class="data-table">
        <thead><tr><th>O'qituvchi</th><th>Fan</th><th>Sinflar</th><th>Holat</th><th>Muloqot</th></tr></thead>
        <tbody>${teachers.map((teacher,index) => `
          <tr>
            <td><div class="table-avatar"><div class="avatar">${teacher.name.charAt(0)}${teacher.name.split(" ")[1]?.charAt(0) || ""}</div><strong>${teacher.name}</strong></div></td>
            <td>${teacher.subject}</td>
            <td>${3 + (index % 4)} ta sinf</td>
            <td><span class="status good">Faol</span></td>
            <td><button class="text-button teacher-chat-button" data-teacher-name="${teacher.name}" type="button">Chatga o'tish →</button></td>
          </tr>`).join("")}</tbody>
      </table>
    </section>`;
}

function renderChat() {
  if (activeChat === "bot") {
    if (!chatHistory["bot"]) {
      chatHistory["bot"] = [
        { text: "Botga to'garak jadvali yuborilgan.", mine: false, time: "Hozir" }
      ];
    }
    const isBanned = botChatState.bannedUntil > Date.now();
    const remainingMinutes = isBanned ? Math.max(1, Math.ceil((botChatState.bannedUntil - Date.now()) / 60000)) : 0;
    return `<div class="chat-layout bot-chat-layout">
      <aside class="chat-list">
        <div class="chat-list-head">Botlar</div>
        <button class="chat-person active" type="button">
          <div class="avatar">B</div>
          <div><strong>Maktab boti</strong><span>Faol bot</span></div>
        </button>
      </aside>
      <section class="chat-main">
        <div class="chat-header">Maktab boti</div>
        ${isBanned ? `<div class="bot-banned"><strong>Chat band qilindi</strong><span>Qayta yozish imkoniyati ${remainingMinutes} daqiqadan so'ng ochiladi.</span></div>` : `
          <div class="messages">${chatHistory["bot"].map(message => `<div class="message ${message.mine ? "mine" : ""}">${message.text.replace(/\n/g,"<br>")}<span class="message-time">${message.time}</span></div>`).join("")}</div>
          <div class="chat-input"><input id="botChatInput" type="text" placeholder="Botga savol yozing..."><button class="chat-send" type="button">→</button></div>
        `}
      </section>
    </div>`;
  }

  const chatContacts = currentRole === "manager"
    ? [["admin","Admin"],["teachers","O'qituvchilar"],["students","O'quvchilar"],["manager","Manager"]]
    : currentRole === "admin"
      ? [["manager","Manager"],["teachers","O'qituvchilar"],["students","O'quvchilar"],["admin","Admin"]]
      : currentRole === "teacher"
        ? [["manager","Manager"],["admin","Admin"],["students","O'quvchilar"],["teachers","Boshqa o'qituvchilar"]]
        : [["manager","Manager"],["admin","Admin"],["teachers","O'qituvchilar"],["students","Sinfdoshlar"]];

  if (!activeChat || !chatContacts.some(([id]) => id === activeChat)) {
    activeChat = chatContacts[0][0];
  }
  const activeContact = chatContacts.find(([id]) => id === activeChat);
  const headerName = activeContact ? activeContact[1] : "Muloqot";
  const initials = activeContact ? activeContact[1].charAt(0).toUpperCase() : "C";
  const historyKey = `${currentRole}:${activeChat}`;
  if (!chatHistory[historyKey]) {
    chatHistory[historyKey] = [
      { text: `${headerName} bilan chat ochildi.`, mine: false, time: "09:28" },
      { text: "Bugungi savolingiz yoki vazifangizni yozishingiz mumkin.", mine: false, time: "09:31" }
    ];
  }

  return `<div class="chat-layout">
    <aside class="chat-list">
      <div class="chat-list-head">Muloqotlar</div>
      ${chatContacts.map((chat,index) => `
        <button class="chat-person ${chat[0] === activeChat ? "active" : ""}" data-chat="${chat[0]}" type="button"><div class="avatar">${chat[1].charAt(0)}</div><div><strong>${chat[1]}</strong><span>${chat[0] === activeChat ? "Faol chat" : "Xabar yuborish"}</span></div></button>`).join("")}
    </aside>
    <section class="chat-main">
      <div class="chat-header">${headerName}</div>
      <div class="messages">${chatHistory[historyKey].map(message => `<div class="message ${message.mine ? "mine" : ""}">${message.text}<span class="message-time">${message.time}</span></div>`).join("")}</div>
      <div class="chat-input"><input type="text" placeholder="Xabar yozing..."><button class="chat-send" type="button">→</button></div>
    </section>
  </div>`;
}

function renderClubs() {
  const editable = currentRole === "admin";
  const cards = clubSchedules.map((club,index) => `<article class="club-card">
    <div class="club-card-head">
      <h4>${club.name}</h4>
      <span class="status good">${index === 6 ? "24 o'quvchi" : "18 o'quvchi"}</span>
    </div>
    ${editable ? `
      <div class="club-schedule-form">
        <label>Kun<input class="club-day" data-club-index="${index}" value="${club.day}"></label>
        <label>Vaqt<input class="club-time" data-club-index="${index}" type="time" value="${club.time}"></label>
      </div>
      <button class="secondary-button club-send-button" data-club-index="${index}" type="button">Botga yuborish</button>
    ` : `<div class="notice club-time-notice" style="margin:12px 0 0;padding:10px">${club.day} · ${club.time}</div>`}
  </article>`).join("");

  const notificationLog = telegramNotifications.slice(0, 5).map(item => `
    <div class="telegram-log-item">
      <span class="telegram-status">Yuborildi</span>
      <strong>${item.club} · ${item.day} · ${item.time}</strong>
      <small>${item.teacher}</small>
    </div>`).join("");

  return `
    ${editable ? `<div class="toolbar"><div><strong>To‘garak jadvalini tahrirlash</strong><p class="toolbar-note">Telegram boti jadvalni o‘qituvchi hisobiga yuboradi</p></div><button id="saveClubSchedule" class="secondary-button">Jadvalni saqlash va yuborish</button></div>` : ""}
    ${editable || currentRole === "manager" ? `<div class="clubs-grid">${cards}</div>` : `<div class="clubs-grid">${cards}</div>`}
    ${currentRole === "manager" || currentRole === "admin" || currentRole === "teacher" ? `
      <section class="panel telegram-panel">
        <div class="panel-header"><h3>Telegram bot xabarlari</h3><span class="issue-count">Avtomatik</span></div>
        <div class="telegram-log">${notificationLog || `<div class="telegram-empty">Hali yangi jadval xabari yuborilmadi.</div>`}</div>
      </section>
    ` : ""}
  `;
}

function renderMeals() {
  return `<div class="meal-grid">
    <article class="meal-card"><span>08:00 · ertalabki</span><h4>Yengil nonushta</h4><p>Tuxum, jo'xori, non, choy va meva.</p></article>
    <article class="meal-card"><span>12:30 · tushlik</span><h4>Tushlik</h4><p>Shurva, guruchli taom, salat va ichimlik.</p></article>
    <article class="meal-card"><span>18:00 · kechki</span><h4>Kechki ovqat</h4><p>Issiq taom, sabzavotlar, non va qaymoq.</p></article>
  </div><div class="notice">Uyga ketadigan o'quvchilar ertalab va tushlik ovqatlanadi. Yotoqxona o'quvchilariga 3 mahal ovqat beriladi.</div>`;
}

function renderIssues() {
  const pageOptions = [
    ["overview","Umumiy ko'rinish"], ["students","O'quvchilar"], ["attendance","Davomat"],
    ["grades","Baholar"], ["finance","To'lovlar"], ["dorm","Yotoqxona"],
    ["meals","Ovqatlanish"], ["clubs","To'garaklar"], ["chat","Muloqot"], ["staff","Xodimlar"]
  ];
  return `
    <div class="issues-layout">
      <section class="panel issue-form-panel">
        <div class="panel-header"><h3>Yangi xatolik yuborish</h3></div>
        <form id="issueForm" class="issue-form">
          <label for="issuePage">Muammo joylashgan bo'lim</label>
          <select id="issuePage" required>
            <option value="">Bo'limni tanlang</option>
            ${pageOptions.map(([id,label]) => `<option value="${id}" data-label="${label}">${label}</option>`).join("")}
          </select>
          <label for="issueTitle">Xatolik nomi</label>
          <input id="issueTitle" type="text" placeholder="Masalan: baho saqlanmadi" required>
          <label for="issueDescription">Xatolik tavsifi</label>
          <textarea id="issueDescription" rows="4" placeholder="Nima bo'ldi, qanday harakat qildingiz..." required></textarea>
          <label for="issuePriority">Muhimlik darajasi</label>
          <select id="issuePriority" required>
            <option>Oddiy</option>
            <option>O'rta</option>
            <option>Yuqori</option>
          </select>
          <button class="primary-button" type="submit">Xatolikni yuborish <span>→</span></button>
        </form>
      </section>

      <section class="panel issues-list-panel">
        <div class="panel-header"><h3>Xatoliklar ro'yxati</h3><span class="issue-count">${issueReports.length} ta</span></div>
        <div class="issues-list">
          ${issueReports.map(issue => `
            <article class="issue-card">
              <div class="issue-card-head">
                <span class="status ${issue.priority === "Yuqori" ? "danger" : issue.priority === "O'rta" ? "warning" : "good"}">${issue.priority}</span>
                <span class="issue-status">${issue.status}</span>
              </div>
              <h4>${issue.title}</h4>
              <p>${issue.area} · ${issue.author}</p>
              <button class="text-button issue-open-button" data-target-page="${issue.page}" type="button">Muammo joyiga o'tish →</button>
            </article>
          `).join("")}
        </div>
      </section>
    </div>`;
}

function renderDorm() {
  return `<div class="metrics-grid">${metricCard("Yotoqxona joylari","42","8 ta bo'sh joy","⌂")}${metricCard("Band","34","1.500.000 so'm / oy","UZS")}${metricCard("Sport zal","Ochiq","08:00 — 20:00","◆")}${metricCard("Ovqat","3 mahal","Yotoqxona o'quvchilari","☕")}</div>`;
}

function bindPageActions() {
  document.querySelectorAll("[data-finance-filter]").forEach(button => {
    button.addEventListener("click", () => {
      financeFilter = button.dataset.financeFilter;
      renderPage();
    });
  });

  const openFinanceDetails = row => {
    const student = students[Number(row.dataset.studentIndex)];
    if (!student) return;
    const oldModal = document.querySelector(".student-detail-modal");
    if (oldModal) oldModal.remove();
    document.body.insertAdjacentHTML("beforeend", `
      <div class="student-detail-modal" role="dialog" aria-modal="true">
        <div class="student-detail-backdrop"></div>
        <section class="student-detail-card">
          <div class="student-detail-header">
            <div class="table-avatar"><div class="avatar">${student.initials}</div><div><span>O'quvchi ma'lumoti</span><h3>${student.name}</h3></div></div>
            <button class="student-detail-close" type="button">×</button>
          </div>
          <div class="student-detail-grid">
            <div><span>Sinf</span><strong>${student.grade}</strong></div>
            <div><span>Davomat</span><strong>${student.attendance}</strong></div>
            <div><span>Yotoqxona</span><strong class="${student.dorm ? "dorm-yes" : "dorm-no"}">${student.dorm ? "Qoladi" : "Uyga ketadi"}</strong></div>
            <div><span>Ovqatlanish</span><strong>${student.dorm ? "3 mahal" : "Ertalab va tushlik"}</strong></div>
            <div><span>Oylik to'lov</span><strong>1 200 000 so'm</strong></div>
            <div><span>Qarz</span><strong class="${student.dues ? "amount due" : ""}">${student.dues ? student.dues.toLocaleString("uz-UZ") + " so'm" : "Yo'q"}</strong></div>
          </div>
          <button class="primary-button student-detail-close-main" type="button">Yopish</button>
        </section>
      </div>`);
    const closeModal = () => document.querySelector(".student-detail-modal")?.remove();
    document.querySelector(".student-detail-close").addEventListener("click", closeModal);
    document.querySelector(".student-detail-close-main").addEventListener("click", closeModal);
    document.querySelector(".student-detail-backdrop").addEventListener("click", closeModal);
  };

  document.querySelectorAll(".finance-row").forEach(row => {
    row.addEventListener("click", () => openFinanceDetails(row));
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") openFinanceDetails(row);
    });
  });

  const teacherSearch = document.querySelector("#teacherSearch");
  if (teacherSearch) {
    teacherSearch.addEventListener("input", event => {
      const search = event.target.value.trim().toLowerCase();
      document.querySelectorAll("#pageContent tbody tr").forEach(row => {
        row.hidden = search && !row.textContent.toLowerCase().includes(search);
      });
    });
  }

  document.querySelectorAll(".teacher-chat-button").forEach(button => {
    button.addEventListener("click", () => {
      activeChat = "teachers";
      activePage = "chat";
      renderNav();
      renderPage();
    });
  });

  document.querySelectorAll("[data-grade-class]").forEach(button => {
    button.addEventListener("click", () => {
      selectedGrade = button.dataset.gradeClass;
      renderPage();
    });
  });

  document.querySelectorAll("[data-attendance-class]").forEach(button => {
    button.addEventListener("click", () => {
      attendanceSearch = button.dataset.attendanceClass.toLowerCase();
      renderPage();
    });
  });

  document.querySelectorAll(".club-send-button").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.clubIndex);
      const club = clubSchedules[index];
      const dayInput = document.querySelector(`.club-day[data-club-index="${index}"]`);
      const timeInput = document.querySelector(`.club-time[data-club-index="${index}"]`);
      club.day = dayInput?.value.trim() || club.day;
      club.time = timeInput?.value || club.time;
      telegramNotifications.unshift({
        club: club.name,
        day: club.day,
        time: club.time,
        teacher: club.teacher
      });
      activePage = "chat";
      activeChat = "bot";
      chatHistory["bot"] = [
        { text: `Botga to'garak jadvali yuborildi: ${club.name}.`, mine: false, time: "Hozir" },
        { text: `${club.day} · ${club.time}\n${club.teacher}ga xabar tayyorlandi.`, mine: false, time: "Hozir" }
      ];
      renderNav();
      renderPage();
    });
  });

  const saveClubSchedule = document.querySelector("#saveClubSchedule");
  if (saveClubSchedule) {
    saveClubSchedule.addEventListener("click", () => {
      document.querySelectorAll(".club-day").forEach(input => {
        const index = Number(input.dataset.clubIndex);
        clubSchedules[index].day = input.value.trim() || clubSchedules[index].day;
      });
      document.querySelectorAll(".club-time").forEach(input => {
        const index = Number(input.dataset.clubIndex);
        clubSchedules[index].time = input.value || clubSchedules[index].time;
        telegramNotifications.unshift({
          club: clubSchedules[index].name,
          day: clubSchedules[index].day,
          time: clubSchedules[index].time,
          teacher: clubSchedules[index].teacher
        });
      });
      alert("Jadval saqlandi. Telegram boti 7 ta o'qituvchiga xabar yubordi.");
      renderPage();
    });
  }

  const issueForm = document.querySelector("#issueForm");
  if (issueForm) {
    issueForm.addEventListener("submit", event => {
      event.preventDefault();
      const pageSelect = document.querySelector("#issuePage");
      const title = document.querySelector("#issueTitle").value.trim();
      const description = document.querySelector("#issueDescription").value.trim();
      const priority = document.querySelector("#issuePriority").value;
      if (!pageSelect.value || !title || !description) return;
      const selectedOption = pageSelect.options[pageSelect.selectedIndex];
      issueReports.unshift({
        id: Date.now(),
        page: pageSelect.value,
        area: selectedOption.dataset.label,
        title,
        priority,
        status: "Yangi",
        author: roleConfig[currentRole].label
      });
      renderPage();
    });
  }

  document.querySelectorAll(".issue-open-button").forEach(button => {
    button.addEventListener("click", () => {
      const target = button.dataset.targetPage;
      if (navByRole[currentRole].some(([id]) => id === target)) {
        activePage = target;
        renderNav();
        renderPage();
      }
    });
  });

  document.querySelectorAll("[data-chat]").forEach(button => {
    button.addEventListener("click", () => {
      activeChat = button.dataset.chat;
      renderPage();
    });
  });

  const attendanceSearchInput = document.querySelector("#attendanceSearch");
  if (attendanceSearchInput) {
    attendanceSearchInput.addEventListener("input", event => {
      attendanceSearch = event.target.value.trim().toLowerCase();
      renderPage();
      const nextInput = document.querySelector("#attendanceSearch");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
      }
    });
  }

  document.querySelectorAll("[data-attendance-filter]").forEach(button => {
    button.addEventListener("click", () => {
      attendanceFilter = button.dataset.attendanceFilter;
      renderPage();
    });
  });

  document.querySelectorAll("[data-attendance-status]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.studentIndex);
      attendanceStatuses[index] = button.dataset.attendanceStatus;
      renderPage();
    });
  });

  const addGradeButton = document.querySelector("#addGradeButton");
  if (addGradeButton) {
    addGradeButton.addEventListener("click", () => {
      const selectedClass = selectedGrade;
      const studentName = prompt(`${selectedClass} sinfidagi o'quvchi ismini kiriting:`);
      if (!studentName) return;
      const grade = prompt("Bahoni kiriting (1-5):");
      if (!/^[1-5]$/.test(grade || "")) {
        alert("Iltimos, 1 dan 5 gacha baho kiriting.");
        return;
      }
      alert(`${studentName} uchun ${grade} baho qo'yildi.`);
    });
  }

  const studentSearchInput = document.querySelector("#studentSearch");
  if (studentSearchInput) {
    studentSearchInput.addEventListener("input", event => {
      studentSearch = event.target.value;
      studentPage = 1;
      renderPage();
      const nextInput = document.querySelector("#studentSearch");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
      }
    });
  }

  document.querySelectorAll("[data-student-page]").forEach(button => {
    button.addEventListener("click", () => {
      const page = Number(button.dataset.studentPage);
      if (!Number.isFinite(page) || page < 1) return;
      studentPage = page;
      renderPage();
    });
  });

  document.querySelectorAll("[data-page-link]").forEach(button => {
    const openLinkedPage = () => {
      const [targetPage, targetFilter] = button.dataset.pageLink.split(":");
      activePage = targetPage;
      if (targetPage === "finance" && targetFilter) {
        financeFilter = targetFilter;
      }
      renderNav();
      renderPage();
    };
    button.addEventListener("click", openLinkedPage);
    button.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLinkedPage();
      }
    });
  });
  const chatSend = document.querySelector(".chat-send");
  if (chatSend) {
    const chatInput = document.querySelector(".chat-input input");
    if (chatInput) {
      chatInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
          event.preventDefault();
          chatSend.click();
        }
      });
    }
    chatSend.addEventListener("click", () => {
      const input = document.querySelector(".chat-input input");
      if (!input.value.trim()) return;
      const messages = document.querySelector(".messages");
      if (activeChat === "bot" || activePage === "chat" && input.id === "botChatInput") {
        const text = input.value.replace(/[<>&]/g, "");
        chatHistory["bot"].push({ text, mine: true, time: "Hozir" });
        messages.insertAdjacentHTML("beforeend", `<div class="message mine">${text}<span class="message-time">Hozir</span></div>`);
        const lowerText = text.toLowerCase();
        const normalizedText = lowerText.trim();
        const isRepeated = botChatState.userMessages.filter(item => item === normalizedText).length > 0;
        const isLinkSpam = /https?:\/\/|www\./i.test(normalizedText) || /t\.me\//i.test(normalizedText);
        const isArithmetic = /\b\d+\s*[+\-*/]\s*\d+\b/.test(normalizedText);

        if (isRepeated || isLinkSpam) {
          botChatState.userMessages.push(normalizedText);
          botChatState.banCount += 1;
          const banMinutes = botChatState.banCount >= 2 ? 5 : 1;
          botChatState.bannedUntil = Date.now() + banMinutes * 60000;
          setTimeout(() => renderPage(), banMinutes * 60000);
          renderPage();
          return;
        }

        botChatState.userMessages.push(normalizedText);
        let botAnswer = "Savolingiz qabul qilindi.";
        if (/15\s*-\s*5|uyga vazifa|uy vazifa|uyga vazifaga/.test(lowerText)) {
          botAnswer = "Men uyga vazifaga yordam bermiman.";
        } else if (/dars|jadval|to'garak|togarak/.test(lowerText)) {
          botAnswer = "To'garak jadvalini Maktab panelining To'garaklar bo'limidan ko'rishingiz mumkin.";
        } else if (isArithmetic) {
          botAnswer = "Men bu savolga javob berolmiman.";
        }
        if (!botChatState.sentResponses.includes(botAnswer)) {
          botChatState.sentResponses.push(botAnswer);
          setTimeout(() => {
            chatHistory["bot"].push({ text: botAnswer, mine: false, time: "Hozir" });
            if (document.querySelector(".messages")) {
              document.querySelector(".messages").insertAdjacentHTML("beforeend", `<div class="message">${botAnswer}<span class="message-time">Hozir</span></div>`);
              document.querySelector(".messages").scrollTop = document.querySelector(".messages").scrollHeight;
            }
          }, 500);
        }
        input.value = "";
        messages.scrollTop = messages.scrollHeight;
        return;
      }
      const historyKey = `${currentRole}:${activeChat}`;
      chatHistory[historyKey].push({
        text: input.value.replace(/[<>&]/g, ""),
        mine: true,
        time: "Hozir"
      });
      messages.insertAdjacentHTML("beforeend", `<div class="message mine">${chatHistory[historyKey].at(-1).text}<span class="message-time">Hozir</span></div>`);
      const sentText = chatHistory[historyKey].at(-1).text.toLowerCase();
      if (/15\s*-\s*5|uyga vazifa|uy vazifa|uyga vazifaga/.test(sentText)) {
        setTimeout(() => {
          chatHistory[historyKey].push({
            text: "Men uyga vazifaga yordam bermiman.",
            mine: false,
            time: "Hozir"
          });
          const currentMessages = document.querySelector(".messages");
          if (currentMessages) {
            currentMessages.insertAdjacentHTML("beforeend", `<div class="message">Men uyga vazifaga yordam bermiman.<span class="message-time">Hozir</span></div>`);
            currentMessages.scrollTop = currentMessages.scrollHeight;
          }
        }, 500);
      }
      input.value = "";
      messages.scrollTop = messages.scrollHeight;
    });
  }
}

document.querySelector("#logoutButton").addEventListener("click", () => {
  currentUser = null;
  document.querySelector("#app").classList.add("hidden");
  document.querySelector("#loginScreen").classList.remove("hidden");
  document.querySelector("#loginPassword").value = "";
  document.querySelector("#loginName").value = "";
});

document.querySelector("#menuButton").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

document.querySelector("#chatTopButton").addEventListener("click", () => {
  activePage = "chat";
  renderNav();
  renderPage();
});
