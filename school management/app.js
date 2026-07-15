/**
 * INNOXEL Student Hub - Application Controller (SPA)
 * Core Logic, Dynamic View Routing, Animations, Interactive Widgets & AI Assistant
 */

// =========================================================================
// 1. APPLICATION STATE
// =========================================================================
const AppState = {
  user: {
    name: "Alexander Vance",
    rollNumber: "INX-2026-89",
    class: "Class 12-A",
    division: "Alpha Division",
    rank: 4,
    points: 1240,
    attendance: 92.5
  },
  activeView: "home", // current active view/tab
  sidebarCollapsed: false,
  selectedCalendarMonth: 5, // June (0-indexed)
  selectedCalendarYear: 2026,
  notifications: [
    { id: 1, text: "Maths Practice Module 4 has been marked.", time: "10 mins ago", type: "success", unread: true },
    { id: 2, text: "Weekly Physics Test starts tomorrow at 09:00 AM.", time: "2 hours ago", type: "warning", unread: true },
    { id: 3, text: "Principal announced Winter Project submissions.", time: "1 day ago", type: "info", unread: false }
  ],
  leaves: [
    { id: 1, type: "Medical", from: "2026-05-10", to: "2026-05-12", status: "Approved" }
  ],
  tasks: [
    { id: "task-1", title: "Chemistry Assignment", desc: "Submit polymer notes", status: "todo" },
    { id: "task-2", title: "Maths Integration", desc: "Practice exercises 4.5", status: "inprogress" },
    { id: "task-3", title: "Physics Lab File", desc: "Complete prism experiment write-up", status: "done" }
  ],
  gameState: {
    isPlaying: false,
    score: 0,
    timer: 30,
    timerInterval: null,
    currentQuestion: null,
    correctAnswer: null
  },
  activeSchedulesTab: "exams", // default sub-tab: exams, class-timetable, event-calendar
  examsData: [
    {
      id: "exam-1",
      name: "Calculus Practical Examination",
      type: "Practical Exam",
      subject: "Mathematics",
      date: "2026-06-11",
      time: "09:00 AM",
      duration: "2 Hours",
      teacher: "Mrs. Rose Vance",
      mode: "Practical Lab",
      status: "Upcoming",
      priority: "High",
      difficulty: "Hard",
      prepProgress: 78,
      classroom: "Physics Lab B",
      hall: "Hall C",
      floor: "2nd Floor",
      invigilator: "Dr. Catherine Halsey",
      instructions: [
        "Bring your own scientific calculators and formula handbooks.",
        "Ensure all project folders and files are printed and bound.",
        "Mobile phones and wearable devices are strictly prohibited."
      ],
      materials: "Graph sheets, scientific calculator, geometry compass",
      dressCode: "Standard school uniforms with white lab coats.",
      reportingTime: "08:30 AM",
      lateEntry: "No student will be allowed after 09:15 AM.",
      marks: "50 Marks",
      passCriteria: "Min 20 Marks to pass.",
      notes: "This practical makes up 25% of your final semester valuation sheets."
    },
    {
      id: "exam-2",
      name: "Electromagnetic Flux Test",
      type: "Weekly Assessment",
      subject: "Physics",
      date: "2026-06-13",
      time: "10:15 AM",
      duration: "1.5 Hours",
      teacher: "Dr. Catherine Halsey",
      mode: "Written Paper",
      status: "Upcoming",
      priority: "High",
      difficulty: "Medium",
      prepProgress: 65,
      classroom: "Lecture Room 102",
      hall: "Main Block",
      floor: "Ground Floor",
      invigilator: "Prof. Charles Xavier",
      instructions: [
        "Bring blue/black ballpoint pens. Ink pens are not permitted.",
        "All calculations must be shown clearly on the scratch paper provided."
      ],
      materials: "Pens, pencil, standard non-programmable calculator",
      dressCode: "Formal Friday Dress code.",
      reportingTime: "09:50 AM",
      lateEntry: "Late entry allowed up to 10 mins.",
      marks: "40 Marks",
      passCriteria: "Min 16 Marks to pass.",
      notes: "Review Solenoid formula pages in class diary notes."
    },
    {
      id: "exam-3",
      name: "Polymers Chemistry Exam",
      type: "Unit Test",
      subject: "Chemistry",
      date: "2026-06-18",
      time: "01:00 PM",
      duration: "1 Hour",
      teacher: "Dr. Bruce Banner",
      mode: "Written Paper",
      status: "Upcoming",
      priority: "Medium",
      difficulty: "Medium",
      prepProgress: 88,
      classroom: "Chemistry Lecture Hall",
      hall: "Science Block",
      floor: "1st Floor",
      invigilator: "Mr. Alan Turing",
      instructions: [
        "Periodic tables will be provided on the desk templates."
      ],
      materials: "Pens, pencil, standard drawing rules",
      dressCode: "Regular school uniform.",
      reportingTime: "12:45 PM",
      lateEntry: "No late entry allowed.",
      marks: "30 Marks",
      passCriteria: "Min 12 Marks to pass.",
      notes: "Focus on vulcanization equations and chain formations."
    },
    {
      id: "exam-4",
      name: "Advanced SQL Queries Test",
      type: "Weekly Assessment",
      subject: "Computer Science",
      date: "2026-06-23",
      time: "11:30 AM",
      duration: "1 Hour",
      teacher: "Mr. Alan Turing",
      mode: "Online Terminal",
      status: "Upcoming",
      priority: "Medium",
      difficulty: "Easy",
      prepProgress: 95,
      classroom: "Tech Center Lab 1",
      hall: "IT Block",
      floor: "3rd Floor",
      invigilator: "Mrs. Rose Vance",
      instructions: [
        "Complete queries in the local SQLite interface window.",
        "Do not open tabs or external document pages during exams."
      ],
      materials: "Online login credentials, scratch pads",
      dressCode: "Regular school uniform.",
      reportingTime: "11:15 AM",
      lateEntry: "Late login allowed up to 5 mins.",
      marks: "25 Marks",
      passCriteria: "Min 10 Marks to pass.",
      notes: "Practice group joins, group by filters, and nested tables."
    },
    {
      id: "exam-5",
      name: "National Mathematics Olympiad",
      type: "Competition",
      subject: "Mathematics",
      date: "2026-06-29",
      time: "09:00 AM",
      duration: "3 Hours",
      teacher: "Mrs. Rose Vance",
      mode: "Written Paper",
      status: "Upcoming",
      priority: "Low",
      difficulty: "Very Hard",
      prepProgress: 52,
      classroom: "Auditorium Main Hall",
      hall: "Administrative Block",
      floor: "Ground Floor",
      invigilator: "Dr. Sarah Connor",
      instructions: [
        "Bring proof of Olympiad registration hall passes."
      ],
      materials: "Geometry box, graphing sheets",
      dressCode: "Olympiad team jerseys.",
      reportingTime: "08:15 AM",
      lateEntry: "Strict gate closure at 08:45 AM.",
      marks: "100 Marks",
      passCriteria: "Olympiad ranking ranks.",
      notes: "Voluntary participation. Top scores earn certificate badges."
    }
  ],
  previousExams: [
    { name: "English Literature Essay", date: "2026-06-05", marks: "90", maxMarks: "100", percentage: "90%", grade: "A+", rank: "#3", performance: "Consistent" },
    { name: "CS Databases Basics", date: "2026-06-03", marks: "96", maxMarks: "100", percentage: "96%", grade: "A+", rank: "#1", performance: "Outstanding" },
    { name: "Maths Trigonometry", date: "2026-05-28", marks: "85", maxMarks: "100", percentage: "85%", grade: "A", rank: "#5", performance: "Solid" }
  ],
  subjectsData: [
    {
      id: "maths",
      name: "Mathematics",
      teacher: "Mrs. Rose Vance",
      status: "pending", // completed, pending, urgent
      completion: 65,
      assignedDate: "2026-06-08",
      submissionDate: "2026-06-11",
      desc: "Solve exercise 10.4 (Integration by parts) questions 1 to 15. Show detailed step-by-step limits substitutions.",
      files: ["integration_formulas.pdf", "ex_10_4_hints.docx"],
      refMaterials: ["Calculus: Early Transcendentals Ch 7", "Khan Academy: Integration Techniques video"],
      estTime: "1.5 hours",
      difficulty: "Hard",
      notes: "Please write the answers in your main notebook. Upload photo/scan of final work.",
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="menu-icon-svg" style="width:22px;height:22px;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="9" x2="15" y2="15"></line><line x1="15" y1="9" x2="9" y2="15"></line></svg>`
    },
    {
      id: "physics",
      name: "Science (Physics)",
      teacher: "Dr. Catherine Halsey",
      status: "urgent",
      completion: 40,
      assignedDate: "2026-06-09",
      submissionDate: "2026-06-10",
      desc: "Complete lab reports for electromagnet induction simulations. Detail voltage outputs vs coil turns.",
      files: ["electromagnet_lab_template.xlsx"],
      refMaterials: ["Physics Volume II: Electromagnetism, Ch 4", "Solenoid flux simulation link"],
      estTime: "2 hours",
      difficulty: "Medium",
      notes: "Crucial lab records for finals evaluations. Check alignment of graph plots.",
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="menu-icon-svg" style="width:22px;height:22px;"><line x1="6" y1="3" x2="6" y2="21"></line><line x1="18" y1="3" x2="18" y2="21"></line><line x1="12" y1="3" x2="12" y2="21"></line><path d="M3 8h18M3 16h18"></path></svg>`
    },
    {
      id: "english",
      name: "English Literature",
      teacher: "Dr. Sarah Connor",
      status: "completed",
      completion: 100,
      assignedDate: "2026-06-07",
      submissionDate: "2026-06-09",
      desc: "Draft a critical analysis essay on the themes of humanity in Mary Shelley's Frankenstein.",
      files: ["essay_grading_rubric.pdf"],
      refMaterials: ["Frankenstein Ch 1-12 Audio book", "Theme study guide slides"],
      estTime: "1 hour",
      difficulty: "Easy",
      notes: "Word limit: 800 words. Submit standard PDF format.",
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="menu-icon-svg" style="width:22px;height:22px;"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`
    },
    {
      id: "social",
      name: "Social Studies",
      teacher: "Prof. Charles Xavier",
      status: "pending",
      completion: 80,
      assignedDate: "2026-06-08",
      submissionDate: "2026-06-12",
      desc: "Research paper overview of industrialization impact on rural demographic shifts in Western Europe.",
      files: ["demographics_dataset.csv"],
      refMaterials: ["Modern History Journal Vol 23", "Interactive timeline: Industrial Revolution"],
      estTime: "2 hours",
      difficulty: "Medium",
      notes: "Group presentation overview starts Friday.",
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="menu-icon-svg" style="width:22px;height:22px;"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path><path d="M2 12h20"></path></svg>`
    },
    {
      id: "cs",
      name: "Computer Science",
      teacher: "Mr. Alan Turing",
      status: "completed",
      completion: 100,
      assignedDate: "2026-06-09",
      submissionDate: "2026-06-11",
      desc: "Complete the SQL databases queries sheet: Joins, Group By, and Nested Subqueries exercises.",
      files: ["sql_queries_exercise.txt", "mock_company_db.sql"],
      refMaterials: ["W3Schools SQL Tutorials", "Interactive SQL Terminal link"],
      estTime: "1 hour",
      difficulty: "Easy",
      notes: "Test query outputs locally inside SQLite console first.",
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="menu-icon-svg" style="width:22px;height:22px;"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="2"></rect></svg>`
    },
    {
      id: "hindi",
      name: "Hindi Language",
      teacher: "Mr. Rajesh Kumar",
      status: "pending",
      completion: 50,
      assignedDate: "2026-06-08",
      submissionDate: "2026-06-13",
      desc: "Read the story 'Panch Parmeshwar' by Premchand and write a summary along with character analysis.",
      files: ["story_reading.pdf"],
      refMaterials: ["Audio story stream: Panch Parmeshwar"],
      estTime: "45 mins",
      difficulty: "Easy",
      notes: "Focus on grammatical correctness and vocabulary in summary.",
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="menu-icon-svg" style="width:22px;height:22px;"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`
    }
  ],
  iitAcademy: {
    activeSubTab: "dashboard",
    unlockedLevel: 2, // 1: Beginner, 2: Intermediate, 3: Advanced, 4: Competitive, 5: Olympiad
    streak: 9,
    studyHours: 14.5,
    questionsSolved: 185,
    mockTestsCompleted: 8,
    conceptsCompleted: 24,
    readinessScore: 88,
    xp: 3800,
    weeklyXP: [450, 600, 300, 800, 500, 650, 500],
    monthlyProgress: [65, 70, 78, 88],
    leaderboard: {
      class: [
        { name: "Siddharth Roy", xp: 4200, rank: 1 },
        { name: "Ananya Sharma", xp: 4000, rank: 2 },
        { name: "Alexander Vance", xp: 3800, rank: 3 },
        { name: "Rahul Verma", xp: 3500, rank: 4 },
        { name: "Priya Patel", xp: 3100, rank: 5 }
      ],
      section: [
        { name: "Siddharth Roy", xp: 4200, rank: 1 },
        { name: "Alexander Vance", xp: 3800, rank: 2 },
        { name: "Rahul Verma", xp: 3500, rank: 3 }
      ],
      foundation: [
        { name: "Siddharth Roy", xp: 4200, rank: 1 },
        { name: "Ananya Sharma", xp: 4000, rank: 2 },
        { name: "Alexander Vance", xp: 3800, rank: 3 }
      ],
      school: [
        { name: "Kabir Mehta", xp: 5200, rank: 1, school: "INNOXEL Main" },
        { name: "Siddharth Roy", xp: 4200, rank: 12, school: "INNOXEL East" },
        { name: "Ananya Sharma", xp: 4000, rank: 15, school: "INNOXEL East" },
        { name: "Alexander Vance", xp: 3800, rank: 18, school: "INNOXEL East" }
      ]
    },
    achievements: [
      { id: "math", name: "Math Explorer", desc: "Unlock 5 math topics with perfect scores", icon: "📐", unlocked: true },
      { id: "physics", name: "Physics Pro", desc: "Solve 50 challenge questions in Physics", icon: "⚛️", unlocked: true },
      { id: "chemistry", name: "Chemistry Master", desc: "Complete 10 chemical reaction drills", icon: "🧪", unlocked: false },
      { id: "reasoning", name: "Reasoning Expert", desc: "Solve directions and coding puzzles", icon: "🧩", unlocked: true },
      { id: "star", name: "Foundation Star", desc: "Maintain a 7-day study streak", icon: "⭐", unlocked: true },
      { id: "solver", name: "Problem Solver", desc: "Attempt 5 mock tests", icon: "⚙️", unlocked: true },
      { id: "olympiad", name: "Olympiad Achiever", desc: "Clear the Olympiad-level test with >90% score", icon: "🏆", unlocked: false }
    ],
    recommendations: [
      "Revise Algebra Concepts",
      "Practice Motion Problems",
      "Improve Chemical Reactions Topic",
      "Focus on Coding-Decoding",
      "Take Weekly Mock Test"
    ],
    parentRecommendations: [
      "Focus on strengthening Physics Free-Body Diagrams.",
      "Encourage taking the chemistry periodic table mock quiz.",
      "Review decimal calculations shortcuts together."
    ],
    teacherRecommendations: [
      "Review the concepts of Simple Interest shortcuts.",
      "Read up on Chemical Reactions in Acids & Bases.",
      "Practice Visual Reasoning patterns."
    ],
    teacherQuestions: [],
    teacherTests: [],
    dailyChallenges: {
      math: { solved: false, q: "If a sum of money doubles itself in 8 years at simple interest, in how many years will it triple itself?", options: ["12 years", "16 years", "20 years", "24 years"], ans: 1, exp: "At simple interest, sum doubles in 8 years, meaning Interest = Principal. To triple the sum, Interest must be 2 * Principal. Since interest is proportional to time, it will take 8 * 2 = 16 years." },
      physics: { solved: false, q: "A ball is thrown vertically upwards with a velocity of 20 m/s. What is the maximum height attained? (g = 10 m/s²)", options: ["10m", "15m", "20m", "25m"], ans: 2, exp: "Using v² - u² = 2as. At max height, v = 0. So, -u² = -2gh => max height h = u²/(2g) = 20² / (2 * 10) = 400 / 20 = 20 meters." },
      chemistry: { solved: false, q: "Which of the following is the main constituent of Liquefied Petroleum Gas (LPG)?", options: ["Methane", "Ethane", "Propane", "Butane"], ans: 3, exp: "LPG is composed primarily of propane and butane, with butane being the main constituent (around 60% or more depending on mixture specifications)." },
      reasoning: { solved: false, q: "If CLOCK is coded as KCOLC, how is STEPS coded?", options: ["SPETS", "SPEST", "SPSET", "SEPTS"], ans: 0, exp: "The letters of the word are written in reverse order. So, STEPS becomes SPETS." }
    }
  },
  neetAcademy: {
    activeSubTab: "dashboard",
    unlockedLevel: 2, // 1: Medical Explorer, 2: Medical Scholar, 3: Medical Achiever, 4: Future Doctor, 5: Advanced Medical Learner, 6: NEET Foundation Star
    streak: 6,
    studyHours: 8.5,
    questionsSolved: 310,
    mockTestsCompleted: 4,
    conceptsCompleted: 14,
    readinessScore: 78,
    xp: 2400,
    weeklyXP: [300, 400, 250, 500, 350, 450, 150],
    monthlyProgress: [55, 62, 70, 78],
    leaderboard: {
      class: [
        { name: "Anjali Mehta", xp: 3500, rank: 1 },
        { name: "Pooja Hegde", xp: 2900, rank: 2 },
        { name: "Alexander Vance", xp: 2400, rank: 3 },
        { name: "Vikram Sen", xp: 2200, rank: 4 },
        { name: "Divya Rao", xp: 1900, rank: 5 }
      ],
      section: [
        { name: "Anjali Mehta", xp: 3500, rank: 1 },
        { name: "Alexander Vance", xp: 2400, rank: 2 },
        { name: "Vikram Sen", xp: 2200, rank: 3 }
      ],
      foundation: [
        { name: "Anjali Mehta", xp: 3500, rank: 1 },
        { name: "Pooja Hegde", xp: 2900, rank: 2 },
        { name: "Alexander Vance", xp: 2400, rank: 3 }
      ],
      school: [
        { name: "Rohan Das", xp: 4800, rank: 1, school: "INNOXEL Main" },
        { name: "Anjali Mehta", xp: 3500, rank: 14, school: "INNOXEL East" },
        { name: "Pooja Hegde", xp: 2900, rank: 18, school: "INNOXEL East" },
        { name: "Alexander Vance", xp: 2400, rank: 24, school: "INNOXEL East" }
      ]
    },
    achievements: [
      { id: "biology", name: "Biology Master", desc: "Unlock 5 biology topics with perfect scores", icon: "🧬", unlocked: true },
      { id: "anatomy", name: "Anatomy Expert", desc: "Correctly identify 20 anatomical body system parts", icon: "🫁", unlocked: true },
      { id: "doctor", name: "Future Doctor", desc: "Attempt 5 Medical Physics/Chemistry quizzes", icon: "🥼", unlocked: false },
      { id: "explorer", name: "Medical Explorer", desc: "Unlock 3 botany and zoology core modules", icon: "🩺", unlocked: true },
      { id: "champion", name: "Health Champion", desc: "Complete 10 clinical case challenges", icon: "🍎", unlocked: true },
      { id: "researcher", name: "Science Researcher", desc: "Score >80% on NEET medical aptitude diagnostic test", icon: "🔬", unlocked: true },
      { id: "neetstar", name: "NEET Foundation Star", desc: "Maintain a 5-day streak in biology prep", icon: "⭐", unlocked: false }
    ],
    recommendations: [
      "Revise Cell Division Diagrams",
      "Study Skeletal Joint Types",
      "Improve Botany Kingdom Classifications",
      "Practice Medical Physics Units",
      "Take Biology Diagnostic Test"
    ],
    parentRecommendations: [
      "Alexander shows high physiological comprehension; encourage advanced reading.",
      "Review the flashcards on cellular protein synthesis together.",
      "Support diagram practice by printing medical labeling worksheets."
    ],
    teacherRecommendations: [
      "Review the concepts of plant transpiration rates.",
      "Read up on circulatory pathway differences.",
      "Practice ECG analysis charts."
    ],
    teacherQuestions: [],
    teacherTests: [],
    dailyChallenges: {
      biology: { solved: false, q: "Which cell organelle is known as the powerhouse of the cell?", options: ["Ribosome", "Lysosome", "Mitochondria", "Golgi Apparatus"], ans: 2, exp: "Mitochondria are double-membraned organelles that produce ATP (Adenosine Triphosphate), the energy currency of the cell, through cellular respiration." },
      anatomy: { solved: false, q: "How many bones make up the adult human skeletal system?", options: ["206", "300", "270", "180"], ans: 0, exp: "An adult human has 206 bones, while infants are born with around 270-300 bones which fuse together as they grow." },
      medical: { solved: false, q: "What is the primary function of insulin in the human body?", options: ["Increase heart rate", "Lower blood glucose levels", "Promote digestion", "Build muscle tissue"], ans: 1, exp: "Insulin, secreted by the beta cells of the pancreas, regulates blood sugar by enabling glucose absorption by cells, thereby lowering glucose levels." },
      diagram: { solved: false, q: "In the human heart diagram, which chamber pumps oxygenated blood to the rest of the body?", options: ["Right Atrium", "Right Ventricle", "Left Atrium", "Left Ventricle"], ans: 3, exp: "The Left Ventricle receives oxygenated blood from the Left Atrium and pumps it with high pressure into the Aorta to distribute it throughout the body." },
      disease: { solved: false, q: "Which of the following diseases is caused by a waterborne bacterium?", options: ["Malaria", "Cholera", "Influenza", "Tuberculosis"], ans: 1, exp: "Cholera is an acute diarrheal infection caused by ingestion of food or water contaminated with the bacterium Vibrio cholerae." },
      health: { solved: false, q: "What role does Vitamin D play in supporting human skeletal health?", options: ["Facilitates Calcium absorption", "Improves muscular strength", "Blocks joint inflammation", "Increases red blood cells production"], ans: 0, exp: "Vitamin D is essential for bone mineralization as it facilitates the active absorption of calcium from the small intestine." }
    }
  }
};

// =========================================================================
// 2. DOM ELEMENTS & INITIALIZATION
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initLiveClock();
  initLoginHandler();
  initSidebarController();
  initHeaderTabsController();
  initDropdowns();
  initAIAssistant();
  
  // Render default home view initial content
  switchView("home");
});

// Live Digital Clock
function initLiveClock() {
  const clockEl = document.getElementById("live-clock");
  if (!clockEl) return;
  const updateClock = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockEl.innerText = `${hours}:${minutes}:${seconds}`;
  };
  updateClock();
  setInterval(updateClock, 1000);
}

// =========================================================================
// 3. LOGIN & AUTHENTICATION CONTROLLER
// =========================================================================
function initLoginHandler() {
  const loginForm = document.getElementById("login-form");
  const loginBtn = document.getElementById("login-btn");
  const btnText = loginBtn.querySelector(".btn-text");
  const spinner = loginBtn.querySelector(".spinner");
  const roleSelect = document.getElementById("user-role");
  
  // Set default role in AppState
  AppState.userRole = "student";

  // Pre-fill credentials based on role
  const fillCredentials = (role) => {
    const welcomeTitle = document.getElementById("login-welcome-title");
    const welcomeSubtitle = document.getElementById("login-welcome-subtitle");
    const userLabel = document.getElementById("username-label");
    const passLabel = document.getElementById("password-label");
    const userInp = document.getElementById("username");
    const passInp = document.getElementById("password");

    if (role === "student") {
      welcomeTitle.innerText = "Welcome Back Student";
      welcomeSubtitle.innerText = "Your learning journey continues today.";
      userLabel.innerText = "Student Name";
      passLabel.innerText = "Roll Number";
      userInp.value = "Alexander Vance";
      passInp.value = "INX-2026-89";
    } else if (role === "parent") {
      welcomeTitle.innerText = "Welcome Parent";
      welcomeSubtitle.innerText = "Monitor your child's academic progress.";
      userLabel.innerText = "Parent Name";
      passLabel.innerText = "Student Roll Number";
      userInp.value = "Mr. David Vance";
      passInp.value = "INX-2026-89";
    } else if (role === "teacher") {
      welcomeTitle.innerText = "Welcome Class Teacher";
      welcomeSubtitle.innerText = "Manage class updates, syllabus & attendance.";
      userLabel.innerText = "Teacher ID / Name";
      passLabel.innerText = "Teacher Access Key";
      userInp.value = "Mrs. Rose Vance";
      passInp.value = "TCH-882";
    } else if (role === "principal") {
      welcomeTitle.innerText = "Welcome Principal";
      welcomeSubtitle.innerText = "School-wide management & operations portal.";
      userLabel.innerText = "Principal Name";
      passLabel.innerText = "Principal Admin Key";
      userInp.value = "Dr. Sarah Connor";
      passInp.value = "PRN-001";
    } else if (role === "management") {
      welcomeTitle.innerText = "Welcome Board Member";
      welcomeSubtitle.innerText = "Financial dashboard, audits & strategy.";
      userLabel.innerText = "Management ID / Name";
      passLabel.innerText = "Board Access Code";
      userInp.value = "Mr. Tony Stark";
      passInp.value = "MGT-777";
    }
  };

  // Run initial prefill
  if (roleSelect) {
    fillCredentials(roleSelect.value);
    roleSelect.addEventListener("change", (e) => {
      fillCredentials(e.target.value);
    });
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById("username").value.trim();
    const rollInput = document.getElementById("password").value.trim();
    const selectedRole = roleSelect ? roleSelect.value : "student";
    
    if (!nameInput || !rollInput) return;

    // Show loading spinner
    btnText.style.display = "none";
    spinner.classList.remove("hide");
    loginBtn.disabled = true;

    // Simulate premium API load delay
    setTimeout(() => {
      // Set State
      AppState.userRole = selectedRole;
      AppState.user.name = nameInput;
      
      if (selectedRole === "student" || selectedRole === "parent") {
        AppState.user.rollNumber = "INX-2026-89";
      } else {
        AppState.user.rollNumber = rollInput;
      }

      // Update all profile interfaces
      updateStudentUI();
      updateSidebarForRole(selectedRole);

      // Transition Screen
      const loginScreen = document.getElementById("login-screen");
      const dashboardScreen = document.getElementById("dashboard-screen");

      loginScreen.style.transition = "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
      loginScreen.style.opacity = "0";
      loginScreen.style.transform = "scale(0.95)";

      setTimeout(() => {
        loginScreen.classList.add("hide");
        dashboardScreen.classList.remove("hide");
        dashboardScreen.style.opacity = "0";
        
        // Render view first, then trigger dash fade-in
        switchView("home");
        
        setTimeout(() => {
          dashboardScreen.style.transition = "opacity 0.8s ease";
          dashboardScreen.style.opacity = "1";
          
          // Animate right-side circular progress indicator (only relevant for student/parent view)
          if (selectedRole === "student" || selectedRole === "parent") {
            animateAttendanceRing(AppState.user.attendance);
          }
          
          // Show welcome notification
          let welcomeMsg = `Welcome back, ${nameInput}!`;
          if (selectedRole === "parent") welcomeMsg = `Welcome Parent, ${nameInput}!`;
          else if (selectedRole === "teacher") welcomeMsg = `Welcome back, Mrs. Vance!`;
          else if (selectedRole === "principal") welcomeMsg = `Welcome back, Dr. Connor!`;
          else if (selectedRole === "management") welcomeMsg = `Welcome back, Director Stark!`;
          
          showToast("success", welcomeMsg);
        }, 50);
      }, 500);

      // Reset login form button
      btnText.style.display = "block";
      spinner.classList.add("hide");
      loginBtn.disabled = false;

    }, 1200);
  });
}

function updateSidebarForRole(role) {
  const sidebarItems = document.querySelectorAll(".sidebar-nav .sidebar-item:not(.logout-item)");
  sidebarItems.forEach(item => {
    const view = item.getAttribute("data-view");
    let show = true;
    
    if (role === "student") {
      show = true; // students see everything
    } else if (role === "parent") {
      const parentViews = ["home", "online-learning", "attendance", "schedules", "fees", "results", "leave", "help"];
      show = parentViews.includes(view);
    } else if (role === "teacher") {
      const teacherViews = ["home", "attendance", "syllabus", "online-learning", "results", "tasks", "help"];
      show = teacherViews.includes(view);
    } else if (role === "principal") {
      const principalViews = ["home", "attendance", "schedules", "help"];
      show = principalViews.includes(view);
    } else if (role === "management") {
      const managementViews = ["home", "fees", "help"];
      show = managementViews.includes(view);
    }
    
    item.style.display = show ? "flex" : "none";
    
    // Update labels dynamically
    const label = item.querySelector(".sidebar-label");
    if (label) {
      if (view === "home") {
        if (role === "student") label.innerText = "Today Diary";
        else if (role === "parent") label.innerText = "Parent Home";
        else if (role === "teacher") label.innerText = "Teacher Dashboard";
        else if (role === "principal") label.innerText = "Principal Portal";
        else if (role === "management") label.innerText = "Management Hub";
      } else if (view === "attendance") {
        if (role === "teacher") label.innerText = "Class Attendance";
        else label.innerText = "Attendance";
      }
    }
  });
}

function updateStudentUI() {
  // Update name widgets
  document.getElementById("student-display-name").innerText = AppState.user.name;
  
  // Initials badge in header
  const initials = AppState.user.name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  document.getElementById("avatar-initials").innerText = initials;
  
  // Profile Drawer fields
  const pdName = document.getElementById("pd-student-name");
  if (pdName) pdName.innerText = AppState.user.name;
  const pdRoll = document.getElementById("pd-roll-no");
  if (pdRoll) pdRoll.innerText = AppState.user.rollNumber;
  const pdClass = document.getElementById("pd-class-sec");
  if (pdClass) pdClass.innerText = `Class ${AppState.user.class || '12-A'}`;
  const pdRank = document.getElementById("pd-stat-rank");
  if (pdRank) pdRank.innerText = `#${AppState.user.rank}`;
  const pdPts = document.getElementById("pd-stat-pts");
  if (pdPts) pdPts.innerText = AppState.user.points.toLocaleString();
  const pdAttend = document.getElementById("pd-stat-attend");
  if (pdAttend) pdAttend.innerText = (AppState.user.attendancePercentage || 92.5) + '%';

  // Safely update old sidebar elements if they exist (may not in new layout)
  const sMenuName = document.getElementById("student-menu-name");
  if (sMenuName) sMenuName.innerText = AppState.user.name;
  const profileName = document.getElementById("profile-student-name");
  if (profileName) profileName.innerText = AppState.user.name;
  const profileRoll = document.getElementById("profile-roll-no");
  if (profileRoll) profileRoll.innerText = AppState.user.rollNumber;
  const sMenuRoll = document.getElementById("student-menu-roll");
  if (sMenuRoll) sMenuRoll.innerText = AppState.user.rollNumber;
  const rankNum = document.getElementById("profile-rank-num");
  if (rankNum) rankNum.innerText = `#${AppState.user.rank}`;
  const ptsNum = document.getElementById("profile-points-num");
  if (ptsNum) ptsNum.innerText = AppState.user.points.toLocaleString();
}

function animateAttendanceRing(targetPercentage) {
  const circle = document.getElementById("attendance-circular-bar");
  const percentText = document.getElementById("attendance-percent-text");
  if (!circle || !percentText) return;

  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius; // 251.2
  
  circle.style.strokeDasharray = `${circumference} ${circumference}`;
  
  let currentVal = 0;
  const step = targetPercentage / 40;
  const interval = setInterval(() => {
    currentVal += step;
    if (currentVal >= targetPercentage) {
      currentVal = targetPercentage;
      clearInterval(interval);
    }
    
    // Set circle stroke dash
    const offset = circumference - (currentVal / 100) * circumference;
    circle.style.strokeDashoffset = offset;
    percentText.innerText = `${currentVal.toFixed(1)}%`;
  }, 25);
}

// =========================================================================
// 4. DROPDOWN CONTROLLER + PROFILE DRAWER
// =========================================================================
window.openProfileDrawer = function() {
  const overlay = document.getElementById('profile-drawer-overlay');
  const drawer = document.getElementById('profile-drawer');
  if (!overlay || !drawer) return;
  overlay.classList.remove('hide');
  drawer.classList.remove('hide');
  document.body.style.overflow = 'hidden';
  // animate attendance ring inside drawer
  const user = AppState.user;
  if (user) {
    const pct = user.attendancePercentage || 92.5;
    setTimeout(() => {
      const bar = document.getElementById('attendance-circular-bar');
      if (bar) {
        const circumference = 251.2;
        const offset = circumference - (pct / 100) * circumference;
        bar.style.transition = 'stroke-dashoffset 1.2s ease';
        bar.style.strokeDashoffset = offset;
      }
      const txt = document.getElementById('attendance-percent-text');
      if (txt) txt.textContent = pct + '%';
    }, 100);
  }
};

window.closeProfileDrawer = function() {
  const overlay = document.getElementById('profile-drawer-overlay');
  const drawer = document.getElementById('profile-drawer');
  if (!overlay || !drawer) return;
  overlay.classList.add('hide');
  drawer.classList.add('hide');
  document.body.style.overflow = '';
};

function initDropdowns() {
  const bell = document.getElementById("notification-trigger");
  const bellDropdown = document.getElementById("notification-dropdown");
  const avatar = document.getElementById("profile-menu-trigger");

  // Bell notification toggle
  bell.addEventListener("click", (e) => {
    e.stopPropagation();
    bellDropdown.classList.toggle("hide");
  });

  // Avatar click → open profile drawer
  avatar.addEventListener("click", (e) => {
    e.stopPropagation();
    bellDropdown.classList.add("hide");
    window.openProfileDrawer();
  });

  // Clear notifications click
  document.getElementById("mark-read-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.querySelectorAll(".dropdown-item.unread").forEach(item => {
      item.classList.remove("unread");
    });
    const badge = bell.querySelector(".notification-badge");
    if (badge) {
      badge.style.display = "none";
    }
    showToast("info", "Notifications cleared.");
  });

  // Logout handler
  const performLogout = (e) => {
    if (e) e.preventDefault();
    window.closeProfileDrawer();
    bellDropdown.classList.add("hide");

    const loginBtn = document.getElementById("login-btn");
    const btnText = loginBtn.querySelector(".btn-text");
    const spinner = loginBtn.querySelector(".spinner");
    btnText.style.display = "inline-flex";
    spinner.classList.add("hide");
    loginBtn.disabled = false;

    const dashboardScreen = document.getElementById("dashboard-screen");
    const loginScreen = document.getElementById("login-screen");

    dashboardScreen.style.transition = "opacity 0.5s ease";
    dashboardScreen.style.opacity = "0";

    setTimeout(() => {
      dashboardScreen.classList.add("hide");
      dashboardScreen.style.opacity = "1";
      loginScreen.classList.remove("hide");
      loginScreen.style.opacity = "1";
      loginScreen.style.transform = "scale(1)";
      showToast("info", "Logged out successfully.");
    }, 500);
  };

  document.getElementById("sidebar-logout-btn").addEventListener("click", performLogout);

  // Close bell dropdown when clicking outside
  document.addEventListener("click", () => {
    bellDropdown.classList.add("hide");
  });
}

// =========================================================================
// 5. SIDEBAR & HEADER TABS VIEW ROUTER
// =========================================================================
function initSidebarController() {
  const sidebar = document.getElementById("dashboard-sidebar");
  const toggleBtn = document.getElementById("sidebar-toggle-btn");
  
  // Desktop toggle Collapse
  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    AppState.sidebarCollapsed = sidebar.classList.contains("collapsed");
    
    // Adjust header active tab sliding line width/position on collapse transitions
    setTimeout(updateActiveTabLine, 300);
  });

  // Sidebar item routing clicks
  const sidebarItems = document.querySelectorAll(".sidebar-nav .sidebar-item:not(.logout-item)");
  sidebarItems.forEach(item => {
    item.addEventListener("click", () => {
      // Toggle sidebar active highlights
      sidebarItems.forEach(el => el.classList.remove("active"));
      item.classList.add("active");
      
      const targetView = item.getAttribute("data-view");
      switchView(targetView);

      // Close mobile drawer if open
      sidebar.classList.remove("mobile-open");
    });
  });
}

function initHeaderTabsController() {
  const tabs = document.querySelectorAll(".header-tabs .tab-item");
  
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const targetTab = tab.getAttribute("data-tab");
      
      // Update sliding line
      updateActiveTabLine();

      // Convert header tabs routes to views
      if (targetTab === "home") {
        highlightSidebarItem("home");
        switchView("home");
      } else if (targetTab === "schedules") {
        highlightSidebarItem("schedules");
        switchView("schedules");
      } else if (targetTab === "self-study") {
        highlightSidebarItem("notes");
        switchView("notes");
      } else if (targetTab === "tests") {
        highlightSidebarItem("practice"); // link tests tab to quizzes
        switchView("tests");
      } else if (targetTab === "doubts") {
        highlightSidebarItem("help"); // link doubts
        switchView("doubts");
      } else if (targetTab === "games") {
        highlightSidebarItem("games");
        switchView("games");
      }
    });
  });

  // Window resize resets sliding line
  window.addEventListener("resize", updateActiveTabLine);
}

function updateActiveTabLine() {
  const activeTab = document.querySelector(".header-tabs .tab-item.active");
  const line = document.querySelector(".active-tab-line");
  if (!line) return;

  if (!activeTab) {
    line.style.width = "0px";
    return;
  }

  const rect = activeTab.getBoundingClientRect();
  const parentRect = activeTab.parentElement.getBoundingClientRect();
  
  line.style.width = `${rect.width}px`;
  line.style.left = `${rect.left - parentRect.left}px`;
}

function highlightSidebarItem(viewName) {
  const sidebarItems = document.querySelectorAll(".sidebar-nav .sidebar-item");
  sidebarItems.forEach(item => {
    item.classList.remove("active");
    if (item.getAttribute("data-view") === viewName) {
      item.classList.add("active");
    }
  });
}

function highlightHeaderTab(tabName) {
  const tabs = document.querySelectorAll(".header-tabs .tab-item");
  tabs.forEach(tab => {
    tab.classList.remove("active");
    if (tab.getAttribute("data-tab") === tabName) {
      tab.classList.add("active");
    }
  });
  updateActiveTabLine();
}

// Router switcher logic
function switchView(viewName) {
  AppState.activeView = viewName;
  
  // Clear schedules countdown ticker interval when leaving schedules view
  if (viewName !== "schedules" && schedulesCountdownInterval) {
    clearInterval(schedulesCountdownInterval);
    schedulesCountdownInterval = null;
  }

  // Clear gaming timer interval when leaving games view
  if (viewName !== "games" && AppState.gamingState && AppState.gamingState.timerInterval) {
    clearInterval(AppState.gamingState.timerInterval);
    AppState.gamingState.timerInterval = null;
  }

  const panel = document.getElementById("main-content-panel");
  panel.innerHTML = `<div class="panel-loading"><div class="spinner color-primary"></div></div>`;
  
  // Style custom spinner for loader
  const styleEl = document.createElement("style");
  styleEl.innerHTML = `.panel-loading { display:flex; justify-content:center; align-items:center; height:300px; } .spinner.color-primary { border-top-color: var(--primary); }`;
  document.head.appendChild(styleEl);

  setTimeout(() => {
    // Render templates based on view name
    let htmlContent = "";
    
    switch (viewName) {
      case "home":
        htmlContent = getHomeHTML();
        highlightHeaderTab("home");
        break;
      case "attendance":
        htmlContent = getAttendanceHTML();
        highlightHeaderTab("none");
        break;
      case "schedules":
        htmlContent = getSchedulesHTML();
        highlightHeaderTab("schedules");
        break;
      case "syllabus":
        htmlContent = getSyllabusHTML();
        highlightHeaderTab("none");
        break;
      case "games":
        htmlContent = getGamesHTML();
        highlightHeaderTab("games");
        break;
      case "notes":
        htmlContent = getNotesHTML();
        highlightHeaderTab("self-study");
        break;
      case "fees":
        htmlContent = getFeesHTML();
        highlightHeaderTab("none");
        break;
      case "practice":
        htmlContent = getPracticeHTML();
        highlightHeaderTab("none");
        break;
      case "results":
        htmlContent = getResultsHTML();
        highlightHeaderTab("none");
        break;
      case "leave":
        htmlContent = getLeaveHTML();
        highlightHeaderTab("none");
        break;
      case "tasks":
        htmlContent = getTasksHTML();
        highlightHeaderTab("none");
        break;
      case "help":
        htmlContent = getHelpHTML();
        highlightHeaderTab("none");
        break;
      case "tests":
        htmlContent = getTestsHTML();
        highlightHeaderTab("tests");
        break;
      case "doubts":
        htmlContent = getDoubtsHTML();
        highlightHeaderTab("doubts");
        break;
      case "iit-academy":
        htmlContent = getIITAcademyHTML();
        highlightHeaderTab("none");
        break;
      case "neet-academy":
        htmlContent = getNEETAcademyHTML();
        highlightHeaderTab("none");
        break;
      case "polytechnic-academy":
        htmlContent = getPolytechnicAcademyHTML();
        highlightHeaderTab("none");
        break;
      case "ipe-academy":
        htmlContent = getIPEAcademyHTML();
        highlightHeaderTab("none");
        break;
      case "online-learning":
        htmlContent = getOnlineLearningHTML();
        highlightHeaderTab("none");
        break;
      default:
        htmlContent = getHomeHTML();
    }
    
    panel.innerHTML = htmlContent;
    
    // Bind event handlers for loaded view content
    bindViewEvents(viewName);
    
    // Apply slide animation
    const container = panel.firstElementChild;
    if (container) {
      container.classList.add("animate-slide");
    }
  }, 250);
}

// =========================================================================
// 6. VIEW HTML GENERATORS
// =========================================================================

// A. HOME VIEW
function getHomeHTML() {
  if (AppState.userRole === "parent") {
    return getParentHomeHTML();
  } else if (AppState.userRole === "teacher") {
    return getTeacherHomeHTML();
  } else if (AppState.userRole === "principal") {
    return getPrincipalHomeHTML();
  } else if (AppState.userRole === "management") {
    return getManagementHomeHTML();
  }

  const totalSubjects = AppState.subjectsData.length;
  const pendingCount = AppState.subjectsData.filter(s => s.status !== 'completed').length;
  const completedCount = AppState.subjectsData.filter(s => s.status === 'completed').length;
  const homeworkCount = AppState.subjectsData.filter(s => s.desc).length;

  // Render subject cards
  let subjectCardsHTML = "";
  AppState.subjectsData.forEach(s => {
    let statusClass = s.status === "completed" ? "completed" : (s.status === "urgent" ? "urgent" : "pending");
    let statusLabel = s.status === "completed" ? "Completed" : (s.status === "urgent" ? "Urgent" : "Pending");

    subjectCardsHTML += `
      <div class="diary-subject-card" onclick="openHomeworkModal('${s.id}')">
        <span class="diary-status-badge ${statusClass}">${statusLabel}</span>
        <div class="diary-card-header">
          <div class="diary-subject-icon">
            ${s.iconSvg}
          </div>
          <div class="diary-card-title-group">
            <span class="diary-card-subj">${s.name}</span>
            <span class="diary-card-teacher">${s.teacher}</span>
          </div>
        </div>
        <div style="margin-top: 14px;">
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-secondary); margin-bottom:4px;">
            <span>Homework Progress</span>
            <strong>${s.completion}%</strong>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: ${s.completion}%;"></div>
          </div>
        </div>
        <div style="margin-top: 12px; display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-secondary);">
          <span>Due: ${s.submissionDate}</span>
          <span style="color:var(--primary); font-weight:600;">Details ➜</span>
        </div>
      </div>
    `;
  });

  return `
    <div class="home-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>Today Diary</h1>
          <p>Track your daily learning activities and assignments.</p>
        </div>
      </div>

      <!-- Pending Fees Alert (Page 2 Requirement) -->
      <div class="card" style="margin-bottom: 20px; border-left: 5px solid var(--warning); background: rgba(245, 158, 11, 0.04); display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; border-radius: var(--radius-md);">
        <div style="display:flex; align-items:center; gap:12px;">
          <span style="font-size:1.3rem;">⚠️</span>
          <div>
            <span style="font-size:0.88rem; font-weight:700; color:var(--text-primary);">Outstanding Fee Pending: $4,500</span>
            <p style="margin:2px 0 0 0; font-size:0.75rem; color:var(--text-secondary);">Your next term tuition fee due date is approaching. Please settle the dues to avoid delay penalties.</p>
          </div>
        </div>
        <button class="btn btn-login" style="width:auto; padding:6px 12px; font-size:0.75rem; background:var(--warning); border-color:var(--warning);" onclick="switchView('fees')">View & Pay Dues</button>
      </div>

      <!-- Top Summary Section -->
      <div class="stats-grid">
        <div class="card stat-card card-hover-lift" style="border-top: 4px solid var(--primary);">
          <div class="stat-icon primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
          </div>
          <div>
            <div class="stat-number">${totalSubjects}</div>
            <div class="stat-label">Total Subjects Today</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top: 4px solid var(--secondary);">
          <div class="stat-icon secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
          </div>
          <div>
            <div class="stat-number">${homeworkCount}</div>
            <div class="stat-label">Homework Assigned</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top: 4px solid var(--warning);">
          <div class="stat-icon warning">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          </div>
          <div>
            <div class="stat-number">${pendingCount}</div>
            <div class="stat-label">Assignments Pending</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top: 4px solid var(--success);">
          <div class="stat-icon success">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </div>
          <div>
            <div class="stat-number">${completedCount}</div>
            <div class="stat-label">Completed Tasks</div>
          </div>
        </div>
      </div>

      <!-- Today Subjects Grid -->
      <h3 class="section-title" style="margin-top: 10px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
        Today's Schedule & Assignments
      </h3>
      <div class="diary-subjects-grid">
        ${subjectCardsHTML}
      </div>

      <!-- Daily Timeline Section -->
      <h3 class="section-title" style="margin-top: 30px; margin-bottom: 20px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        Today's Learning Timeline
      </h3>
      <div class="timeline-card-wrapper">
        <div class="timeline-card-node">
          <div class="timeline-card-time">08:30 AM</div>
          <div class="card timeline-card-content card-hover-lift">
            <h4 style="font-size:0.95rem; font-weight:700;">Mathematics Lecture Completed</h4>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">Topics covered: Integration by substitution. Homework exercises assigned in main text.</p>
          </div>
        </div>
        <div class="timeline-card-node">
          <div class="timeline-card-time">10:00 AM</div>
          <div class="card timeline-card-content card-hover-lift">
            <h4 style="font-size:0.95rem; font-weight:700;">Science (Physics) Laboratory Activity</h4>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">Conducted electromagnetic flux mapping in Lab Room 3B with Dr. Catherine Halsey.</p>
          </div>
        </div>
        <div class="timeline-card-node">
          <div class="timeline-card-time">12:00 PM</div>
          <div class="card timeline-card-content card-hover-lift">
            <h4 style="font-size:0.95rem; font-weight:700;">English Lit. Assignment Uploaded</h4>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">Frankenstein analytical essay grading criteria finalized and uploaded to study resources panel.</p>
          </div>
        </div>
        <div class="timeline-card-node">
          <div class="timeline-card-time">02:00 PM</div>
          <div class="card timeline-card-content card-hover-lift">
            <h4 style="font-size:0.95rem; font-weight:700;">Homework Reminders & Query Boards</h4>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">Discussion loops activated for computer science nested subqueries and chemistry rubber vulcanization equations.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function getAttendanceHTML() {
  if (AppState.userRole === "teacher") {
    return getTeacherAttendanceHTML();
  }
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const years = [2025, 2026, 2027];
  
  // Render options
  let monthOptions = "";
  months.forEach((m, idx) => {
    let selected = idx === AppState.selectedCalendarMonth ? "selected" : "";
    monthOptions += `<option value="${idx}" ${selected}>${m}</option>`;
  });
  
  let yearOptions = "";
  years.forEach(y => {
    let selected = y === AppState.selectedCalendarYear ? "selected" : "";
    yearOptions += `<option value="${y}" ${selected}>${y}</option>`;
  });

  return `
    <div class="attendance-view animate-fade">
      <div class="page-header">
        <div class="page-title-group">
          <h1>Attendance Overview</h1>
          <p>Monitor attendance trends, streaks, and academic consistency.</p>
        </div>
      </div>

      <!-- Summary Cards -->
      <div class="stats-grid" style="margin-bottom: 24px;">
        <div class="card stat-card card-hover-lift" style="border-left: 4px solid var(--primary);">
          <div class="stat-icon primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          </div>
          <div>
            <div class="stat-number">184</div>
            <div class="stat-label">Total School Days</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-left: 4px solid var(--success);">
          <div class="stat-icon success">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </div>
          <div>
            <div class="stat-number">170</div>
            <div class="stat-label">Present Days</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-left: 4px solid var(--danger);">
          <div class="stat-icon danger">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
          </div>
          <div>
            <div class="stat-number">14</div>
            <div class="stat-label">Absent Days</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-left: 4px solid var(--text-secondary);">
          <div class="stat-icon text-secondary" style="background-color:rgba(100,116,139,0.08); color:var(--text-secondary);">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
          </div>
          <div>
            <div class="stat-number">42</div>
            <div class="stat-label">Holiday Days</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-left: 4px solid var(--accent);">
          <div class="stat-number" style="color:var(--accent); font-size:1.45rem;">92.4%</div>
          <div class="stat-label">Attendance Rate</div>
        </div>
      </div>

      <!-- Large Interactive Calendar Card -->
      <div class="card attendance-calendar-card">
        <div class="calendar-header">
          <div style="display:flex; align-items:center; gap:12px;">
            <button class="btn btn-secondary" id="cal-prev-btn" style="padding:6px 10px; border-radius:var(--radius-sm);">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:16px;height:16px;vertical-align:middle;"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <h3 class="calendar-title" id="calendar-title-display">June 2026</h3>
            <button class="btn btn-secondary" id="cal-next-btn" style="padding:6px 10px; border-radius:var(--radius-sm);">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:16px;height:16px;vertical-align:middle;"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>

          <div style="display:flex; gap:10px;">
            <select class="form-input" id="calendar-month-select" style="padding:6px 10px; font-size:0.85rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); width:130px; cursor:pointer;">
              ${monthOptions}
            </select>
            <select class="form-input" id="calendar-year-select" style="padding:6px 10px; font-size:0.85rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); width:90px; cursor:pointer;">
              ${yearOptions}
            </select>
          </div>
        </div>

        <div class="large-calendar-grid" id="large-calendar-grid-container">
          <!-- Populated dynamically by renderInteractiveCalendar -->
        </div>

        <!-- Legend -->
        <div class="attendance-legend" style="margin-top:24px; border-top:1px solid var(--border-light); padding-top:16px; gap:24px;">
          <div class="legend-item"><span class="legend-color present" style="background-color:#10B981;"></span>Present</div>
          <div class="legend-item"><span class="legend-color absent" style="background-color:#EF4444;"></span>Absent</div>
          <div class="legend-item"><span class="legend-color holiday" style="background-color:#64748B;"></span>Holiday/Weekend</div>
          <div class="legend-item"><span class="legend-color exam" style="background-color:#3B82F6;"></span>Exam Day</div>
        </div>
      </div>

      <!-- Donut & Bar Chart Analytics -->
      <div class="analytics-grid-two">
        <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
          <h3 class="section-title">Attendance Distributions</h3>
          <div class="chart-center-wrapper">
            <svg class="donut-svg" viewBox="0 0 100 100">
              <!-- Present segment (85% -> stroke-dasharray="213.5 251.2", offset="0") -->
              <circle cx="50" cy="50" r="40" stroke="var(--success)" stroke-width="12" stroke-dasharray="213.5 251.2" stroke-dashoffset="0" class="donut-segment"></circle>
              <!-- Absent segment (8% -> stroke-dasharray="20.1 251.2", offset="-213.5") -->
              <circle cx="50" cy="50" r="40" stroke="var(--danger)" stroke-width="12" stroke-dasharray="20.1 251.2" stroke-dashoffset="-213.5" class="donut-segment"></circle>
              <!-- Holiday segment (7% -> stroke-dasharray="17.6 251.2", offset="-233.6") -->
              <circle cx="50" cy="50" r="40" stroke="var(--text-secondary)" stroke-width="12" stroke-dasharray="17.6 251.2" stroke-dashoffset="-233.6" class="donut-segment"></circle>
            </svg>
            <div class="donut-info-bubble">
              <h4 style="font-size:1.5rem; font-weight:800; color:var(--primary); margin:0;">92.4%</h4>
              <p style="font-size:0.6rem; color:var(--text-secondary); margin:0;">Overall Rate</p>
            </div>
          </div>
          <div style="display:flex; justify-content:space-around; font-size:0.75rem; text-align:center; margin-top:12px;">
            <div><span style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:var(--success); margin-right:4px;"></span>Present (85%)</div>
            <div><span style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:var(--danger); margin-right:4px;"></span>Absent (8%)</div>
            <div><span style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:var(--text-secondary); margin-right:4px;"></span>Holiday (7%)</div>
          </div>
        </div>

        <div class="card">
          <h3 class="section-title">Weekly Attendance Trends</h3>
          <div style="height:200px; margin-top:20px;">
            <svg viewBox="0 0 300 150" style="width:100%; height:100%;">
              <line x1="30" y1="20" x2="280" y2="20" stroke="var(--border-light)" stroke-dasharray="3 3"/>
              <line x1="30" y1="70" x2="280" y2="70" stroke="var(--border-light)" stroke-dasharray="3 3"/>
              <line x1="30" y1="120" x2="280" y2="120" stroke="var(--border-light)"/>
              
              <!-- Week bars -->
              <rect x="55" y="30" width="22" height="90" fill="var(--primary)" rx="2" class="bar-rect"><title>Week 1: 90%</title></rect>
              <rect x="115" y="20" width="22" height="100" fill="var(--secondary)" rx="2" class="bar-rect"><title>Week 2: 100%</title></rect>
              <rect x="175" y="40" width="22" height="80" fill="var(--accent)" rx="2" class="bar-rect"><title>Week 3: 80%</title></rect>
              <rect x="235" y="25" width="22" height="95" fill="var(--success)" rx="2" class="bar-rect"><title>Week 4: 95%</title></rect>
              
              <text x="48" y="138" font-size="8" font-weight="600" fill="var(--text-secondary)">Week 1</text>
              <text x="108" y="138" font-size="8" font-weight="600" fill="var(--text-secondary)">Week 2</text>
              <text x="168" y="138" font-size="8" font-weight="600" fill="var(--text-secondary)">Week 3</text>
              <text x="228" y="138" font-size="8" font-weight="600" fill="var(--text-secondary)">Week 4</text>
            </svg>
          </div>
        </div>
      </div>

      <!-- Streaks & Insights -->
      <div class="stats-grid" style="margin-top:24px; margin-bottom:24px;">
        <!-- Gamified Streak System -->
        <div class="card gamified-streak-card">
          <h3 class="section-title" style="color:var(--accent);">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:18px;height:18px;vertical-align:middle;margin-right:6px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            Attendance Streak System
          </h3>
          <div class="streak-metrics-grid">
            <div class="streak-metric-item">
              <span class="streak-val">15 Days</span>
              <div class="stat-label">Current Streak</div>
            </div>
            <div class="streak-metric-item">
              <span class="streak-val">32 Days</span>
              <div class="stat-label">Longest Streak</div>
            </div>
            <div class="streak-metric-item">
              <span class="streak-val" style="color:var(--primary);">June '26</span>
              <div class="stat-label">Best Month (96%)</div>
            </div>
          </div>
          <div style="margin-top:16px; display:flex; align-items:center; gap:10px; background-color:var(--bg-card); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
            <span style="font-size:1.5rem;">🏆</span>
            <div>
              <h4 style="font-size:0.85rem; font-weight:700;">Achievement Badge: Attendance Champion</h4>
              <p style="font-size:0.7rem; color:var(--text-secondary);">Unlocked by maintaining attendance > 90% for two terms.</p>
            </div>
          </div>
        </div>

        <!-- Attendance Insights -->
        <div class="card">
          <h3 class="section-title">Attendance Insights</h3>
          <ul style="list-style:none; display:flex; flex-direction:column; gap:12px; font-size:0.85rem;">
            <li style="display:flex; gap:10px; align-items:flex-start;">
              <span style="color:var(--success); font-size:1.1rem; line-height:1;">✔</span>
              <div>
                <strong>Excellent Attendance:</strong> Alexander maintains a 92.4% rate, well above the critical margin.
              </div>
            </li>
            <li style="display:flex; gap:10px; align-items:flex-start;">
              <span style="color:var(--primary); font-size:1.1rem; line-height:1;">🔥</span>
              <div>
                <strong>Perfect Streak:</strong> Active streak of 15 consecutive school days. Punctuality is excellent.
              </div>
            </li>
            <li style="display:flex; gap:10px; align-items:flex-start;">
              <span style="color:var(--warning); font-size:1.1rem; line-height:1;">⚠</span>
              <div>
                <strong>Upcoming Academic Risk:</strong> Missing one more Friday session would trigger warning letters for CS labs.
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Parent View Section & Export Options -->
      <div class="card parent-view-card" style="margin-bottom:24px;">
        <h3 class="section-title" style="color:var(--secondary);">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:18px;height:18px;vertical-align:middle;margin-right:6px;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          Attendance Summary For Parents
        </h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; font-size:0.85rem; margin-top:14px;">
          <div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:10px;">
              <li style="display:flex; justify-content:space-between;"><span style="color:var(--text-secondary);">Consistency Rating:</span><strong>Very High (95.2%)</strong></li>
              <li style="display:flex; justify-content:space-between;"><span style="color:var(--text-secondary);">Risk Status:</span><strong style="color:var(--success);">No Risk (Punctual)</strong></li>
            </ul>
          </div>
          <div>
            <span style="color:var(--text-secondary); display:block; font-weight:600; margin-bottom:4px;">Teacher Remarks:</span>
            <p style="font-size:0.8rem; font-style:italic; color:var(--text-secondary); line-height:1.4;">"Alexander is highly consistent in class attendance, showing proactive participation in morning loops." — Dr. Catherine Halsey (Grade Tutor)</p>
          </div>
        </div>
      </div>

      <!-- Export Options -->
      <div class="export-btn-group">
        <button class="btn btn-secondary" onclick="showToast('info', 'Preparing PDF download file...')">🖨 Print Summary Report</button>
        <button class="btn btn-secondary" onclick="showToast('success', 'Attendance spreadsheet exported to downloads folders.')">📥 Download Detailed Logs</button>
        <button class="btn btn-login" style="width:auto; padding:10px 20px;" onclick="showToast('success', 'Attendance summary shared with parents via SMS/Email link.')">✉ Share With Parent</button>
      </div>

    </div>
  `;
}

// C. SCHEDULES VIEW
let schedulesCountdownInterval = null;

window.switchSchedulesTab = function(tabName) {
  AppState.activeSchedulesTab = tabName;
  if (AppState.activeView === "schedules") {
    switchView("schedules");
  }
};

window.openExamDrawer = function(examId) {
  const e = AppState.examsData.find(x => x.id === examId);
  if (!e) return;

  const drawerBody = document.getElementById("exam-drawer-body");
  if (!drawerBody) return;

  let instructionsHTML = e.instructions.map(inst => `<li>📝 ${inst}</li>`).join("");

  drawerBody.innerHTML = `
    <span class="exam-drawer-tag ${e.priority.toLowerCase()}">${e.priority} Priority</span>
    <h2 style="font-size:1.4rem; font-weight:800; color:var(--primary); margin-top:8px; margin-bottom:4px;">${e.name}</h2>
    <p style="color:var(--text-secondary); font-size:0.8rem; margin-bottom:20px;">${e.type} • ${e.subject}</p>

    <!-- Location Stats -->
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px; font-size:0.8rem;">
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Classroom</span>
        <strong>${e.classroom}</strong>
      </div>
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Floor</span>
        <strong>${e.floor}</strong>
      </div>
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Hall Location</span>
        <strong>${e.hall}</strong>
      </div>
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Invigilator</span>
        <strong>${e.invigilator}</strong>
      </div>
    </div>

    <!-- Timing Stats -->
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px; font-size:0.8rem;">
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Reporting Time</span>
        <strong>${e.reportingTime}</strong>
      </div>
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Duration</span>
        <strong>${e.duration}</strong>
      </div>
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Marks Allocated</span>
        <strong>${e.marks}</strong>
      </div>
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Pass Criteria</span>
        <strong>${e.passCriteria}</strong>
      </div>
    </div>

    <!-- Instructions -->
    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem; font-weight:700; margin-bottom:6px;">Rules & Instructions</h4>
      <ul style="list-style:none; padding-left:0; font-size:0.8rem; line-height:1.4; color:var(--text-secondary); display:flex; flex-direction:column; gap:4px;">
        ${instructionsHTML}
      </ul>
    </div>

    <!-- Allowed Materials & Dress Code -->
    <div style="margin-bottom:20px; font-size:0.8rem;">
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); margin-bottom:8px; border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px; font-weight:500;">Allowed Materials</span>
        <strong>💼 ${e.materials}</strong>
      </div>
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px; font-weight:500;">Dress Code Requirements</span>
        <strong>👕 ${e.dressCode}</strong>
      </div>
    </div>

    <!-- Late Entry Rules -->
    <div style="margin-bottom:20px; font-size:0.8rem; color:var(--danger); background-color:rgba(239,68,68,0.05); padding:10px; border-radius:var(--radius-sm); border-left:3px solid var(--danger);">
      <strong>Late Entry Notice:</strong> ${e.lateEntry}
    </div>

    <!-- Teacher Notes -->
    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem; font-weight:700; margin-bottom:4px;">Special Announcement / Notes</h4>
      <p style="font-size:0.8rem; color:var(--text-secondary); font-style:italic; line-height:1.4;">"${e.notes}"</p>
    </div>

    <!-- Quick action inside drawer -->
    <button class="btn btn-login" style="margin-top:10px;" onclick="showToast('success', 'Study planner revisions activated.')">Start Prep Revision Session</button>
  `;

  document.getElementById("exam-drawer").classList.remove("hide");
};

window.closeExamDrawer = function() {
  document.getElementById("exam-drawer").classList.add("hide");
};

function getSchedulesHeaderHTML() {
  return `
    <div class="page-header schedules-header-ill">
      <div class="page-title-group">
        <h1>Schedules & Examinations</h1>
        <p>Stay prepared for every academic milestone.</p>
      </div>
      <div class="calendar-illustration">
        <svg viewBox="0 0 100 100" class="calendar-ill-svg" style="width:60px; height:60px; color:var(--primary);">
          <rect x="15" y="25" width="70" height="60" rx="10" fill="rgba(37,99,235,0.06)" stroke="currentColor" stroke-width="4"/>
          <path d="M15 45H85" stroke="currentColor" stroke-width="4"/>
          <circle cx="35" cy="15" r="5" fill="currentColor"/>
          <circle cx="65" cy="15" r="5" fill="currentColor"/>
          <rect x="30" y="55" width="12" height="12" rx="2" fill="var(--accent)"/>
          <rect x="58" y="55" width="12" height="12" rx="2" fill="var(--success)"/>
        </svg>
      </div>
    </div>
  `;
}

function getSchedulesTabsHTML() {
  return `
    <div class="schedules-tab-bar" style="display:flex; gap:12px; margin-bottom:24px; border-bottom:1px solid var(--border-light); padding-bottom:8px;">
      <button class="sub-tab-btn ${AppState.activeSchedulesTab === 'exams' ? 'active' : ''}" onclick="window.switchSchedulesTab('exams')" style="display:flex; align-items:center; gap:8px; padding:10px 16px; font-weight:600; font-size:0.85rem; border-radius:var(--radius-sm); border:1px solid transparent; color:var(--text-secondary); cursor:pointer; background:none;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
        Exam Dashboard
      </button>
      <button class="sub-tab-btn ${AppState.activeSchedulesTab === 'timetable' ? 'active' : ''}" onclick="window.switchSchedulesTab('timetable')" style="display:flex; align-items:center; gap:8px; padding:10px 16px; font-weight:600; font-size:0.85rem; border-radius:var(--radius-sm); border:1px solid transparent; color:var(--text-secondary); cursor:pointer; background:none;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        Class Timetable
      </button>
      <button class="sub-tab-btn ${AppState.activeSchedulesTab === 'calendar' ? 'active' : ''}" onclick="window.switchSchedulesTab('calendar')" style="display:flex; align-items:center; gap:8px; padding:10px 16px; font-weight:600; font-size:0.85rem; border-radius:var(--radius-sm); border:1px solid transparent; color:var(--text-secondary); cursor:pointer; background:none;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        Academic Event Calendar
      </button>
    </div>
  `;
}

function getAIRecommendationsHTML() {
  return `
    <div class="card ai-recommendations-card" style="border-top:4px solid var(--secondary);">
      <h3 class="section-title" style="color:var(--secondary); font-size:0.95rem; margin-bottom:12px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;vertical-align:middle;margin-right:6px;"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"></path></svg>
        AI-Inspired Prep Guidance
      </h3>
      <ul style="list-style:none; display:flex; flex-direction:column; gap:12px; font-size:0.8rem; padding:0; margin:0;">
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="color:var(--primary); font-size:1.1rem; line-height:1; flex-shrink:0;">💡</span>
          <div>
            <strong>Focus Area (Mathematics):</strong> Allocate at least 1.5 more study hours to *Calculus Integration by parts* before Thursday's practical exam.
          </div>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="color:var(--secondary); font-size:1.1rem; line-height:1; flex-shrink:0;">⚡</span>
          <div>
            <strong>Physics Solenoids Practice:</strong> Complete the electromagnetic flux mock worksheet. Your prep progress is currently at 65%.
          </div>
        </li>
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="color:var(--warning); font-size:1.1rem; line-height:1; flex-shrink:0;">🔍</span>
          <div>
            <strong>Chemistry Polymers Review:</strong> Re-examine Chapter 5 vulcanized rubber formulas (weakness flagged from previous homework cycles).
          </div>
        </li>
      </ul>
    </div>
  `;
}

function getPrepTrackerHTML() {
  return `
    <div class="card preparation-tracker-card card-hover-lift">
      <h3 class="section-title" style="font-size:0.95rem;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        Revision & Study Logs
      </h3>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:0.8rem; margin-top:10px;">
        <div style="background:var(--bg-main); padding:8px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
          <span style="display:block; color:var(--text-secondary); margin-bottom:2px; font-size:0.65rem;">Study Hours Logged</span>
          <strong style="font-size:1rem; color:var(--primary);">32 / 40 Hrs</strong>
        </div>
        <div style="background:var(--bg-main); padding:8px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
          <span style="display:block; color:var(--text-secondary); margin-bottom:2px; font-size:0.65rem;">Practice Tests Completed</span>
          <strong style="font-size:1rem; color:var(--success);">4 / 5 Tests</strong>
        </div>
        <div style="background:var(--bg-main); padding:8px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
          <span style="display:block; color:var(--text-secondary); margin-bottom:2px; font-size:0.65rem;">Revisions Completed</span>
          <strong style="font-size:1rem; color:var(--secondary);">2 / 3 Cycles</strong>
        </div>
        <div style="background:var(--bg-main); padding:8px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
          <span style="display:block; color:var(--text-secondary); margin-bottom:2px; font-size:0.65rem;">Syllabus Chapters Covered</span>
          <strong style="font-size:1rem; color:var(--accent);">12 / 15 Chapters</strong>
        </div>
      </div>
      <div style="margin-top:14px;">
        <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-secondary); margin-bottom:3px;">
          <span>Target Progress Index</span>
          <strong>80%</strong>
        </div>
        <div class="progress-bar-bg" style="height:6px;">
          <div class="progress-bar-fill" style="width:80%; background:linear-gradient(90deg, var(--primary), var(--accent));"></div>
        </div>
      </div>
    </div>
  `;
}

function getParentPanelHTML() {
  return `
    <div class="card parent-readiness-card card-hover-lift" style="border-left: 4px solid var(--secondary);">
      <h3 class="section-title" style="color:var(--secondary); font-size:0.95rem; margin-bottom:12px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;vertical-align:middle;margin-right:6px;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
        Parent Portal: Exam Readiness
      </h3>
      <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:12px; align-items:center; margin-top:10px;">
        <div style="text-align:center; padding:10px; background:rgba(79,70,229,0.04); border-radius:var(--radius-md); border:1px solid rgba(79,70,229,0.15);">
          <span style="font-size:1.4rem; font-weight:800; color:var(--secondary); display:block; line-height:1.1;">92.5%</span>
          <span style="display:block; font-size:0.55rem; color:var(--text-secondary); font-weight:700; text-transform:uppercase; margin-top:2px;">Readiness Score</span>
        </div>
        <div style="font-size:0.75rem; color:var(--text-secondary); line-height:1.35;">
          <strong style="color:var(--text-primary);">Tutor Remarks:</strong>
          <p style="font-style:italic; margin-top:2px; margin-bottom:0;">"Alexander is fully prepared for Maths and CS. Suggest monitoring Physics homework logs."</p>
        </div>
      </div>
      <div style="margin-top:12px; border-top:1px solid var(--border-light); padding-top:10px; font-size:0.72rem;">
        <span style="font-weight:700; display:block; margin-bottom:4px; color:var(--text-primary);">Parent Action Items:</span>
        <ul style="list-style:none; padding-left:0; display:flex; flex-direction:column; gap:4px; color:var(--text-secondary); margin:0;">
          <li>🔒 Verify that Hall Ticket has been downloaded.</li>
          <li>📅 Ensure reporting time of 08:30 AM is followed on June 11.</li>
          <li>📘 Study log shows 32 logged hours vs target 40 hours. Encourage final revisions.</li>
        </ul>
      </div>
    </div>
  `;
}

function getRoadmapHTML() {
  return `
    <div class="card exam-timeline-card animate-slide">
      <h3 class="section-title" style="font-size:0.95rem;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
        Academic Exam Roadmap
      </h3>
      <div class="roadmap-track">
        <div class="roadmap-step active">
          <div class="step-icon">✓</div>
          <div class="step-content">
            <h4>Registration</h4>
            <p>Completed on May 15</p>
          </div>
        </div>
        <div class="roadmap-step active">
          <div class="step-icon">✓</div>
          <div class="step-content">
            <h4>Hall Ticket Release</h4>
            <p>Released on June 1</p>
          </div>
        </div>
        <div class="roadmap-step current">
          <div class="step-icon">⚡</div>
          <div class="step-content">
            <h4>Revision Week</h4>
            <p>June 5 - June 10</p>
          </div>
        </div>
        <div class="roadmap-step">
          <div class="step-icon">○</div>
          <div class="step-content">
            <h4>Mock Tests</h4>
            <p>June 9 - June 10</p>
          </div>
        </div>
        <div class="roadmap-step">
          <div class="step-icon">○</div>
          <div class="step-content">
            <h4>Exam Day</h4>
            <p>June 11 onwards</p>
          </div>
        </div>
        <div class="roadmap-step">
          <div class="step-icon">○</div>
          <div class="step-content">
            <h4>Result Release</h4>
            <p>July 15</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function getSVGPerformanceChartsHTML() {
  return `
    <div class="analytics-grid-two animate-slide" style="margin-top:0;">
      <!-- Current vs Previous Line Chart -->
      <div class="card chart-card card-hover-lift">
        <h3 class="section-title" style="font-size:0.95rem;">Subject Performance: Current vs Previous</h3>
        <div class="svg-chart-container" style="height:160px; margin-top:10px;">
          <svg viewBox="0 0 300 150" style="width:100%; height:100%;">
            <line x1="30" y1="20" x2="280" y2="20" stroke="var(--border-light)" stroke-dasharray="3 3"/>
            <line x1="30" y1="70" x2="280" y2="70" stroke="var(--border-light)" stroke-dasharray="3 3"/>
            <line x1="30" y1="120" x2="280" y2="120" stroke="var(--border-light)"/>

            <!-- Current Line Path (Blue) -->
            <path d="M55 50 L110 75 L165 45 L220 30 L275 70" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round"/>
            <!-- Previous Line Path (Gray/Cement) -->
            <path d="M55 60 L110 70 L165 60 L220 50 L275 55" fill="none" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="4 4" stroke-linecap="round"/>

            <!-- Points dots -->
            <circle cx="55" cy="50" r="4" fill="var(--primary)"/>
            <circle cx="110" cy="75" r="4" fill="var(--primary)"/>
            <circle cx="165" cy="45" r="4" fill="var(--primary)"/>
            <circle cx="220" cy="30" r="4" fill="var(--primary)"/>
            <circle cx="275" cy="70" r="4" fill="var(--primary)"/>

            <text x="44" y="135" font-size="8" fill="var(--text-secondary)" font-weight="600">Math</text>
            <text x="99" y="135" font-size="8" fill="var(--text-secondary)" font-weight="600">Phys</text>
            <text x="154" y="135" font-size="8" fill="var(--text-secondary)" font-weight="600">Chem</text>
            <text x="212" y="135" font-size="8" fill="var(--text-secondary)" font-weight="600">CS</text>
            <text x="264" y="135" font-size="8" fill="var(--text-secondary)" font-weight="600">Eng</text>

            <text x="235" y="15" font-size="7" fill="var(--primary)" font-weight="700">● Current</text>
            <text x="180" y="15" font-size="7" fill="#64748B" font-weight="700">-- Previous</text>
          </svg>
        </div>
      </div>

      <!-- Monthly Progress bar chart -->
      <div class="card chart-card card-hover-lift">
        <h3 class="section-title" style="font-size:0.95rem;">Term-wise Growth Index</h3>
        <div class="svg-chart-container" style="height:160px; margin-top:10px;">
          <svg viewBox="0 0 300 150" style="width:100%; height:100%;">
            <line x1="30" y1="20" x2="280" y2="20" stroke="var(--border-light)" stroke-dasharray="3 3"/>
            <line x1="30" y1="70" x2="280" y2="70" stroke="var(--border-light)" stroke-dasharray="3 3"/>
            <line x1="30" y1="120" x2="280" y2="120" stroke="var(--border-light)"/>

            <rect x="50" y="45" width="22" height="75" fill="#94A3B8" rx="2" class="bar-rect"><title>Term 1: 75%</title></rect>
            <rect x="110" y="38" width="22" height="82" fill="var(--secondary)" rx="2" class="bar-rect"><title>Term 2: 82%</title></rect>
            <rect x="170" y="32" width="22" height="88" fill="var(--accent)" rx="2" class="bar-rect"><title>Term 3: 88%</title></rect>
            <rect x="230" y="27" width="22" height="93" fill="var(--success)" rx="2" class="bar-rect"><title>Term 4: 93%</title></rect>

            <text x="45" y="135" font-size="8" fill="var(--text-secondary)" font-weight="600">Term 1</text>
            <text x="105" y="135" font-size="8" fill="var(--text-secondary)" font-weight="600">Term 2</text>
            <text x="165" y="135" font-size="8" fill="var(--text-secondary)" font-weight="600">Term 3</text>
            <text x="225" y="135" font-size="8" fill="var(--text-secondary)" font-weight="600">Term 4</text>
          </svg>
        </div>
      </div>
    </div>
  `;
}

function getQuickActionsHTML() {
  return `
    <div class="schedules-quick-actions animate-fade" style="margin-bottom:24px; display:flex; gap:12px; flex-wrap:wrap; justify-content:flex-end;">
      <button class="btn btn-secondary" style="width:auto; padding:10px 16px; font-size:0.8rem; border-radius:var(--radius-sm);" onclick="showToast('success', 'Downloading hall ticket PDF...')">🪪 View Hall Ticket</button>
      <button class="btn btn-secondary" style="width:auto; padding:10px 16px; font-size:0.8rem; border-radius:var(--radius-sm);" onclick="showToast('success', 'Downloading complete exam timetable PDF...')">📥 Download Schedule</button>
      <button class="btn btn-secondary" style="width:auto; padding:10px 16px; font-size:0.8rem; border-radius:var(--radius-sm);" onclick="showToast('success', 'Downloading rules and guidelines PDF...')">📜 Download Exam Rules</button>
      <button class="btn btn-login" style="width:auto; padding:10px 16px; font-size:0.8rem; border-radius:var(--radius-sm);" onclick="showToast('info', 'Opening study planner...')">🚀 Start Revision</button>
    </div>
  `;
}

function getAlertsHTML() {
  return `
    <div class="exam-alerts-center" style="margin-bottom:24px; display:flex; flex-direction:column; gap:10px;">
      <div class="exam-alert-banner urgent animate-fade" style="display:flex; align-items:center; justify-content:space-between; background-color:rgba(239,68,68,0.05); border-left:4px solid var(--danger); padding:12px; border-radius:var(--radius-sm); font-size:0.8rem;">
        <div>
          <span class="alert-badge urgent" style="background:var(--danger); color:#FFFFFF; font-size:0.6rem; font-weight:700; padding:2px 6px; border-radius:var(--radius-sm); margin-right:8px; text-transform:uppercase;">URGENT</span>
          <span class="alert-text"><strong>Calculus Practical Exam</strong> is in 2 days (June 11, 2026). Hall ticket released!</span>
        </div>
        <button class="btn-alert-dismiss" onclick="this.parentElement.remove()" style="color:var(--text-secondary); cursor:pointer; font-weight:bold; font-size:0.85rem; border:none; background:none;">✖</button>
      </div>
      <div class="exam-alert-banner info animate-fade" style="display:flex; align-items:center; justify-content:space-between; background-color:rgba(37,99,235,0.05); border-left:4px solid var(--primary); padding:12px; border-radius:var(--radius-sm); font-size:0.8rem;">
        <div>
          <span class="alert-badge info" style="background:var(--primary); color:#FFFFFF; font-size:0.6rem; font-weight:700; padding:2px 6px; border-radius:var(--radius-sm); margin-right:8px; text-transform:uppercase;">INFO</span>
          <span class="alert-text"><strong>Physics Syllabus Updated:</strong> Electromagnetic flux and solenoid coils graphs evaluations guides added.</span>
        </div>
        <button class="btn-alert-dismiss" onclick="this.parentElement.remove()" style="color:var(--text-secondary); cursor:pointer; font-weight:bold; font-size:0.85rem; border:none; background:none;">✖</button>
      </div>
    </div>
  `;
}

function getAcademicEventCalendarHTML() {
  const events = {
    11: { title: "Maths Calculus Practical", type: "exam" },
    13: { title: "Physics Solenoids Test", type: "exam" },
    16: { title: "Parent Teacher Meeting", type: "meeting" },
    18: { title: "Chemistry Polymers Exam", type: "exam" },
    19: { title: "Annual Science Fair", type: "fair" },
    20: { title: "Sports Meet Day", type: "sports" },
    22: { title: "Mid-Term Academic Break", type: "holiday" },
    23: { title: "CS SQL Queries Test", type: "exam" },
    27: { title: "Annual Cultural Day", type: "annual" },
    29: { title: "Maths Olympiad Exam", type: "exam" }
  };

  let cellsHTML = "";
  
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let headersHTML = dayNames.map(d => `<div class="calendar-event-day-name">${d}</div>`).join("");

  for (let d = 1; d <= 30; d++) {
    const isWeekend = (d === 6 || d === 7 || d === 13 || d === 14 || d === 20 || d === 21 || d === 27 || d === 28);
    let cellClass = "event-day-cell";
    let eventHTML = "";
    
    if (isWeekend) {
      cellClass += " weekend-holiday";
    }

    if (events[d]) {
      const ev = events[d];
      cellClass += ` ${ev.type}-event`;
      eventHTML = `<div class="event-badge">${ev.title}</div>`;
    } else if (isWeekend) {
      eventHTML = `<div class="event-badge weekend">Weekly Off</div>`;
    }

    cellsHTML += `
      <div class="${cellClass}">
        <span class="day-num">${d}</span>
        <div class="events-container">${eventHTML}</div>
      </div>
    `;
  }

  return `
    <div class="card event-calendar-card animate-slide">
      <h3 class="section-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        Academic Event Calendar: June 2026
      </h3>
      <div class="event-calendar-legend" style="display:flex; flex-wrap:wrap; gap:12px; font-size:0.75rem; margin-bottom:14px; border-bottom:1px solid var(--border-light); padding-bottom:8px;">
        <div class="legend-color-item" style="display:flex; align-items:center; gap:4px;"><span class="color-dot exam-dot" style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:#3B82F6;"></span>Exam</div>
        <div class="legend-color-item" style="display:flex; align-items:center; gap:4px;"><span class="color-dot meeting-dot" style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:#F59E0B;"></span>Meeting</div>
        <div class="legend-color-item" style="display:flex; align-items:center; gap:4px;"><span class="color-dot fair-dot" style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:#10B981;"></span>Science Fair</div>
        <div class="legend-color-item" style="display:flex; align-items:center; gap:4px;"><span class="color-dot sports-dot" style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:#06B6D4;"></span>Sports Meet</div>
        <div class="legend-color-item" style="display:flex; align-items:center; gap:4px;"><span class="color-dot holiday-dot" style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:#64748B;"></span>Holiday</div>
        <div class="legend-color-item" style="display:flex; align-items:center; gap:4px;"><span class="color-dot annual-dot" style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:#4F46E5;"></span>Cultural Day</div>
      </div>
      <div class="event-calendar-grid">
        ${headersHTML}
        ${cellsHTML}
      </div>
    </div>
  `;
}

function getSchedulesHTML() {
  if (AppState.activeSchedulesTab === "timetable") {
    return `
      <div class="schedules-view animate-fade">
        ${getSchedulesHeaderHTML()}
        ${getSchedulesTabsHTML()}
        
        <div class="card timetable-card-wrapper-box animate-slide" style="overflow-x:auto;">
          <div class="timetable-grid">
            <div class="timetable-header-cell">Time</div>
            <div class="timetable-header-cell">Monday</div>
            <div class="timetable-header-cell">Tuesday</div>
            <div class="timetable-header-cell">Wednesday</div>
            <div class="timetable-header-cell">Thursday</div>
            <div class="timetable-header-cell">Friday</div>

            <!-- Period 1 -->
            <div class="timetable-time-cell">09:00 - 10:00</div>
            <div class="timetable-slot maths">
              <span class="slot-subject">Mathematics</span>
              <span class="slot-teacher">Mrs. Rose Vance</span>
              <span class="slot-room">Room 304</span>
            </div>
            <div class="timetable-slot physics">
              <span class="slot-subject">Physics</span>
              <span class="slot-teacher">Dr. Catherine Halsey</span>
              <span class="slot-room">Lab 3B</span>
            </div>
            <div class="timetable-slot maths">
              <span class="slot-subject">Mathematics</span>
              <span class="slot-teacher">Mrs. Rose Vance</span>
              <span class="slot-room">Room 304</span>
            </div>
            <div class="timetable-slot english">
              <span class="slot-subject">English Lit.</span>
              <span class="slot-teacher">Dr. Sarah Connor</span>
              <span class="slot-room">Room 102</span>
            </div>
            <div class="timetable-slot cs">
              <span class="slot-subject">Comp Science</span>
              <span class="slot-teacher">Mr. Alan Turing</span>
              <span class="slot-room">Tech Center 1</span>
            </div>

            <!-- Period 2 -->
            <div class="timetable-time-cell">10:15 - 11:15</div>
            <div class="timetable-slot cs">
              <span class="slot-subject">Comp Science</span>
              <span class="slot-teacher">Mr. Alan Turing</span>
              <span class="slot-room">Tech Center 1</span>
            </div>
            <div class="timetable-slot english">
              <span class="slot-subject">English Lit.</span>
              <span class="slot-teacher">Dr. Sarah Connor</span>
              <span class="slot-room">Room 102</span>
            </div>
            <div class="timetable-slot chem">
              <span class="slot-subject">Chemistry</span>
              <span class="slot-teacher">Dr. Bruce Banner</span>
              <span class="slot-room">Chemistry Lab A</span>
            </div>
            <div class="timetable-slot maths">
              <span class="slot-subject">Mathematics</span>
              <span class="slot-teacher">Mrs. Rose Vance</span>
              <span class="slot-room">Room 304</span>
            </div>
            <div class="timetable-slot physics">
              <span class="slot-subject">Physics</span>
              <span class="slot-teacher">Dr. Catherine Halsey</span>
              <span class="slot-room">Lecture Hall 3B</span>
            </div>

            <!-- Lunch Break row -->
            <div class="timetable-time-cell" style="background-color:rgba(0,0,0,0.03);">11:15 - 12:15</div>
            <div colspan="5" style="grid-column: span 5; display:flex; align-items:center; justify-content:center; font-weight:700; color:var(--text-secondary); background-color:rgba(0,0,0,0.02); border-radius:var(--radius-sm); font-size:0.8rem; letter-spacing:3px; text-transform:uppercase;">Lunch Interval</div>

            <!-- Period 3 -->
            <div class="timetable-time-cell">12:15 - 01:15</div>
            <div class="timetable-slot chem">
              <span class="slot-subject">Chemistry</span>
              <span class="slot-teacher">Dr. Bruce Banner</span>
              <span class="slot-room">Lab Room C</span>
            </div>
            <div class="timetable-slot maths">
              <span class="slot-subject">Mathematics</span>
              <span class="slot-teacher">Mrs. Rose Vance</span>
              <span class="slot-room">Room 304</span>
            </div>
            <div class="timetable-slot english">
              <span class="slot-subject">English Lit.</span>
              <span class="slot-teacher">Dr. Sarah Connor</span>
              <span class="slot-room">Room 102</span>
            </div>
            <div class="timetable-slot cs">
              <span class="slot-subject">Comp Science</span>
              <span class="slot-teacher">Mr. Alan Turing</span>
              <span class="slot-room">Tech Center 1</span>
            </div>
            <div class="timetable-slot physics">
              <span class="slot-subject">Physics</span>
              <span class="slot-teacher">Dr. Catherine Halsey</span>
              <span class="slot-room">Lab 3B</span>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (AppState.activeSchedulesTab === "calendar") {
    return `
      <div class="schedules-view animate-fade">
        ${getSchedulesHeaderHTML()}
        ${getSchedulesTabsHTML()}
        ${getAcademicEventCalendarHTML()}
      </div>
    `;
  }

  // Exam Dashboard
  const totalExams = AppState.examsData.length;
  const examsThisMonth = AppState.examsData.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === 5 && d.getFullYear() === 2026;
  }).length;
  const completedExams = AppState.previousExams.length;

  let examsCardsHTML = "";
  AppState.examsData.forEach(e => {
    let glowClass = e.priority === "High" ? "glow-soft-urgent" : "";
    let priorityClass = e.priority.toLowerCase();
    
    examsCardsHTML += `
      <div class="exam-card card-hover-lift ${glowClass}" onclick="window.openExamDrawer('${e.id}')" style="background:var(--bg-card); border:1.5px solid var(--border-light); border-radius:var(--radius-md); padding:20px; cursor:pointer; position:relative; transition:all 0.3s cubic-bezier(0.16, 1, 0.3, 1);">
        <div class="exam-card-header-row" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span class="exam-priority-badge ${priorityClass}">${e.priority} Priority</span>
          <span class="exam-mode-tag" style="font-size:0.7rem; font-weight:600; color:var(--text-secondary); background:var(--bg-main); padding:2px 8px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">${e.mode}</span>
        </div>
        <h3 class="exam-title-name" style="font-size:0.95rem; font-weight:700; margin-bottom:4px; margin-top:0;">${e.name}</h3>
        <p class="exam-subtitle-desc" style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:12px; margin-top:0;">${e.type} • ${e.subject}</p>
        
        <!-- Countdown Ticker -->
        <div class="exam-countdown-ticker-box" style="background:var(--bg-main); padding:8px 12px; border-radius:var(--radius-sm); border:1px solid var(--border-light); margin-bottom:12px;">
          <span class="ticker-label" style="display:block; font-size:0.65rem; color:var(--text-secondary); font-weight:600; margin-bottom:4px;">Time Remaining:</span>
          <div class="exam-countdown-ticker" id="ticker-${e.id}" data-date="${e.date} ${e.time}" style="display:flex; gap:8px;">
            <div class="countdown-loading-dots"><span></span><span></span><span></span></div>
          </div>
        </div>

        <!-- Progress bar of preparation -->
        <div style="margin-top:10px;">
          <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-secondary); margin-bottom:3px;">
            <span>Preparation Progress</span>
            <strong>${e.prepProgress}%</strong>
          </div>
          <div class="progress-bar-bg" style="height:5px;">
            <div class="progress-bar-fill" style="width:${e.prepProgress}%;"></div>
          </div>
        </div>

        <div class="exam-card-meta-row" style="margin-top:12px; padding-top:8px; border-top:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center; font-size:0.72rem; color:var(--text-secondary);">
          <span>Due: ${e.date}</span>
          <span style="color:var(--primary); font-weight:700;">Details ➜</span>
        </div>
      </div>
    `;
  });

  let previousExamsHTML = "";
  AppState.previousExams.forEach(pe => {
    previousExamsHTML += `
      <div class="previous-exam-row" style="display:flex; justify-content:space-between; align-items:center; padding:12px; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:var(--bg-card); margin-bottom:8px;">
        <div class="info">
          <h4 style="font-size:0.85rem; font-weight:700; margin:0;">${pe.name}</h4>
          <span style="font-size:0.7rem; color:var(--text-secondary);">Completed: ${pe.date}</span>
        </div>
        <div class="score-details" style="display:flex; align-items:center; gap:16px;">
          <span class="marks" style="font-size:0.8rem; color:var(--text-primary);"><strong>${pe.marks}</strong> / ${pe.maxMarks}</span>
          <span class="grade-badge a" style="background-color:rgba(34,197,94,0.1); color:var(--success); font-weight:700; font-size:0.75rem; padding:2px 8px; border-radius:var(--radius-sm);">${pe.grade}</span>
          <span class="rank-badge" style="font-size:0.75rem; font-weight:700; color:var(--primary);">${pe.rank}</span>
          <span class="status-indicator success" style="font-size:0.7rem; background-color:rgba(34,197,94,0.08); color:var(--success); padding:2px 6px; border-radius:var(--radius-sm); font-weight:600;">${pe.performance}</span>
        </div>
      </div>
    `;
  });

  return `
    <div class="schedules-view animate-fade">
      ${getSchedulesHeaderHTML()}
      ${getSchedulesTabsHTML()}
      
      <!-- Quick Actions -->
      ${getQuickActionsHTML()}
      
      <!-- Alerts -->
      ${getAlertsHTML()}
      
      <!-- Summary Stats Grid -->
      <div class="stats-grid" style="margin-bottom: 24px;">
        <div class="card stat-card card-hover-lift" style="border-top: 4px solid var(--primary);">
          <div class="stat-icon primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          </div>
          <div>
            <div class="stat-number">${totalExams}</div>
            <div class="stat-label">Upcoming Exams</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top: 4px solid var(--secondary);">
          <div class="stat-icon secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          </div>
          <div>
            <div class="stat-number">${examsThisMonth}</div>
            <div class="stat-label">Exams This Month</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top: 4px solid var(--warning);">
          <div class="stat-icon warning">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </div>
          <div>
            <div class="stat-number">2 Days</div>
            <div class="stat-label">Until Next Exam</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top: 4px solid var(--success);">
          <div class="stat-icon success">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </div>
          <div>
            <div class="stat-number">${completedExams}</div>
            <div class="stat-label">Completed Exams</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top: 4px solid var(--accent);">
          <div class="stat-number" style="color:var(--accent); font-size:1.45rem;">92.5%</div>
          <div class="stat-label">Average Performance</div>
        </div>
      </div>

      <!-- Main Columns: Exams vs Logs/Roadmaps -->
      <div class="home-layout" style="grid-template-columns: 1.6fr 1fr; margin-bottom: 24px; gap: 24px;">
        
        <!-- Left: Exams Grid -->
        <div>
          <h3 class="section-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            Exam Schedule Registry
          </h3>
          <div class="exams-cards-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:16px;">
            ${examsCardsHTML}
          </div>
        </div>
        
        <!-- Right: AI Recommendations & Study Log -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          ${getAIRecommendationsHTML()}
          ${getPrepTrackerHTML()}
          ${getParentPanelHTML()}
        </div>
        
      </div>

      <!-- Roadmap & Graphs Grid -->
      <div class="home-layout" style="grid-template-columns: 1fr 1.6fr; margin-bottom: 24px; gap:24px;">
        <!-- Roadmap Timeline -->
        ${getRoadmapHTML()}
        
        <!-- SVG Charts Grid -->
        ${getSVGPerformanceChartsHTML()}
      </div>

      <!-- Previous Exams Section -->
      <div class="card" style="margin-bottom:24px;">
        <h3 class="section-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          Previous Exams Performance Records
        </h3>
        <div class="previous-exams-list">
          ${previousExamsHTML}
        </div>
      </div>
      
    </div>
  `;
}

window.bindSchedulesEvents = function() {
  if (schedulesCountdownInterval) {
    clearInterval(schedulesCountdownInterval);
  }

  if (AppState.activeSchedulesTab === "exams") {
    const updateCountdowns = () => {
      const countdownEls = document.querySelectorAll(".exam-countdown-ticker");
      if (countdownEls.length === 0) {
        clearInterval(schedulesCountdownInterval);
        return;
      }
      
      const now = new Date().getTime();
      countdownEls.forEach(el => {
        const dateStr = el.getAttribute("data-date");
        const examTime = new Date(dateStr).getTime();
        const diff = examTime - now;

        if (diff <= 0) {
          el.innerHTML = `<span class="countdown-unit expired" style="font-size:0.75rem; font-weight:700; color:var(--danger);">Exam In Progress / Completed</span>`;
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);

        el.innerHTML = `
          <div class="countdown-block" style="display:flex; flex-direction:column; align-items:center; background:var(--bg-card); border:1px solid var(--border-light); padding:4px 8px; border-radius:var(--radius-sm); min-width:44px;"><span class="num" style="font-size:0.95rem; font-weight:800; color:var(--primary); line-height:1.1;">${days}</span><span class="label" style="font-size:0.55rem; color:var(--text-secondary); text-transform:uppercase; font-weight:700;">Days</span></div>
          <div class="countdown-block" style="display:flex; flex-direction:column; align-items:center; background:var(--bg-card); border:1px solid var(--border-light); padding:4px 8px; border-radius:var(--radius-sm); min-width:44px;"><span class="num" style="font-size:0.95rem; font-weight:800; color:var(--primary); line-height:1.1;">${hours}</span><span class="label" style="font-size:0.55rem; color:var(--text-secondary); text-transform:uppercase; font-weight:700;">Hrs</span></div>
          <div class="countdown-block" style="display:flex; flex-direction:column; align-items:center; background:var(--bg-card); border:1px solid var(--border-light); padding:4px 8px; border-radius:var(--radius-sm); min-width:44px;"><span class="num" style="font-size:0.95rem; font-weight:800; color:var(--primary); line-height:1.1;">${mins}</span><span class="label" style="font-size:0.55rem; color:var(--text-secondary); text-transform:uppercase; font-weight:700;">Mins</span></div>
          <div class="countdown-block" style="display:flex; flex-direction:column; align-items:center; background:var(--bg-card); border:1px solid var(--border-light); padding:4px 8px; border-radius:var(--radius-sm); min-width:44px;"><span class="num" style="font-size:0.95rem; font-weight:800; color:var(--primary); line-height:1.1;">${secs}</span><span class="label" style="font-size:0.55rem; color:var(--text-secondary); text-transform:uppercase; font-weight:700;">Secs</span></div>
        `;
      });
    };

    updateCountdowns();
    schedulesCountdownInterval = setInterval(updateCountdowns, 1000);
  }

  const closeBtn = document.getElementById("exam-drawer-close");
  if (closeBtn) {
    closeBtn.onclick = () => window.closeExamDrawer();
  }
};

// D. SYLLABUS TRACK VIEW

// Premium Multi-Class Academic Syllabus Database
const SyllabusDatabase = {
  "Class 12-A": [
    {
      id: "maths-12",
      name: "Mathematics",
      teacher: "Mrs. Rose Vance",
      icon: "📐",
      lastUpdated: "2026-06-08",
      readiness: 85,
      chapters: [
        {
          num: 1,
          name: "Relations and Functions",
          topicsCount: 4,
          hours: 10,
          difficulty: "Medium",
          status: "Completed",
          notes: "Class test completed. Key concepts mastered.",
          resources: ["Functions_Guide.pdf", "Inverse_Mapp_Video"],
          objectives: "Deduce mappings, domain ranges, and injectivity bounds.",
          outcomes: "Solve composite equations and verify injective properties.",
          covered: ["Binary Relations", "One-to-One functions", "Onto mappings"],
          remaining: [],
          refNotes: "Textbook pg 1-25.",
          materials: "Relations workbook, composite function flashcards",
          questions: ["Define equivalence relations.", "Check if f(x) = x^2 is injective."],
          weightage: "8% (4 Marks)",
          revision: "Done"
        },
        {
          num: 2,
          name: "Integration & Calculus",
          topicsCount: 6,
          hours: 18,
          difficulty: "Hard",
          status: "Teaching",
          notes: "Focus on definite integral substitutions. Homework 10.4.",
          resources: ["Limits_Calculus.pdf", "Integration_By_Parts_Hints"],
          objectives: "Analyze definite and indefinite integration techniques.",
          outcomes: "Compute area under curves and evaluate complex bounds.",
          covered: ["Integration by Substitution", "Integration by Parts", "Trigonometric Integrals"],
          remaining: ["Definite Integrals", "Partial Fractions", "Numerical Approximations"],
          refNotes: "Textbook chapter 7.",
          materials: "Integration formula cheat sheet",
          questions: ["Evaluate integral of x * e^x dx.", "Find the area bounded by y=x and y=x^2."],
          weightage: "24% (12 Marks)",
          revision: "Required"
        },
        {
          num: 3,
          name: "Differential Equations",
          topicsCount: 5,
          hours: 12,
          difficulty: "Hard",
          status: "Upcoming",
          notes: "Requires solid integration foundation. Scheduled for mid-June.",
          resources: ["DiffEq_Intro.pdf"],
          objectives: "Solve first order ordinary differential equations.",
          outcomes: "Model growth/decay parameters mathematically.",
          covered: [],
          remaining: ["Variable Separable Method", "Homogeneous Equations", "Linear Diff Equations", "Applications"],
          refNotes: "Textbook chapter 9.",
          materials: "None uploaded yet",
          questions: ["Solve dy/dx = y/x.", "Define order and degree of a differential equation."],
          weightage: "12% (6 Marks)",
          revision: "Pending"
        },
        {
          num: 4,
          name: "Probability",
          topicsCount: 6,
          hours: 14,
          difficulty: "Medium",
          status: "Revision",
          notes: "Solve Bayes theorem examples. Test on Friday.",
          resources: ["Probability_Bayes.pdf", "Conditional_Prob_Worksheet"],
          objectives: "Apply conditional probability and Bayes theorem to statistical events.",
          outcomes: "Deduce compound event distributions.",
          covered: ["Conditional Probability", "Multiplication Theorem", "Independent Events"],
          remaining: ["Bayes Theorem", "Random Variables", "Bernoulli Trials"],
          refNotes: "Textbook chapter 13.",
          materials: "Bayes flowchart and probability tree diagrams",
          questions: ["Explain Bayes Theorem formula parameters.", "Solve the three cards probability puzzle."],
          weightage: "16% (8 Marks)",
          revision: "Required"
        }
      ]
    },
    {
      id: "physics-12",
      name: "Science (Physics)",
      teacher: "Dr. Catherine Halsey",
      icon: "⚡",
      lastUpdated: "2026-06-09",
      readiness: 72,
      chapters: [
        {
          num: 1,
          name: "Electrostatics",
          topicsCount: 5,
          hours: 14,
          difficulty: "Medium",
          status: "Completed",
          notes: "Excellent lab report simulation data. Exam readiness high.",
          resources: ["Coulombs_Law.pdf", "Capacitor_Basics_Notes"],
          objectives: "Examine static charge interactions and capacitor modifiers.",
          outcomes: "Calculate dielectric capacitance values.",
          covered: ["Coulomb's Law", "Electric Fields", "Gauss Theorem", "Dielectric Capacitors"],
          remaining: [],
          refNotes: "HC Verma Vol II Ch 24.",
          materials: "Capacitor simulator link",
          questions: ["State Gauss Law mathematically.", "Explain why dielectrics increase capacitance."],
          weightage: "15% (7 Marks)",
          revision: "Done"
        },
        {
          num: 2,
          name: "Magnetic Effects of Current",
          topicsCount: 6,
          hours: 16,
          difficulty: "Hard",
          status: "Teaching",
          notes: "Focus on solenoid magnetic field loops. Physics weekly test tomorrow.",
          resources: ["Solenoid_Flux.pdf", "Ampere_Circuital_Law"],
          objectives: "Analyze magnetic induction patterns generated by electrical currents.",
          outcomes: "Deduce Biot-Savart force values.",
          covered: ["Biot-Savart Law", "Ampere's Circuital Law", "Force on Moving Charges"],
          remaining: ["Solenoids", "Electromagnetic Flux", "Faraday's Law"],
          refNotes: "HC Verma Ch 29.",
          materials: "Magnetic field lines modeling worksheet",
          questions: ["State Ampere's Circuital Law.", "Derive magnetic field formula inside a solenoid."],
          weightage: "20% (10 Marks)",
          revision: "Required"
        },
        {
          num: 3,
          name: "Optics & Light Waves",
          topicsCount: 6,
          hours: 15,
          difficulty: "Hard",
          status: "Upcoming",
          notes: "Prism ray optics lab guidelines will be shared.",
          resources: ["Ray_Optics.pdf"],
          objectives: "Verify refraction properties through prisms and spherical lenses.",
          outcomes: "Explain wave interference patterns in double slit.",
          covered: [],
          remaining: ["Spherical Refraction", "Lens Maker Formula", "Prism Refraction", "Wavefronts"],
          refNotes: "HC Verma Ch 36.",
          materials: "Ray-optics simulation lab guide",
          questions: ["Derive lens maker's formula.", "State Huygens wave propagation principles."],
          weightage: "20% (10 Marks)",
          revision: "Pending"
        }
      ]
    },
    {
      id: "chemistry-12",
      name: "Science (Chemistry)",
      teacher: "Dr. Bruce Banner",
      icon: "🧪",
      lastUpdated: "2026-06-07",
      readiness: 90,
      chapters: [
        {
          num: 1,
          name: "Polymers & Biomolecules",
          topicsCount: 5,
          hours: 12,
          difficulty: "Medium",
          status: "Completed",
          notes: "Excellent performance in polymer worksheets.",
          resources: ["Polymers_Guide.pdf"],
          objectives: "Learn organic polymer structures and biomass compositions.",
          outcomes: "State vulcanization chemical reactions.",
          covered: ["Natural vs Synthetic Polymers", "Polymerization types", "Polypeptides", "Proteins"],
          remaining: [],
          refNotes: "NCERT Chemistry Ch 15.",
          materials: "Polymer structure diagrams",
          questions: ["Define vulcanization of rubber.", "Distinguish between addition and condensation polymers."],
          weightage: "15% (7 Marks)",
          revision: "Done"
        },
        {
          num: 2,
          name: "Chemical Kinetics",
          topicsCount: 5,
          hours: 12,
          difficulty: "Medium",
          status: "Completed",
          notes: "Lab experiment on reaction rates completed.",
          resources: ["Chemical_Kinetics.pdf"],
          objectives: "Determine rates of reactions, rate constants, and activation energies.",
          outcomes: "Apply Arrhenius equation parameters.",
          covered: ["Rate of Reaction", "Order of Reaction", "Molecularity", "Arrhenius Equation"],
          remaining: [],
          refNotes: "NCERT Ch 4.",
          materials: "Reaction rates spreadsheets templates",
          questions: ["Derive integrated rate equation for a first-order reaction.", "Define activation energy."],
          weightage: "15% (7 Marks)",
          revision: "Done"
        }
      ]
    },
    {
      id: "cs-12",
      name: "Computer Science",
      teacher: "Mr. Alan Turing",
      icon: "💻",
      lastUpdated: "2026-06-09",
      readiness: 95,
      chapters: [
        {
          num: 1,
          name: "Database Concepts & SQL",
          topicsCount: 6,
          hours: 15,
          difficulty: "Easy",
          status: "Completed",
          notes: "SQL queries assignment submitted. 100% completion rate.",
          resources: ["SQL_Cheatsheet.pdf", "Joins_Visualizer"],
          objectives: "Learn relational database architectures and SQL commands.",
          outcomes: "Design nested joins and group aggregate calculations.",
          covered: ["Relational Model", "SQL Commands", "Aggregate Functions", "Nested Queries", "Table Joins"],
          remaining: [],
          refNotes: "Class CS notes Book 2.",
          materials: "SQLite console sandbox credentials",
          questions: ["Explain difference between Inner and Left Join.", "Write a query to find duplicates using Group By."],
          weightage: "20% (10 Marks)",
          revision: "Done"
        },
        {
          num: 2,
          name: "Computer Networks",
          topicsCount: 5,
          hours: 10,
          difficulty: "Medium",
          status: "Teaching",
          notes: "Current topic: TCP/IP vs OSI layers.",
          resources: ["Networks_IP.pdf"],
          objectives: "Examine data transmission models and network packet routing.",
          outcomes: "Describe IP addressing protocols.",
          covered: ["OSI Layer Model", "TCP/IP Protocol Suite", "Network Topologies"],
          remaining: ["IP Addressing", "DNS & DHCP Protocols"],
          refNotes: "Class CS notes Ch 12.",
          materials: "Packet tracer network setups files",
          questions: ["Differentiate between TCP and UDP protocols.", "What is the function of a DNS server?"],
          weightage: "15% (7 Marks)",
          revision: "Required"
        }
      ]
    },
    {
      id: "english-12",
      name: "English Literature",
      teacher: "Dr. Sarah Connor",
      icon: "📘",
      lastUpdated: "2026-06-05",
      readiness: 90,
      chapters: [
        {
          num: 1,
          name: "Shelley's Frankenstein",
          topicsCount: 4,
          hours: 8,
          difficulty: "Easy",
          status: "Completed",
          notes: "Frankenstein critical essay submitted and marked A+.",
          resources: ["Frankenstein_Essay_Guide.pdf"],
          objectives: "Analyze themes of scientific responsibility and isolation in Frankenstein.",
          outcomes: "Examine Victor Frankenstein's hubs characteristics.",
          covered: ["Character Analysis", "Theme of Nature", "Victor's Ambition", "The Monster's Journey"],
          remaining: [],
          refNotes: "Textbook Study Guides Ch 1-20.",
          materials: "Theme audio discussions clips",
          questions: ["Discuss Victor Frankenstein as a tragic hero.", "How does isolation affect the creature's humanity?"],
          weightage: "12% (6 Marks)",
          revision: "Done"
        },
        {
          num: 2,
          name: "Shakespeare's Tempest",
          topicsCount: 5,
          hours: 12,
          difficulty: "Medium",
          status: "Teaching",
          notes: "Review Prospero's soliloquy lines.",
          resources: ["Tempest_Syllabus.pdf"],
          objectives: "Examine colonisation, power, and forgiveness in The Tempest.",
          outcomes: "Interpret Prospero's magic symbolism.",
          covered: ["Act I Scene Analysis", "Act II Scene Analysis", "Caliban & Ariel Roles"],
          remaining: ["Act III & IV Scenes", "Act V Prospero's Soliloquy"],
          refNotes: "Tempest Annotated Edition.",
          materials: "Globe theatre live performance link",
          questions: ["Analyze the theme of magic and power in The Tempest.", "Discuss Caliban's characterization as a colonized subject."],
          weightage: "18% (9 Marks)",
          revision: "Required"
        }
      ]
    },
    {
      id: "hindi-12",
      name: "Hindi Language",
      teacher: "Mr. Rajesh Kumar",
      icon: "🖋",
      lastUpdated: "2026-06-08",
      readiness: 50,
      chapters: [
        {
          num: 1,
          name: "Panch Parmeshwar",
          topicsCount: 3,
          hours: 6,
          difficulty: "Easy",
          status: "Completed",
          notes: "Premchand story character study completed.",
          resources: ["Panch_Parmeshwar_Summary.pdf"],
          objectives: "Analyze Premchand's writing style and social themes.",
          outcomes: "Interpret moral justice decisions in village panchayats.",
          covered: ["Story Reading", "Character Analysis", "Grammar exercises"],
          remaining: [],
          refNotes: "Hindi Text Book Ch 1.",
          materials: "None",
          questions: ["Panch Parmeshwar kahani ka uddeshya spasht kijiye.", "Alagu Chaudhary aur Jumman Sheikh ki dosti par prakash daliye."],
          weightage: "10% (5 Marks)",
          revision: "Done"
        },
        {
          num: 2,
          name: "Hindi Vyakaran (Grammar)",
          topicsCount: 5,
          hours: 10,
          difficulty: "Medium",
          status: "Teaching",
          notes: "Focusing on Karak and Sandhi rules.",
          resources: ["Hindi_Grammar_Rules.pdf"],
          objectives: "Understand Hindi sentence syntax, verb cases, and join rules.",
          outcomes: "Identify and resolve Sandhi patterns in sentences.",
          covered: ["Karak Rules", "Sandhi basics"],
          remaining: ["Samas rules", "Upsarg aur Pratyay", "Sentences correction"],
          refNotes: "Hindi Vyakaran Book Ch 4.",
          materials: "Sentence correction templates sheets",
          questions: ["Sandhi aur Samas mein kya antar hai?", "Karak ke bhedon ko udaharan sahit samjhaiye."],
          weightage: "15% (7 Marks)",
          revision: "Required"
        }
      ]
    }
  ],
  "Class 10-A": [
    {
      id: "maths-10",
      name: "Mathematics",
      teacher: "Mrs. Rose Vance",
      icon: "📐",
      lastUpdated: "2026-06-05",
      readiness: 90,
      chapters: [
        {
          num: 1,
          name: "Quadratic Equations",
          topicsCount: 4,
          hours: 8,
          difficulty: "Medium",
          status: "Completed",
          notes: "Formula methods test completed.",
          resources: ["Quad_Eq.pdf"],
          covered: ["Factoring Method", "Discriminant Rules", "Formula derivation", "Word problems"],
          remaining: [],
          weightage: "12% (6 Marks)"
        },
        {
          num: 2,
          name: "Trigonometry Basics",
          topicsCount: 5,
          hours: 12,
          difficulty: "Hard",
          status: "Teaching",
          notes: "Learning sin, cos, tan identities.",
          resources: ["Trig_Identities.pdf"],
          covered: ["Ratios definitions", "Complementary angles"],
          remaining: ["Identities proofs", "Heights & Distances"],
          weightage: "18% (9 Marks)"
        }
      ]
    },
    {
      id: "science-10",
      name: "Science",
      teacher: "Dr. Catherine Halsey",
      icon: "⚡",
      lastUpdated: "2026-06-08",
      readiness: 70,
      chapters: [
        {
          num: 1,
          name: "Chemical Reactions",
          topicsCount: 3,
          hours: 6,
          difficulty: "Easy",
          status: "Completed",
          notes: "Equations balancing sheets checked.",
          resources: ["Chem_React.pdf"],
          covered: ["Balancing equations", "Combination & Decomposition reactions"],
          remaining: [],
          weightage: "10% (5 Marks)"
        },
        {
          num: 2,
          name: "Light Reflection",
          topicsCount: 5,
          hours: 10,
          difficulty: "Medium",
          status: "Teaching",
          notes: "Mirror formulas review.",
          resources: ["Light_Reflection.pdf"],
          covered: ["Plane Mirror reflection", "Spherical Mirrors"],
          remaining: ["Mirror Formula", "Refraction principles"],
          weightage: "15% (7 Marks)"
        }
      ]
    }
  ],
  "Class 8-A": [
    {
      id: "maths-8",
      name: "Mathematics",
      teacher: "Mrs. Rose Vance",
      icon: "📐",
      lastUpdated: "2026-06-03",
      readiness: 95,
      chapters: [
        {
          num: 1,
          name: "Rational Numbers",
          topicsCount: 3,
          hours: 6,
          difficulty: "Easy",
          status: "Completed",
          notes: "Rational arithmetic master sheets finished.",
          resources: ["Rational_No.pdf"],
          covered: ["Definitions", "Properties of operations", "Representation on Number Line"],
          remaining: [],
          weightage: "15% (7 Marks)"
        },
        {
          num: 2,
          name: "Linear Equations",
          topicsCount: 4,
          hours: 8,
          difficulty: "Medium",
          status: "Teaching",
          notes: "Working on simple algebraic transpositions.",
          resources: ["Linear_Eq.pdf"],
          covered: ["Solving simple equations", "Variables on both sides"],
          remaining: ["Word applications", "Fractions equations"],
          weightage: "15% (7 Marks)"
        }
      ]
    }
  ]
};

// Global hooks for Syllabus Tracker
window.switchSyllabusSubject = function(subjectId) {
  AppState.syllabusState.activeSubjectId = subjectId;
  switchView("syllabus");
};

window.closeSyllabusSubject = function() {
  AppState.syllabusState.activeSubjectId = null;
  switchView("syllabus");
};

window.changeSyllabusClass = function(newClass) {
  AppState.syllabusState.selectedClass = newClass;
  AppState.syllabusState.activeSubjectId = null;
  switchView("syllabus");
};

window.openChapterDrawer = function(subjectId, chapterNum) {
  const currentClass = AppState.syllabusState.selectedClass || AppState.user.class;
  const subjects = SyllabusDatabase[currentClass] || [];
  const sub = subjects.find(s => s.id === subjectId);
  if (!sub) return;
  const ch = sub.chapters.find(c => c.num === parseInt(chapterNum));
  if (!ch) return;

  const drawerBody = document.getElementById("chapter-drawer-body");
  if (!drawerBody) return;

  let questionsHTML = ch.questions ? ch.questions.map(q => `<li>❓ ${q}</li>`).join("") : "<li>No questions loaded.</li>";
  let coveredTopicsHTML = ch.covered ? ch.covered.map(t => `<li>✓ ${t}</li>`).join("") : "<li>None</li>";
  let remainingTopicsHTML = ch.remaining ? ch.remaining.map(t => `<li>○ ${t}</li>`).join("") : "<li>None</li>";

  drawerBody.innerHTML = `
    <span class="exam-drawer-tag ${ch.difficulty.toLowerCase()}" style="margin-bottom:8px;">${ch.difficulty} Difficulty</span>
    <h2 style="font-size:1.4rem; font-weight:800; color:var(--primary); margin-top:8px; margin-bottom:4px;">Chapter ${ch.num}: ${ch.name}</h2>
    <p style="color:var(--text-secondary); font-size:0.8rem; margin-bottom:20px;">Subject: ${sub.name} • Status: <strong style="color:var(--secondary);">${ch.status}</strong></p>

    <!-- General Stats -->
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px; font-size:0.8rem;">
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Expected Weightage</span>
        <strong>${ch.weightage || "10%"}</strong>
      </div>
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Revision Status</span>
        <strong>${ch.revision || "Pending"}</strong>
      </div>
    </div>

    <!-- Chapter Objectives -->
    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem; font-weight:700; margin-bottom:4px;">Chapter Objectives</h4>
      <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4;">${ch.objectives || "No specific objectives defined."}</p>
    </div>

    <!-- Learning Outcomes -->
    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem; font-weight:700; margin-bottom:4px;">Learning Outcomes</h4>
      <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4;">${ch.outcomes || "No learning outcomes loaded."}</p>
    </div>

    <!-- Topics covered vs remaining -->
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:20px; font-size:0.8rem;">
      <div>
        <h4 style="font-size:0.85rem; font-weight:700; margin-bottom:6px; color:var(--success);">Covered Topics</h4>
        <ul style="list-style:none; padding-left:0; color:var(--text-secondary); display:flex; flex-direction:column; gap:4px; line-height:1.3;">
          ${coveredTopicsHTML}
        </ul>
      </div>
      <div>
        <h4 style="font-size:0.85rem; font-weight:700; margin-bottom:6px; color:var(--warning);">Remaining Topics</h4>
        <ul style="list-style:none; padding-left:0; color:var(--text-secondary); display:flex; flex-direction:column; gap:4px; line-height:1.3;">
          ${remainingTopicsHTML}
        </ul>
      </div>
    </div>

    <!-- Reference Notes & Teacher Materials -->
    <div style="margin-bottom:20px; font-size:0.8rem;">
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light); margin-bottom:8px;">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Reference Notes</span>
        <strong>📖 ${ch.refNotes || "Standard NCERT / HC Verma text references."}</strong>
      </div>
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
        <span style="display:block; color:var(--text-secondary); font-size:0.65rem; margin-bottom:2px;">Teacher Materials Uploaded</span>
        <strong>📂 ${ch.materials || "Lecture slides & worksheets"}</strong>
      </div>
    </div>

    <!-- Important Questions -->
    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem; font-weight:700; margin-bottom:6px;">Important Exam Questions</h4>
      <ul style="list-style:none; padding-left:0; font-size:0.8rem; line-height:1.4; color:var(--text-secondary); display:flex; flex-direction:column; gap:6px;">
        ${questionsHTML}
      </ul>
    </div>

    <!-- Quick action inside drawer -->
    <button class="btn btn-login" style="margin-top:10px;" onclick="showToast('success', 'Study planner added this chapter to today\'s targets.'); window.closeChapterDrawer();">Add to Today Study Targets</button>
  `;

  document.getElementById("chapter-drawer").classList.remove("hide");
};

window.closeChapterDrawer = function() {
  document.getElementById("chapter-drawer").classList.add("hide");
};

function getSyllabusHTML() {
  // Safe initialization of view-state parameters
  if (!AppState.syllabusState) {
    AppState.syllabusState = {
      activeSubjectId: null,
      searchQuery: "",
      statusFilter: "all",
      selectedClass: AppState.user ? AppState.user.class : "Class 12-A"
    };
  }

  const currentClass = AppState.syllabusState.selectedClass;
  const subjects = SyllabusDatabase[currentClass] || [];
  
  // Calculate dynamic database statistics
  const totalSubjects = subjects.length;
  let totalChapters = 0;
  let completedChapters = 0;
  let ongoingChapters = 0;
  let pendingChapters = 0;
  let totalTopics = 0;
  let completedTopics = 0;

  subjects.forEach(sub => {
    totalChapters += sub.chapters.length;
    sub.chapters.forEach(ch => {
      totalTopics += ch.topicsCount;
      if (ch.status === "Completed") {
        completedChapters++;
        completedTopics += ch.topicsCount;
      } else if (ch.status === "Teaching") {
        ongoingChapters++;
        completedTopics += Math.floor(ch.topicsCount / 2); // weight ongoing as 50% done
      } else if (ch.status === "Revision") {
        completedChapters++;
        completedTopics += ch.topicsCount;
      } else {
        pendingChapters++;
      }
    });
  });

  if (totalChapters - completedChapters - ongoingChapters > 0) {
    pendingChapters = totalChapters - completedChapters - ongoingChapters;
  }
  const overallCompletion = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  // Render Detailed View if activeSubjectId is selected
  if (AppState.syllabusState.activeSubjectId) {
    const sub = subjects.find(s => s.id === AppState.syllabusState.activeSubjectId);
    if (sub) {
      return getSyllabusSubjectDetailHTML(sub);
    }
  }

  // Otherwise, render Main Syllabus Dashboard
  return getSyllabusMainDashboardHTML(totalSubjects, totalChapters, completedChapters, ongoingChapters, pendingChapters, overallCompletion, subjects);
}

// Sub-view builders for Syllabus Management
function getSyllabusMainDashboardHTML(totalSubjects, totalChapters, completedChapters, ongoingChapters, pendingChapters, overallCompletion, subjects) {
  const currentClass = AppState.syllabusState.selectedClass;

  // Filtered Subject List
  let subjectCardsHTML = "";
  const query = AppState.syllabusState.searchQuery.toLowerCase();
  
  subjects.forEach(sub => {
    if (query && !sub.name.toLowerCase().includes(query) && !sub.teacher.toLowerCase().includes(query)) {
      return; // Skip search mismatch
    }

    let subTotalTopics = 0;
    let subCompletedTopics = 0;
    let subCompletedCh = 0;
    let subPendingCh = 0;

    sub.chapters.forEach(ch => {
      subTotalTopics += ch.topicsCount;
      if (ch.status === "Completed") {
        subCompletedTopics += ch.topicsCount;
        subCompletedCh++;
      } else if (ch.status === "Teaching") {
        subCompletedTopics += Math.floor(ch.topicsCount / 2);
      } else if (ch.status === "Revision") {
        subCompletedTopics += ch.topicsCount;
        subCompletedCh++;
      } else {
        subPendingCh++;
      }
    });

    const subPercent = subTotalTopics > 0 ? Math.round((subCompletedTopics / subTotalTopics) * 100) : 0;

    subjectCardsHTML += `
      <div class="card subject-syllabus-card card-hover-lift" onclick="window.switchSyllabusSubject('${sub.id}')">
        <div class="subject-syllabus-header" style="display:flex; gap:12px; align-items:center; margin-bottom:12px;">
          <div class="subject-syllabus-icon" style="font-size:1.6rem; background:rgba(37,99,235,0.06); width:44px; height:44px; display:flex; align-items:center; justify-content:center; border-radius:var(--radius-md);">${sub.icon}</div>
          <div>
            <h4 class="subject-syllabus-name" style="font-size:0.95rem; font-weight:700; color:var(--text-primary); margin:0;">${sub.name}</h4>
            <span class="subject-syllabus-teacher" style="font-size:0.75rem; color:var(--text-secondary);">${sub.teacher}</span>
          </div>
        </div>
        <div class="subject-syllabus-metrics" style="display:flex; justify-content:space-between; font-size:0.75rem; background:var(--bg-main); padding:8px; border-radius:var(--radius-sm); border:1px solid var(--border-light); margin-bottom:12px;">
          <div class="metric-item"><span>Chaps: </span><strong>${sub.chapters.length}</strong></div>
          <div class="metric-item"><span style="color:var(--success);">Done: </span><strong>${subCompletedCh}</strong></div>
          <div class="metric-item"><span style="color:var(--warning);">Pend: </span><strong>${subPendingCh}</strong></div>
        </div>
        <div class="subject-syllabus-progress-box" style="margin-bottom:12px;">
          <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-secondary); margin-bottom:3px;">
            <span>Coverage</span>
            <strong>${subPercent}%</strong>
          </div>
          <div class="progress-bar-bg" style="height:5px;">
            <div class="progress-bar-fill" style="width:${subPercent}%; background:linear-gradient(90deg, var(--primary), var(--accent));"></div>
          </div>
        </div>
        <div class="subject-syllabus-footer" style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-secondary); border-top:1px solid var(--border-light); padding-top:8px; margin-top:8px;">
          <span>Last Update: ${sub.lastUpdated}</span>
          <span style="color:var(--primary); font-weight:700;">Details ➜</span>
        </div>
      </div>
    `;
  });

  if (!subjectCardsHTML) {
    subjectCardsHTML = `
      <div style="grid-column: 1/-1; text-align:center; padding:40px; color:var(--text-secondary);">
        No subjects match the search query "${AppState.syllabusState.searchQuery}".
      </div>
    `;
  }

  // Syllabus Coverage Heatmap Items
  let heatmapItemsHTML = "";
  subjects.forEach(sub => {
    let subTotalTopics = 0;
    let subCompletedTopics = 0;
    sub.chapters.forEach(ch => {
      subTotalTopics += ch.topicsCount;
      if (ch.status === "Completed" || ch.status === "Revision") {
        subCompletedTopics += ch.topicsCount;
      } else if (ch.status === "Teaching") {
        subCompletedTopics += Math.floor(ch.topicsCount / 2);
      }
    });
    const subPercent = subTotalTopics > 0 ? Math.round((subCompletedTopics / subTotalTopics) * 100) : 0;
    
    let coverageLabel = "High Coverage";
    let colorClass = "success";
    let colorHex = "var(--success)";
    if (subPercent < 50) {
      coverageLabel = "Low Coverage";
      colorClass = "danger";
      colorHex = "var(--danger)";
    } else if (subPercent < 80) {
      coverageLabel = "Medium Coverage";
      colorClass = "warning";
      colorHex = "var(--warning)";
    }

    heatmapItemsHTML += `
      <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-card); border:1px solid var(--border-light); padding:10px 14px; border-radius:var(--radius-sm); font-size:0.8rem;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-size:1.2rem;">${sub.icon}</span>
          <strong>${sub.name}</strong>
        </div>
        <div style="display:flex; align-items:center; gap:16px; width:60%; justify-content:flex-end;">
          <div class="progress-bar-bg" style="height:6px; width:120px; flex-shrink:0;">
            <div class="progress-bar-fill" style="width:${subPercent}%; background-color:${colorHex};"></div>
          </div>
          <span style="font-weight:700; min-width:30px; text-align:right;">${subPercent}%</span>
          <span class="exam-priority-badge ${colorClass}" style="font-size:0.55rem; padding:2px 6px; border-radius:2px; font-weight:700;">${coverageLabel}</span>
        </div>
      </div>
    `;
  });

  // Dynamic Rule-Based Study Recommendations
  let recommendationsHTML = "";
  subjects.forEach(sub => {
    let subTotalTopics = 0;
    let subCompletedTopics = 0;
    sub.chapters.forEach(ch => {
      subTotalTopics += ch.topicsCount;
      if (ch.status === "Completed" || ch.status === "Revision") {
        subCompletedTopics += ch.topicsCount;
      } else if (ch.status === "Teaching") {
        subCompletedTopics += Math.floor(ch.topicsCount / 2);
      }
    });
    const subPercent = subTotalTopics > 0 ? Math.round((subCompletedTopics / subTotalTopics) * 100) : 0;

    if (subPercent < 60) {
      recommendationsHTML += `
        <li style="display:flex; gap:10px; align-items:flex-start;">
          <span style="color:var(--danger); font-size:1.1rem; line-height:1; flex-shrink:0;">⚠</span>
          <div>
            <strong>Focus Hindi / Language:</strong> Completion is low at ${subPercent}%. Dedicate study sessions this week to clear pending vocabulary chapters.
          </div>
        </li>
      `;
    }

    sub.chapters.forEach(ch => {
      if (ch.status === "Teaching") {
        recommendationsHTML += `
          <li style="display:flex; gap:10px; align-items:flex-start;">
            <span style="color:var(--primary); font-size:1.1rem; line-height:1; flex-shrink:0;">💡</span>
            <div>
              <strong>Revise ${ch.name} (${sub.name}):</strong> Chapter is currently marked as 'Ongoing'. Work through the uploaded reference notes templates.
            </div>
          </li>
        `;
      }
      if (ch.status === "Revision") {
        recommendationsHTML += `
          <li style="display:flex; gap:10px; align-items:flex-start;">
            <span style="color:var(--warning); font-size:1.1rem; line-height:1; flex-shrink:0;">⚡</span>
            <div>
              <strong>Complete Revision for Chapter ${ch.num} (${sub.name}):</strong> Teacher flagged this chapter as 'Revision Required' for exam readiness.
            </div>
          </li>
        `;
      }
    });
  });

  // Limit recommendations length for visual balance
  if (!recommendationsHTML) {
    recommendationsHTML = `
      <li style="display:flex; gap:10px; align-items:flex-start;">
        <span style="color:var(--success); font-size:1.1rem; line-height:1; flex-shrink:0;">✓</span>
        <div>
          <strong>Syllabus Progress is Excellent:</strong> All subjects exceed standard checkpoints. Keep reviewing formula index logs.
        </div>
      </li>
    `;
  }

  // Parent Advisory Panel Calculations
  let weakSubjects = [];
  let strongSubjects = [];
  subjects.forEach(sub => {
    let subTotalTopics = 0;
    let subCompletedTopics = 0;
    sub.chapters.forEach(ch => {
      subTotalTopics += ch.topicsCount;
      if (ch.status === "Completed" || ch.status === "Revision") {
        subCompletedTopics += ch.topicsCount;
      }
    });
    const pct = subTotalTopics > 0 ? Math.round((subCompletedTopics / subTotalTopics) * 100) : 0;
    if (pct >= 80) strongSubjects.push(sub.name);
    if (pct < 60) weakSubjects.push(sub.name);
  });

  const riskStatus = overallCompletion >= 80 ? "Low Risk" : (overallCompletion >= 60 ? "Moderate" : "High Risk");
  const riskColor = overallCompletion >= 80 ? "var(--success)" : (overallCompletion >= 60 ? "var(--warning)" : "var(--danger)");

  return `
    <div class="syllabus-view animate-fade">
      
      <!-- Page Header & Selectors -->
      <div class="page-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; flex-wrap:wrap; gap:12px;">
        <div class="page-title-group">
          <h1 style="font-family:var(--font-heading); font-weight:800; font-size:1.8rem; color:var(--text-primary); margin:0;">Syllabus Tracker</h1>
          <p style="color:var(--text-secondary); font-size:0.85rem; margin-top:2px;">Monitor your academic journey chapter by chapter.</p>
        </div>
        <div style="display:flex; gap:12px; align-items:center;">
          <label style="font-size:0.75rem; font-weight:700; color:var(--text-secondary); text-transform:uppercase;">Student Grade:</label>
          <select id="syllabus-class-selector" onchange="window.changeSyllabusClass(this.value)" style="padding:8px 12px; border:1.5px solid var(--border-light); border-radius:var(--radius-sm); font-size:0.8rem; background:var(--bg-card); color:var(--text-primary); font-weight:600; cursor:pointer;">
            <option value="Class 12-A" ${currentClass === 'Class 12-A' ? 'selected' : ''}>Class 12-A (Science)</option>
            <option value="Class 10-A" ${currentClass === 'Class 10-A' ? 'selected' : ''}>Class 10-A (General)</option>
            <option value="Class 8-A" ${currentClass === 'Class 8-A' ? 'selected' : ''}>Class 8-A (General)</option>
          </select>
        </div>
      </div>

      <!-- Quick Action Buttons / Download Center -->
      <div class="schedules-quick-actions" style="margin-bottom:24px; display:flex; gap:12px; flex-wrap:wrap; justify-content:flex-end;">
        <button class="btn btn-secondary" onclick="showToast('success', 'Downloading full syllabus documentation PDF...')">📖 Download Full Syllabus</button>
        <button class="btn btn-secondary" onclick="showToast('success', 'Preparing printable progress reports...')">🖨 Print Progress Report</button>
        <button class="btn btn-login" style="width:auto; padding:10px 16px;" onclick="showToast('info', 'Exporting academic progress summaries to Parent portal dashboard...')">📤 Share with Parent</button>
      </div>

      <!-- Search & Filters -->
      <div class="card" style="margin-bottom:24px; padding:16px; display:flex; gap:16px; align-items:center; flex-wrap:wrap;">
        <div class="search-box" style="flex:1; position:relative; min-width:240px;">
          <input type="text" id="syllabus-subject-search" placeholder="Search subject or teacher..." value="${AppState.syllabusState.searchQuery}" style="width:100%; padding:10px 14px 10px 36px; border:1px solid var(--border-light); border-radius:var(--radius-sm); font-size:0.85rem; background:var(--bg-main); color:var(--text-primary);">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="position:absolute; left:12px; top:12px; width:16px; height:16px; color:var(--text-secondary);"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </div>
      </div>

      <!-- Top Overview Analytics Cards -->
      <div class="stats-grid" style="margin-bottom:24px;">
        <div class="card stat-card card-hover-lift" style="border-top:4px solid var(--primary);">
          <div class="stat-icon primary"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg></div>
          <div>
            <div class="stat-number">${totalSubjects}</div>
            <div class="stat-label">Total Subjects</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top:4px solid var(--secondary);">
          <div class="stat-icon secondary"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div>
          <div>
            <div class="stat-number">${totalChapters}</div>
            <div class="stat-label">Total Chapters</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top:4px solid var(--success);">
          <div class="stat-icon success"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></div>
          <div>
            <div class="stat-number">${completedChapters}</div>
            <div class="stat-label">Completed</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top:4px solid var(--warning);">
          <div class="stat-icon warning"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div>
          <div>
            <div class="stat-number">${ongoingChapters}</div>
            <div class="stat-label">Currently Teaching</div>
          </div>
        </div>
        <div class="card stat-card card-hover-lift" style="border-top:4px solid var(--accent); display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div class="stat-number" style="font-size:1.4rem;">${overallCompletion}%</div>
            <div class="stat-label">Total Progress</div>
          </div>
          <div style="width:40px; height:40px;">
            <svg viewBox="0 0 36 36" style="width:100%; height:100%;">
              <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="rgba(37,99,235,0.06)" stroke-width="4"/>
              <path stroke-dasharray="${overallCompletion}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--primary)" stroke-width="4" stroke-linecap="round"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Main Layout Columns -->
      <div class="home-layout" style="grid-template-columns: 1.6fr 1fr; margin-bottom: 24px; gap:24px;">
        
        <!-- Left Column: Subjects Syllabus Cards Grid -->
        <div>
          <h3 class="section-title">Academic Subject Registries</h3>
          <div class="exams-cards-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:16px;">
            ${subjectCardsHTML}
          </div>
        </div>

        <!-- Right Column: AI Recommendations, Progress heatmap, Parent Panel -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          
          <!-- AI Recommendations -->
          <div class="card ai-recommendations-card" style="border-top:4px solid var(--secondary);">
            <h3 class="section-title" style="color:var(--secondary); font-size:0.95rem; margin-bottom:12px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;vertical-align:middle;margin-right:6px;"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"></path></svg>
              Syllabus Study Advisor
            </h3>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:12px; font-size:0.8rem; padding:0; margin:0;">
              ${recommendationsHTML}
            </ul>
          </div>

          <!-- Parent view card -->
          <div class="card parent-readiness-card" style="border-left: 4px solid var(--secondary);">
            <h3 class="section-title" style="color:var(--secondary); font-size:0.95rem; margin-bottom:12px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px;vertical-align:middle;margin-right:6px;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              Parent Portal: Syllabus Audit
            </h3>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:0.75rem; margin-top:10px;">
              <div style="background:var(--bg-main); padding:8px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
                <span style="color:var(--text-secondary); display:block; font-size:0.6rem; text-transform:uppercase;">Risk Indicator</span>
                <strong style="color:${riskColor}; font-size:0.9rem;">${riskStatus}</strong>
              </div>
              <div style="background:var(--bg-main); padding:8px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
                <span style="color:var(--text-secondary); display:block; font-size:0.6rem; text-transform:uppercase;">Overall Coverage</span>
                <strong style="color:var(--primary); font-size:0.9rem;">${overallCompletion}%</strong>
              </div>
            </div>
            <div style="margin-top:12px; font-size:0.72rem; color:var(--text-secondary);">
              <p style="margin:2px 0;">🌟 <strong>Strong Subjects:</strong> ${strongSubjects.join(", ") || "None yet"}</p>
              <p style="margin:2px 0; color:var(--danger);">⚠️ <strong>Revisions Required:</strong> ${weakSubjects.join(", ") || "None (Excellent)"}</p>
            </div>
            <div style="margin-top:10px; border-top:1px solid var(--border-light); padding-top:8px; font-size:0.72rem; font-style:italic; color:var(--text-secondary);">
              "Alexander maintains steady pace in CS and Chemistry. Recommend monitoring Physics electromagnet syllabus tasks."
            </div>
          </div>
          
        </div>
      </div>

      <!-- Bottom Layout Section: Line Chart & Heatmap Grid -->
      <div class="home-layout" style="grid-template-columns: 1.2fr 1fr; margin-bottom: 24px; gap:24px;">
        
        <!-- SVG Progress Chart -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="margin-bottom:4px;">Monthly Syllabus Growth Chart</h3>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:16px;">Month-on-month cumulative coverage trajectory.</p>
          <div style="height:140px;">
            <svg viewBox="0 0 300 120" style="width:100%; height:100%;">
              <defs>
                <linearGradient id="chartGradSyllabus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="rgba(37,99,235,0.18)"/>
                  <stop offset="100%" stop-color="rgba(37,99,235,0)"/>
                </linearGradient>
              </defs>
              <line x1="30" y1="20" x2="280" y2="20" stroke="var(--border-light)" stroke-dasharray="3 3"/>
              <line x1="30" y1="60" x2="280" y2="60" stroke="var(--border-light)" stroke-dasharray="3 3"/>
              <line x1="30" y1="100" x2="280" y2="100" stroke="var(--border-light)"/>

              <path d="M40 96 L100 80 L160 62 L220 40 L280 18" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round"/>
              <path d="M40 96 L100 80 L160 62 L220 40 L280 18 L280 100 L40 100 Z" fill="url(#chartGradSyllabus)"/>

              <circle cx="40" cy="96" r="4" fill="var(--primary)"/>
              <circle cx="100" cy="80" r="4" fill="var(--primary)"/>
              <circle cx="160" cy="62" r="4" fill="var(--primary)"/>
              <circle cx="220" cy="40" r="4" fill="var(--primary)"/>
              <circle cx="280" cy="18" r="4" fill="var(--primary)"/>

              <text x="34" y="112" font-size="7" fill="var(--text-secondary)" font-weight="600">June</text>
              <text x="94" y="112" font-size="7" fill="var(--text-secondary)" font-weight="600">July</text>
              <text x="154" y="112" font-size="7" fill="var(--text-secondary)" font-weight="600">Aug</text>
              <text x="214" y="112" font-size="7" fill="var(--text-secondary)" font-weight="600">Sept</text>
              <text x="274" y="112" font-size="7" fill="var(--text-secondary)" font-weight="600">Oct</text>

              <text x="12" y="23" font-size="6" fill="var(--text-secondary)">90%</text>
              <text x="12" y="63" font-size="6" fill="var(--text-secondary)">50%</text>
              <text x="12" y="103" font-size="6" fill="var(--text-secondary)">20%</text>
            </svg>
          </div>
        </div>

        <!-- Coverage Heatmap -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="margin-bottom:4px;">Syllabus Coverage Heatmap</h3>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:16px;">Visual indices prioritizing completed courses.</p>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${heatmapItemsHTML}
          </div>
        </div>
      </div>

      <!-- Teacher Updates Feed -->
      <div class="card" style="margin-bottom:24px; padding:24px;">
        <h3 class="section-title">Recent Instructor Revisions & Updates</h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:16px; margin-top:12px;">
          <div style="border-left:3px solid var(--success); padding:10px 14px; background:rgba(34,197,94,0.02); border-radius:var(--radius-sm); font-size:0.8rem;">
            <span style="font-size:0.65rem; color:var(--text-secondary); display:block; font-weight:700;">JUNE 8, 2026</span>
            <strong>Mathematics:</strong> Mrs. Rose Vance marked "Relations and Functions" as Completed.
          </div>
          <div style="border-left:3px solid var(--primary); padding:10px 14px; background:rgba(37,99,235,0.02); border-radius:var(--radius-sm); font-size:0.8rem;">
            <span style="font-size:0.65rem; color:var(--text-secondary); display:block; font-weight:700;">JUNE 9, 2026</span>
            <strong>Physics:</strong> Dr. Catherine Halsey uploaded solenoid induction worksheets notes.
          </div>
          <div style="border-left:3px solid var(--warning); padding:10px 14px; background:rgba(245,158,11,0.02); border-radius:var(--radius-sm); font-size:0.8rem;">
            <span style="font-size:0.65rem; color:var(--text-secondary); display:block; font-weight:700;">JUNE 7, 2026</span>
            <strong>Chemistry:</strong> Dr. Bruce Banner scheduled a kinetics revision check.
          </div>
        </div>
      </div>

    </div>
  `;
}

function getSyllabusSubjectDetailHTML(sub) {
  const currentClass = AppState.syllabusState.selectedClass;
  
  // Calculate completed vs remaining topics data
  let totalTopics = 0;
  let completedTopics = 0;
  
  sub.chapters.forEach(ch => {
    totalTopics += ch.topicsCount;
    if (ch.status === "Completed") {
      completedTopics += ch.topicsCount;
    } else if (ch.status === "Teaching") {
      completedTopics += Math.floor(ch.topicsCount / 2);
    } else if (ch.status === "Revision") {
      completedTopics += ch.topicsCount;
    }
  });

  const remainingTopics = totalTopics - completedTopics;
  const coveragePercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  const remainingPercent = 100 - coveragePercent;

  // Chapter Accordions
  let chaptersAccordionHTML = "";
  sub.chapters.forEach(ch => {
    let statusColor = "var(--text-secondary)";
    let statusBg = "rgba(0,0,0,0.03)";
    if (ch.status === "Completed") {
      statusColor = "var(--success)";
      statusBg = "rgba(34,197,94,0.08)";
    } else if (ch.status === "Teaching") {
      statusColor = "var(--primary)";
      statusBg = "rgba(37,99,235,0.08)";
    } else if (ch.status === "Revision") {
      statusColor = "var(--danger)";
      statusBg = "rgba(239,68,68,0.08)";
    } else if (ch.status === "Upcoming") {
      statusColor = "var(--warning)";
      statusBg = "rgba(245,158,11,0.08)";
    }

    let resourcesHTML = ch.resources ? ch.resources.map(res => `<a href="#" onclick="showToast('success', 'Downloading resource ${res}...'); return false;" style="display:inline-block; font-size:0.72rem; color:var(--primary); font-weight:600; text-decoration:none; background:rgba(37,99,235,0.05); padding:2px 8px; border-radius:var(--radius-xs); border:1px solid rgba(37,99,235,0.1); margin-right:6px; margin-bottom:4px;">📂 ${res}</a>`).join("") : "<span>None</span>";

    chaptersAccordionHTML += `
      <div class="card chapter-accordion-card" style="margin-bottom:12px; padding:0; border:1px solid var(--border-light); overflow:hidden;">
        <div class="chapter-accordion-header" onclick="this.parentElement.classList.toggle('expanded')" style="display:flex; justify-content:space-between; align-items:center; padding:16px 20px; cursor:pointer; background:var(--bg-card); transition:background 0.2s;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="font-weight:800; font-size:1.1rem; color:var(--text-secondary); width:32px;">0${ch.num}</div>
            <div>
              <h4 style="font-size:0.95rem; font-weight:700; margin:0; color:var(--text-primary);">${ch.name}</h4>
              <span style="font-size:0.72rem; color:var(--text-secondary);">${ch.topicsCount} Topics • ${ch.hours || 10} Study Hours • Difficulty: <strong>${ch.difficulty || 'Medium'}</strong></span>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-size:0.7rem; font-weight:700; text-transform:uppercase; padding:3px 8px; border-radius:2px; color:${statusColor}; background:${statusBg};">${ch.status}</span>
            <svg class="chevron-accordion" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:16px; height:16px; transition:transform 0.3s;"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </div>
        </div>
        
        <div class="chapter-accordion-content" style="max-height:0; overflow:hidden; transition:max-height 0.3s cubic-bezier(0.16, 1, 0.3, 1); background:var(--bg-main);">
          <div style="padding:20px; border-top:1px solid var(--border-light); font-size:0.8rem;">
            <p style="color:var(--text-secondary); margin-bottom:14px; font-style:italic;">"${ch.notes || "No special instructions provided."}"</p>
            
            <div style="margin-bottom:14px;">
              <span style="display:block; font-weight:700; margin-bottom:6px; color:var(--text-primary);">Learning Resources:</span>
              <div style="display:flex; flex-wrap:wrap;">${resourcesHTML}</div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-light); padding-top:12px; margin-top:12px;">
              <span style="font-size:0.75rem; color:var(--text-secondary);">Weightage: <strong>${ch.weightage || "10%"}</strong> | Revision: <strong style="color:var(--primary);">${ch.revision || "Required"}</strong></span>
              <button class="btn btn-secondary" onclick="window.openChapterDrawer('${sub.id}', '${ch.num}')" style="padding:6px 12px; font-size:0.72rem; font-weight:700; border-radius:var(--radius-sm);">View Grand Objectives ➜</button>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  return `
    <div class="syllabus-detail-layout animate-slide">
      
      <!-- Back & Navigation bar -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
        <button class="btn btn-secondary" onclick="window.closeSyllabusSubject()" style="display:flex; align-items:center; gap:6px; font-size:0.8rem; font-weight:700; border-radius:var(--radius-sm); padding:8px 14px;">
          ⬅ Back to All Subjects
        </button>
        <div style="font-size:0.75rem; color:var(--text-secondary); font-weight:600;">
          Classroom: <strong>Science Block Room 304</strong> | Target: <strong>Oct 15, 2026</strong>
        </div>
      </div>

      <!-- Subject Header -->
      <div class="card" style="margin-bottom:24px; padding:24px; border-top:4px solid var(--primary); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
        <div style="display:flex; gap:16px; align-items:center;">
          <div style="font-size:2.2rem; background:rgba(37,99,235,0.06); width:64px; height:64px; display:flex; align-items:center; justify-content:center; border-radius:var(--radius-md);">${sub.icon}</div>
          <div>
            <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); margin:0;">${sub.name}</h2>
            <p style="color:var(--text-secondary); font-size:0.8rem; margin:2px 0 0 0;">Teacher: <strong>${sub.teacher}</strong> • Grade: <strong>${currentClass}</strong> • Academic Year: <strong>2026</strong></p>
          </div>
        </div>
        <div style="text-align:right;">
          <span style="font-size:1.8rem; font-weight:800; color:var(--primary); display:block; line-height:1;">${coveragePercent}%</span>
          <span style="font-size:0.65rem; color:var(--text-secondary); text-transform:uppercase; font-weight:700;">Completed Syllabus</span>
        </div>
      </div>

      <!-- Layout: Progress analytics + Chapters list -->
      <div class="home-layout" style="grid-template-columns: 1fr 1.6fr; margin-bottom: 24px; gap:24px;">
        
        <!-- Left: Completed vs Remaining Analytics & Roadmap -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          
          <!-- Analytics Donut/Pie Chart -->
          <div class="card" style="padding:20px; display:flex; flex-direction:column; align-items:center; text-align:center;">
            <h4 class="section-title" style="font-size:0.9rem; align-self:flex-start;">Syllabus Coverage Breakdown</h4>
            <div style="position:relative; width:120px; height:120px; margin:20px 0;">
              <svg viewBox="0 0 36 36" style="width:120px; height:120px; transform:rotate(-90deg);">
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--border-light)" stroke-width="4"/>
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--primary)" stroke-width="4" stroke-dasharray="${coveragePercent} ${remainingPercent}" stroke-linecap="round"/>
              </svg>
              <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); font-weight:800; font-size:1.2rem; color:var(--primary);">${coveragePercent}%</div>
            </div>
            <div style="display:flex; gap:12px; font-size:0.75rem; color:var(--text-secondary); margin-top:10px;">
              <div><span style="display:inline-block; width:8px; height:8px; background-color:var(--primary); border-radius:50%; margin-right:4px;"></span>Done: ${completedTopics} Topics</div>
              <div><span style="display:inline-block; width:8px; height:8px; background-color:var(--border-light); border-radius:50%; margin-right:4px;"></span>Remaining: ${remainingTopics} Topics</div>
            </div>
          </div>

          <!-- Academic Timeline roadmap -->
          <div class="card exam-timeline-card">
            <h3 class="section-title" style="font-size:0.9rem;">Syllabus Progression Roadmap</h3>
            <div class="roadmap-track" style="margin-top:16px;">
              <div class="roadmap-step active">
                <div class="step-icon">✓</div>
                <div class="step-content">
                  <h4 style="font-size:0.8rem;">Term Start</h4>
                  <p style="font-size:0.65rem;">June 1, 2026</p>
                </div>
              </div>
              <div class="roadmap-step active">
                <div class="step-icon">✓</div>
                <div class="step-content">
                  <h4 style="font-size:0.8rem;">Unit 1 Syllabus Completed</h4>
                  <p style="font-size:0.65rem;">Completed mid-June</p>
                </div>
              </div>
              <div class="roadmap-step current">
                <div class="step-icon">⚡</div>
                <div class="step-content">
                  <h4 style="font-size:0.8rem;">Mid-Term Evaluation Prep</h4>
                  <p style="font-size:0.65rem;">Active revision week</p>
                </div>
              </div>
              <div class="roadmap-step">
                <div class="step-icon">○</div>
                <div class="step-content">
                  <h4 style="font-size:0.8rem;">Expected Completion</h4>
                  <p style="font-size:0.65rem;">Target Date: Oct 15, 2026</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- Right: Chapter list with accordion expanders -->
        <div>
          <h3 class="section-title">Granular Course Chapters</h3>
          <div class="chapters-accordion-list">
            ${chaptersAccordionHTML}
          </div>
        </div>

      </div>

    </div>
  `;
}

// Binds event listeners for the Syllabus Tracker
window.bindSyllabusEvents = function() {
  // Setup accordion expansion trigger
  document.querySelectorAll(".chapter-accordion-header").forEach(hdr => {
    hdr.onclick = function() {
      const parent = hdr.parentElement;
      const content = parent.querySelector(".chapter-accordion-content");
      const isExpanded = parent.classList.contains("expanded");
      
      // Collapse all other expanded chapters in this view to maintain clean space
      document.querySelectorAll(".chapter-accordion-card").forEach(c => {
        if (c !== parent) {
          c.classList.remove("expanded");
          const otherCont = c.querySelector(".chapter-accordion-content");
          if (otherCont) otherCont.style.maxHeight = "0px";
        }
      });

      if (!isExpanded) {
        parent.classList.add("expanded");
        content.style.maxHeight = content.scrollHeight + "px";
      } else {
        parent.classList.remove("expanded");
        content.style.maxHeight = "0px";
      }
    };
  });

  // Subject Search Filtering Logic
  const searchInput = document.getElementById("syllabus-subject-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      AppState.syllabusState.searchQuery = e.target.value;
      // Re-render main syllabus dashboard dynamically without full reload
      const panel = document.getElementById("main-content-panel");
      if (panel && AppState.activeView === "syllabus" && !AppState.syllabusState.activeSubjectId) {
        panel.innerHTML = getSyllabusHTML();
        window.bindSyllabusEvents();
        // Maintain focus on search input and restore cursor to end of string
        const newSearchInput = document.getElementById("syllabus-subject-search");
        if (newSearchInput) {
          newSearchInput.focus();
          newSearchInput.setSelectionRange(newSearchInput.value.length, newSearchInput.value.length);
        }
      }
    });
  }
};


// E. LEARN WITH GAMES VIEW
function getGamesHTML() {
  // Safe initialization of gaming state parameters
  if (!AppState.gamingState) {
    AppState.gamingState = {
      level: 12,
      xp: 1450,
      coins: 320,
      badges: ["Math Champion", "Quiz Legend", "Weekly Winner"],
      streaks: { daily: 7, weekly: 3, monthly: 1 },
      activeWorld: null,
      activeGame: null,
      activeTab: "map", // map, shop, insights, events
      activeAvatar: "🧑‍💻",
      unlockedAvatars: ["🧑‍💻"],
      activeTheme: "default",
      completedGames: 12,
      leaderboardTab: "class", // class, section, school
      score: 0,
      lives: 3,
      currentQuestionIndex: 0,
      timer: 15,
      timerInterval: null,
      questions: [],
      bossHp: 100,
      playerHp: 100,
      combatLog: "Prepare for battle! Dr. Catherine Halsey stands in your way.",
      unlockedWorlds: ["Number Kingdom", "Word Valley", "Math Galaxy", "Science Planet", "Grammar Island"],
      claimedQuests: [],
      gameProgress: {
        "math-racer": 1,
        "snake-ladder-words": 1,
        "quiz-battle": 1,
        "memory-cards": 1,
        "number-jump": 1,
        "treasure-mult": 1,
        "shape-explorer": 1,
        "color-hunt": 1,
        "alphabet-adventure": 1,
        "animal-world": 1,
        "word-builder": 1,
        "coding-logic-challenge": 1,
        "math-warrior": 1,
        "science-escape": 1,
        "grammar-master": 1,
        "history-timeline": 1,
        "knowledge-arena": 1,
        "exam-survival": 1
      }
    };
  } else if (!AppState.gamingState.gameProgress) {
    AppState.gamingState.gameProgress = {
      "math-racer": 1,
      "snake-ladder-words": 1,
      "quiz-battle": 1,
      "memory-cards": 1,
      "number-jump": 1,
      "treasure-mult": 1,
      "shape-explorer": 1,
      "color-hunt": 1,
      "alphabet-adventure": 1,
      "animal-world": 1,
      "word-builder": 1,
      "coding-logic-challenge": 1,
      "math-warrior": 1,
      "science-escape": 1,
      "grammar-master": 1,
      "history-timeline": 1,
      "knowledge-arena": 1,
      "exam-survival": 1
    };
  }

  const gs = AppState.gamingState;

  // If a specific game is active, render that game's interface
  if (gs.activeGame) {
    return getActiveGamePlayHTML();
  }

  // If a specific world is active, list the games available in that world
  if (gs.activeWorld) {
    return getWorldGamesListHTML();
  }

  // Otherwise, render the Main Game Hub Dashboard
  return getGameHubDashboardHTML();
}

// Sub-view builder for the main game portal dashboard
function getGameHubDashboardHTML() {
  const gs = AppState.gamingState;

  // Render sub-navigation tabs for games panel
  const tabBtn = (tabId, label, icon) => `
    <button onclick="window.switchGamesTab('${tabId}')" class="btn ${gs.activeTab === tabId ? 'btn-login' : 'btn-secondary'}" style="padding:10px 18px; font-size:0.85rem; font-weight:700; display:flex; align-items:center; gap:8px; border-radius:var(--radius-md); box-shadow:${gs.activeTab === tabId ? 'var(--shadow-md)' : 'none'}; border:${gs.activeTab === tabId ? 'none' : '1px solid var(--border-light)'};">
      <span>${icon}</span> ${label}
    </button>
  `;

  let mainBodyHTML = "";

  if (gs.activeTab === "map") {
    mainBodyHTML = getMapTabHTML();
  } else if (gs.activeTab === "shop") {
    mainBodyHTML = getShopTabHTML();
  } else if (gs.activeTab === "insights") {
    mainBodyHTML = getInsightsTabHTML();
  } else if (gs.activeTab === "events") {
    mainBodyHTML = getEventsTabHTML();
  }

  return `
    <div class="games-view animate-fade">
      
      <!-- CSS Local Overrides to style the premium educational adventure look -->
      <style>
        .map-world-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 24px;
          position: relative;
          z-index: 2;
        }
        .world-card {
          border-radius: var(--radius-lg);
          padding: 24px 20px;
          text-align: center;
          position: relative;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          box-shadow: var(--shadow-sm);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          cursor: pointer;
          overflow: hidden;
        }
        .world-card.unlocked:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 30px rgba(79, 70, 229, 0.15);
          border-color: var(--primary);
        }
        .world-card.locked {
          opacity: 0.65;
          filter: grayscale(0.5);
          border-style: dashed;
          cursor: pointer;
        }
        .world-card.locked:hover {
          border-color: var(--danger);
          opacity: 0.85;
          transform: translateY(-2px);
        }
        .world-badge {
          font-size: 0.6rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 4px 8px;
          border-radius: var(--radius-xs);
          display: inline-block;
          margin-top: 10px;
        }
        .world-badge.unlocked-badge {
          background: rgba(34, 197, 94, 0.08);
          color: var(--success);
          border: 1px solid rgba(34, 197, 94, 0.2);
        }
        .world-badge.locked-badge {
          background: rgba(239, 68, 68, 0.08);
          color: var(--danger);
          border: 1px solid rgba(239, 68, 68, 0.2);
        }
        .gaming-tab-bar {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 16px;
          flex-wrap: wrap;
        }
        .quest-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-left: 4px solid var(--primary);
          padding: 14px 18px;
          border-radius: var(--radius-md);
          margin-bottom: 12px;
          box-shadow: var(--shadow-sm);
          transition: transform 0.2s ease;
        }
        .quest-card:hover {
          transform: translateX(4px);
        }
        .quest-card.completed {
          border-left-color: var(--success);
          opacity: 0.8;
        }
        .avatar-shop-card {
          border-radius: var(--radius-md);
          border: 1.5px solid var(--border-light);
          padding: 16px;
          text-align: center;
          background: var(--bg-card);
          transition: all 0.3s;
          position: relative;
        }
        .avatar-shop-card.owned {
          border-color: var(--success);
        }
        .avatar-shop-card.active {
          border-color: var(--primary);
          box-shadow: 0 0 12px rgba(37, 99, 235, 0.15);
        }
        .rpg-health-bar {
          height: 12px;
          background: #334155;
          border-radius: var(--radius-full);
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .rpg-health-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.4s ease;
        }
        .balloon-container {
          display: flex;
          gap: 16px;
          justify-content: center;
          margin-top: 20px;
          flex-wrap: wrap;
        }
        .balloon-btn {
          width: 130px;
          height: 160px;
          border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
          background: var(--primary);
          color: white;
          font-size: 4.5rem; /* VERY BIG! */
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          position: relative;
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
          transition: transform 0.2s, background-color 0.2s;
        }
        .balloon-btn::after {
          content: "";
          position: absolute;
          bottom: -12px;
          left: calc(50% - 3px);
          width: 6px;
          height: 12px;
          background: inherit;
        }
        .balloon-btn:hover {
          transform: translateY(-10px) scale(1.08);
        }
        .balloon-btn:nth-child(2n) {
          background: var(--secondary);
        }
        .balloon-btn:nth-child(3n) {
          background: var(--accent);
        }
        .balloon-btn:nth-child(4n) {
          background: var(--warning);
        }
        .picture-match-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-top: 20px;
        }
        .picture-match-btn {
          padding: 20px;
          font-size: 6.5rem; /* VERY BIG! */
          background: var(--bg-card);
          border: 2px solid var(--border-light);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 140px;
          height: 140px;
        }
        .picture-match-btn:hover {
          transform: scale(1.08);
          border-color: var(--primary);
          box-shadow: var(--shadow-lg);
        }
        .picture-match-btn span {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .game-illustrations-wrapper {
          background: linear-gradient(135deg, rgba(37,99,235,0.06), rgba(79,70,229,0.08));
          border-radius: var(--radius-lg);
          padding: 24px;
          border: 1px solid var(--border-light);
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          position: relative;
          overflow: hidden;
        }
        .illustration-shapes div {
          position: absolute;
          border-radius: 50%;
          background: var(--primary);
          opacity: 0.15;
          animation: floatAnimation 8s infinite alternate ease-in-out;
        }
        @keyframes floatAnimation {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(-20px) rotate(360deg); }
        }
      </style>

      <!-- Page Header -->
      <div class="game-illustrations-wrapper">
        <div class="illustration-shapes" style="position:absolute; top:0; left:0; width:100%; height:100%; pointer-events:none;">
          <div style="width:40px; height:40px; top:10%; left:5%; animation-duration: 6s;"></div>
          <div style="width:60px; height:60px; bottom:20%; right:15%; background:var(--accent); animation-duration: 9s;"></div>
          <div style="width:30px; height:30px; top:40%; right:45%; background:var(--secondary); animation-duration: 7s;"></div>
        </div>
        <div class="page-title-group" style="position:relative; z-index:1;">
          <h1 style="font-family:var(--font-heading); font-weight:800; font-size:1.9rem; color:var(--text-primary); margin:0; display:flex; align-items:center; gap:8px;">
            🎮 Learn With Games
          </h1>
          <p style="color:var(--text-secondary); font-size:0.9rem; margin-top:4px;">Play, Learn, Earn and Level Up.</p>
        </div>
        
        <!-- Live Counters Grid -->
        <div style="display:flex; gap:16px; align-items:center; position:relative; z-index:1;">
          <!-- Level Card -->
          <div style="background:rgba(255,255,255,0.7); backdrop-filter:blur(6px); padding:8px 16px; border-radius:var(--radius-md); border:1px solid var(--border-light); text-align:center; box-shadow:var(--shadow-sm);">
            <span style="font-size:0.6rem; color:var(--text-secondary); text-transform:uppercase; font-weight:800; display:block;">Level</span>
            <strong style="font-size:1.15rem; color:var(--primary); font-weight:800;" id="dash-lvl-val">${gs.level}</strong>
          </div>
          <!-- XP Card -->
          <div style="background:rgba(255,255,255,0.7); backdrop-filter:blur(6px); padding:8px 16px; border-radius:var(--radius-md); border:1px solid var(--border-light); text-align:center; box-shadow:var(--shadow-sm);">
            <span style="font-size:0.6rem; color:var(--text-secondary); text-transform:uppercase; font-weight:800; display:block;">XP Earned</span>
            <strong style="font-size:1.15rem; color:var(--secondary); font-weight:800;" id="dash-xp-val">${gs.xp}</strong>
          </div>
          <!-- Coins Card -->
          <div style="background:rgba(255,255,255,0.7); backdrop-filter:blur(6px); padding:8px 16px; border-radius:var(--radius-md); border:1px solid var(--border-light); text-align:center; box-shadow:var(--shadow-sm);">
            <span style="font-size:0.6rem; color:var(--text-secondary); text-transform:uppercase; font-weight:800; display:block;">Coins</span>
            <strong style="font-size:1.15rem; color:var(--accent); font-weight:800;" id="dash-coins-val">🪙 ${gs.coins}</strong>
          </div>
        </div>
      </div>

      <!-- Gaming Tab Bar -->
      <div class="gaming-tab-bar">
        ${tabBtn("map", "Adventure Map", "🗺️")}
        ${tabBtn("shop", "Shop & Achievements", "🏆")}
        ${tabBtn("insights", "Parent & Teacher Insights", "📊")}
        ${tabBtn("events", "Special Events & Quests", "📅")}
      </div>

      <!-- Main Rendered Tab Area -->
      ${mainBodyHTML}

    </div>
  `;
}

// -------------------------------------------------------------
// TAB 1: ADVENTURE MAP HTML
// -------------------------------------------------------------
function getMapTabHTML() {
  const gs = AppState.gamingState;
  
  // Grade evaluation category helper
  const studentClass = AppState.user.class || "Class 12-A";
  let gradeCategory = "";
  if (studentClass.includes("Class 1") || studentClass.includes("Class 2") || studentClass.includes("LKG") || studentClass.includes("UKG")) {
    gradeCategory = "LKG - Class 2 Category (Visual Games)";
  } else if (studentClass.includes("Class 3") || studentClass.includes("Class 4") || studentClass.includes("Class 5")) {
    gradeCategory = "Class 3 - Class 5 Category (Interactive Games)";
  } else {
    gradeCategory = "Class 6 - Class 10 Category (Advanced Challenges)";
  }

  // Active syllabus link check
  let syllabusLinkBanner = "";
  if (studentClass.includes("12")) {
    syllabusLinkBanner = `
      <div class="card" style="border-left:4px solid var(--accent); padding:12px 16px; font-size:0.8rem; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; background:rgba(6,182,212,0.03);">
        <div>
          🔥 <strong>Syllabus-Linked Bonus Event:</strong> Mathematics Chapter 2 (Calculus/Integration) is currently active in class!
          <span style="display:block; font-size:0.7rem; color:var(--text-secondary); margin-top:2px;">Playing games in <strong>Math Galaxy</strong> awards <strong>+25% Bonus XP</strong>!</span>
        </div>
        <span class="exam-priority-badge high" style="font-size:0.6rem;">+25% XP ACTIVE</span>
      </div>
    `;
  } else if (studentClass.includes("10")) {
    syllabusLinkBanner = `
      <div class="card" style="border-left:4px solid var(--accent); padding:12px 16px; font-size:0.8rem; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; background:rgba(6,182,212,0.03);">
        <div>
          🔥 <strong>Syllabus-Linked Bonus Event:</strong> English Chapter 4 (Vocabulary building) is active!
          <span style="display:block; font-size:0.7rem; color:var(--text-secondary); margin-top:2px;">Playing games in <strong>Word Valley</strong> awards <strong>+20% Bonus XP</strong>!</span>
        </div>
        <span class="exam-priority-badge high" style="font-size:0.6rem;">+20% XP ACTIVE</span>
      </div>
    `;
  }

  // Worlds registry
  const worlds = [
    { name: "Number Kingdom", icon: "🏰", desc: "Visual math, counting, shape and color challenges.", category: "LKG - Class 2", minLvl: 1, coinCost: 0 },
    { name: "Word Valley", icon: "🏔️", desc: "Missing alphabets, picture matching, and basic vocabulary.", category: "LKG - Class 2", minLvl: 1, coinCost: 0 },
    { name: "Math Galaxy", icon: "🪐", desc: "Math racer highway, division speedruns, and multipliers.", category: "Class 3 - 5", minLvl: 1, coinCost: 0 },
    { name: "Grammar Island", icon: "🏝️", desc: "Snake & Ladder verbs, grammar tenses and spelling quests.", category: "Class 3 - 5", minLvl: 2, coinCost: 50 },
    { name: "Knowledge City", icon: "🌆", desc: "Quiz battles, historical timelines, and subject card pairs.", category: "Class 3 - 5", minLvl: 3, coinCost: 100 },
    { name: "Logic Forest", icon: "🌲", desc: "Coding logic puzzles and algebraic sword battles.", category: "Class 6 - 10", minLvl: 5, coinCost: 150 },
    { name: "Future Tech World", icon: "🚀", desc: "Advanced science escape rooms and compound syntax gates.", category: "Class 6 - 10", minLvl: 8, coinCost: 250 },
    { name: "Knowledge Arena", icon: "🏟️", desc: "Timed exam survival mode and school-wide arena olympiads.", category: "Class 6 - 10", minLvl: 10, coinCost: 400 }
  ];

  let worldsHTML = "";
  worlds.forEach(w => {
    const isUnlocked = gs.unlockedWorlds.includes(w.name) || w.coinCost === 0;
    
    if (isUnlocked) {
      worldsHTML += `
        <div class="world-card unlocked" onclick="window.switchGameWorld('${w.name}')">
          <div style="font-size:3.2rem; margin-bottom:12px; filter:drop-shadow(0 6px 8px rgba(0,0,0,0.1));">${w.icon}</div>
          <strong style="font-size:1.05rem; display:block; color:var(--text-primary); font-family:var(--font-heading);">${w.name}</strong>
          <span style="font-size:0.75rem; color:var(--text-secondary); display:block; margin:4px 0 8px 0;">${w.desc}</span>
          <div style="font-size:0.65rem; color:var(--primary); font-weight:700; background:rgba(37,99,235,0.05); padding:4px 8px; border-radius:2px; display:inline-block;">${w.category}</div>
          <div><span class="world-badge unlocked-badge">🔓 Unlocked</span></div>
        </div>
      `;
    } else {
      worldsHTML += `
        <div class="world-card locked" onclick="window.confirmUnlockWorld('${w.name}', ${w.coinCost}, ${w.minLvl})">
          <div style="font-size:3.2rem; margin-bottom:12px; filter:blur(3px); opacity:0.6;">${w.icon}</div>
          <strong style="font-size:1.05rem; display:block; color:var(--text-secondary);">${w.name}</strong>
          <span style="font-size:0.75rem; color:var(--text-secondary); display:block; margin:4px 0 8px 0; filter:blur(1.5px);">${w.desc}</span>
          <div style="font-size:0.65rem; color:var(--text-secondary); font-weight:700; background:var(--bg-main); padding:4px 8px; border-radius:2px; display:inline-block; margin-bottom:8px;">Requires Lvl ${w.minLvl}</div>
          <div><span class="world-badge locked-badge">🔒 Unlock (🪙${w.coinCost})</span></div>
        </div>
      `;
    }
  });

  return `
    <div style="margin-bottom:24px;">
      
      <!-- Grade level simulator / active status -->
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; margin-bottom:20px; background:rgba(79,70,229,0.03); border:1px solid var(--border-light); padding:12px 20px; border-radius:var(--radius-md);">
        <div>
          <span style="font-size:0.7rem; color:var(--text-secondary); text-transform:uppercase; font-weight:800; display:block;">Current Category</span>
          <strong style="font-size:0.95rem; color:var(--primary);">${gradeCategory}</strong>
        </div>
        
        <!-- Live switch class to let user test everything -->
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-size:0.75rem; font-weight:600; color:var(--text-secondary);">Demo Switch Grade:</span>
          <select onchange="window.demoChangeGradeClass(this.value)" class="form-input" style="padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); width:auto; cursor:pointer; background:#FFFFFF;">
            <option value="Class 1" ${studentClass.includes("Class 1") ? 'selected' : ''}>Class 1 (LKG - Class 2 Games)</option>
            <option value="Class 4" ${studentClass.includes("Class 4") ? 'selected' : ''}>Class 4 (Class 3 - Class 5 Games)</option>
            <option value="Class 8" ${studentClass.includes("Class 8") ? 'selected' : ''}>Class 8 (Class 6 - Class 10 Games)</option>
            <option value="Class 12-A" ${studentClass.includes("12") ? 'selected' : ''}>Class 12-A (Advanced Challenges)</option>
          </select>
        </div>
      </div>

      ${syllabusLinkBanner}

      <!-- Interactive map grid of worlds -->
      <h3 style="font-size:1.15rem; font-weight:800; color:var(--text-primary); margin:24px 0 12px 0; font-family:var(--font-heading);">🗺️ Educational Adventure Worlds</h3>
      <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:20px; margin-top:0;">Level up your academic experience by completing challenges and exploring locked worlds.</p>
      
      <div class="map-world-grid">
        ${worldsHTML}
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// TAB 2: ACHIEVEMENTS & SHOP HTML
// -------------------------------------------------------------
function getShopTabHTML() {
  const gs = AppState.gamingState;

  // Streak details
  const streakCard = (label, days, active, icon) => `
    <div style="background:var(--bg-main); border:1px solid var(--border-light); padding:12px; border-radius:var(--radius-sm); text-align:center;">
      <span style="font-size:1.5rem; display:block;">${icon}</span>
      <strong style="display:block; font-size:0.95rem; color:${active ? 'var(--warning)' : 'var(--text-secondary)'}; margin-top:4px;">${days} Days</strong>
      <span style="font-size:0.6rem; color:var(--text-secondary); text-transform:uppercase; font-weight:700;">${label}</span>
    </div>
  `;

  // Avatar items for coin shop
  const avatars = [
    { icon: "🧑‍💻", name: "Default Scholar", cost: 0 },
    { icon: "🤖", name: "Robo Einstein", cost: 50 },
    { icon: "🚀", name: "Astro Explorer", cost: 100 },
    { icon: "🧙", name: "Math Wizard", cost: 200 },
    { icon: "🦖", name: "Dino Coder", cost: 300 },
    { icon: "🦄", name: "Pixel Legend", cost: 500 }
  ];

  let avatarsShopHTML = "";
  avatars.forEach(av => {
    const isOwned = gs.unlockedAvatars.includes(av.icon);
    const isActive = gs.activeAvatar === av.icon;
    let shopActionBtn = "";

    if (isActive) {
      shopActionBtn = `<button class="btn btn-secondary" style="padding:6px 12px; font-size:0.7rem; width:100%; font-weight:800;" disabled>⚡ ACTIVE</button>`;
    } else if (isOwned) {
      shopActionBtn = `<button onclick="window.equipAvatarIcon('${av.icon}')" class="btn btn-secondary" style="padding:6px 12px; font-size:0.7rem; width:100%; font-weight:800; background:rgba(37,99,235,0.05); color:var(--primary); border:1px solid var(--primary);">EQUIP</button>`;
    } else {
      shopActionBtn = `<button onclick="window.buyAvatarIcon('${av.name}', ${av.cost}, '${av.icon}')" class="btn btn-login" style="padding:6px 12px; font-size:0.7rem; width:100%; font-weight:800;">🪙 BUY ${av.cost}</button>`;
    }

    avatarsShopHTML += `
      <div class="avatar-shop-card ${isActive ? 'active' : (isOwned ? 'owned' : '')}">
        <div style="font-size:2.8rem; margin-bottom:8px;">${av.icon}</div>
        <strong style="font-size:0.8rem; display:block; color:var(--text-primary); margin-bottom:4px;">${av.name}</strong>
        ${shopActionBtn}
      </div>
    `;
  }
  );

  // Badge Showcase Cabinet
  const badgesList = [
    { icon: "📐", name: "Math Champion", desc: "Solve 50 Math Racer questions", category: "Mathematics", unlocked: gs.badges.includes("Math Champion") },
    { icon: "🧪", name: "Science Explorer", desc: "Unlock 3 rooms in Science Lab", category: "Physics/Chemistry", unlocked: gs.badges.includes("Science Explorer") },
    { icon: "📖", name: "Reading Master", desc: "Form 20 correct words in games", category: "English", unlocked: gs.badges.includes("Reading Master") },
    { icon: "📅", name: "Perfect Attendance Gamer", desc: "7-day learning streak active", category: "Consistency", unlocked: gs.streaks.daily >= 7 },
    { icon: "⚡", name: "Quiz Legend", desc: "100% correct in RPG Quiz Battle", category: "General", unlocked: gs.badges.includes("Quiz Legend") },
    { icon: "🥇", name: "Top Learner", desc: "Unlock Level 10 and 2000 XP", category: "Leveling", unlocked: gs.level >= 10 },
    { icon: "🏆", name: "Weekly Winner", desc: "Reach top 3 weekly leaderboard", category: "Competition", unlocked: gs.badges.includes("Weekly Winner") },
    { icon: "🔥", name: "Monthly Winner", desc: "Solve 10 daily challenges in a month", category: "Activity", unlocked: gs.badges.includes("Monthly Winner") }
  ];

  let badgesHTML = "";
  badgesList.forEach(b => {
    badgesHTML += `
      <div style="padding:16px 12px; background:var(--bg-card); border:1.5px solid ${b.unlocked ? 'var(--border-light)' : 'rgba(0,0,0,0.03)'}; border-radius:var(--radius-md); text-align:center; opacity:${b.unlocked ? '1' : '0.45'}; transition:all 0.3s; position:relative; box-shadow:var(--shadow-sm); filter:${b.unlocked ? 'none' : 'grayscale(1)'}">
        <div style="font-size:2.4rem; margin-bottom:8px;">${b.icon}</div>
        <strong style="font-size:0.8rem; display:block; color:var(--text-primary);">${b.name}</strong>
        <span style="font-size:0.6rem; color:var(--text-secondary); display:block; margin-top:2px; min-height:26px;">${b.desc}</span>
        <span class="exam-priority-badge ${b.unlocked ? 'low' : 'high'}" style="font-size:0.55rem; padding:2px 6px; border-radius:2px; display:inline-block; margin-top:8px;">
          ${b.unlocked ? '🏆 UNLOCKED' : '🔒 LOCKED'}
        </span>
      </div>
    `;
  });

  return `
    <div class="home-layout" style="grid-template-columns: 1fr 1.6fr; gap:24px;">
      
      <!-- Player Card Details & Avatar Shop -->
      <div style="display:flex; flex-direction:column; gap:24px;">
        
        <!-- Player Profile Card (Upgraded) -->
        <div class="card" style="padding:20px; border-top:4px solid var(--primary);">
          <div style="display:flex; gap:16px; align-items:center; margin-bottom:16px;">
            <div style="font-size:2.8rem; background:rgba(37,99,235,0.08); width:64px; height:64px; display:flex; align-items:center; justify-content:center; border-radius:var(--radius-full); border:2px solid var(--primary);">${gs.activeAvatar}</div>
            <div style="flex:1;">
              <h3 style="font-size:1.15rem; font-weight:800; margin:0; color:var(--text-primary);">${AppState.user.name}</h3>
              <p style="font-size:0.75rem; color:var(--text-secondary); margin:2px 0 0 0;">Class: <strong>${AppState.user.class}</strong> • Active Avatar</p>
            </div>
          </div>

          <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light); font-size:0.8rem; margin-bottom:16px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:4px; font-weight:600;">
              <span>XP Level Progression</span>
              <span style="color:var(--primary);">Level ${gs.level}</span>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.65rem; color:var(--text-secondary); margin-bottom:4px;">
              <span>${gs.xp} / 2000 XP</span>
              <span>Need ${2000 - gs.xp} XP to Lvl ${gs.level+1}</span>
            </div>
            <div class="progress-bar-bg" style="height:6px;">
              <div class="progress-bar-fill" style="width:${(gs.xp / 2000) * 100}%; background:linear-gradient(90deg, var(--primary), var(--accent));"></div>
            </div>
          </div>

          <!-- Streaks Cabinet -->
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin-bottom:12px;">
            ${streakCard("Daily Streak", gs.streaks.daily, true, "🔥")}
            ${streakCard("Weekly Streak", gs.streaks.weekly, gs.streaks.weekly > 0, "⚡")}
            ${streakCard("Monthly Streak", gs.streaks.monthly, gs.streaks.monthly > 0, "📅")}
          </div>
        </div>

        <!-- Coin Unlocks Shop -->
        <div class="card" style="padding:20px;">
          <h3 style="font-size:1rem; font-weight:800; color:var(--text-primary); margin:0 0 4px 0;">🪙 Avatar & Customization Shop</h3>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin:0 0 16px 0;">Spend your academic learning coins to unlock exclusive profiles.</p>
          
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px;">
            ${avatarsShopHTML}
          </div>
        </div>

      </div>

      <!-- Badge Cabinet Showcase -->
      <div class="card" style="padding:24px;">
        <h3 style="font-size:1.1rem; font-weight:800; color:var(--text-primary); margin:0 0 4px 0; font-family:var(--font-heading);">🏆 Achievement Badge Cabinet</h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin:0 0 20px 0;">Complete milestone challenges across syllabus subjects to unlock trophies.</p>
        
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(130px, 1fr)); gap:16px;">
          ${badgesHTML}
        </div>
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// TAB 3: INSIGHTS DASHBOARDS (PARENT & TEACHER)
// -------------------------------------------------------------
function getInsightsTabHTML() {
  return `
    <div class="home-layout" style="grid-template-columns: 1fr 1fr; gap:24px;">
      
      <!-- Parent Insight Cards -->
      <div class="card" style="padding:24px; border-top:4px solid var(--success);">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-light); padding-bottom:12px; margin-bottom:20px;">
          <div>
            <h3 style="margin:0; font-size:1.1rem; font-weight:800; color:var(--text-primary);">👨‍👩‍👦 Parent Insights Audit</h3>
            <span style="font-size:0.75rem; color:var(--text-secondary);">Real-time metrics on children gameplay and growth.</span>
          </div>
          <span class="exam-priority-badge low" style="font-size:0.6rem; text-transform:uppercase;">Parent View</span>
        </div>

        <!-- Metric rows -->
        <div style="display:flex; flex-direction:column; gap:16px; font-size:0.8rem; margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-main); padding:10px 14px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
            <span>⏱️ Cumulative Learning Time:</span>
            <strong style="color:var(--text-primary); font-size:0.9rem;">4 Hrs 45 Mins this week</strong>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-main); padding:10px 14px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
            <span>🎮 Syllabus Games Completed:</span>
            <strong style="color:var(--text-primary); font-size:0.9rem;">18 Interactive Sessions</strong>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-main); padding:10px 14px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
            <span>📈 Estimated Academic Growth:</span>
            <strong style="color:var(--success); font-size:0.9rem;">+14.2% Marks Improvement</strong>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-main); padding:10px 14px; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
            <span>🔥 Learning Consistency Score:</span>
            <strong style="color:var(--warning); font-size:0.9rem;">96% Active Days</strong>
          </div>
        </div>

        <!-- Growth Curve Chart (SVG) -->
        <h4 style="font-size:0.85rem; font-weight:800; color:var(--text-primary); margin:0 0 10px 0;">Knowledge Growth Index Curve</h4>
        <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1px solid var(--border-light); margin-bottom:20px;">
          <svg viewBox="0 0 300 120" style="width:100%; height:100px;">
            <path d="M 10 90 Q 75 80 150 45 T 290 20" fill="none" stroke="var(--success)" stroke-width="3" />
            <!-- Dots along path -->
            <circle cx="10" cy="90" r="4" fill="var(--success)" />
            <circle cx="85" cy="78" r="4" fill="var(--success)" />
            <circle cx="160" cy="42" r="4" fill="var(--success)" />
            <circle cx="290" cy="20" r="4" fill="var(--success)" />
            
            <text x="15" y="112" fill="var(--text-secondary)" font-size="8">Week 1</text>
            <text x="80" y="112" fill="var(--text-secondary)" font-size="8">Week 2</text>
            <text x="155" y="112" fill="var(--text-secondary)" font-size="8">Week 3</text>
            <text x="250" y="112" fill="var(--text-secondary)" font-size="8">Active Week</text>
            
            <text x="255" y="18" fill="var(--success)" font-size="8" font-weight="bold">92% Mastery</text>
            <!-- Grid lines -->
            <line x1="10" y1="100" x2="290" y2="100" stroke="var(--border-light)" stroke-width="1" stroke-dasharray="2 4" />
            <line x1="10" y1="60" x2="290" y2="60" stroke="var(--border-light)" stroke-width="1" stroke-dasharray="2 4" />
          </svg>
        </div>

        <!-- Subject Performance insights -->
        <h4 style="font-size:0.85rem; font-weight:800; color:var(--text-primary); margin:0 0 10px 0;">Subject Skill Strengths</h4>
        <div style="display:flex; flex-direction:column; gap:8px; font-size:0.75rem;">
          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:2px;">
              <span>📐 Algebra & Calculus (Math Galaxy):</span>
              <strong style="color:var(--primary);">94% Mastery (Excellent)</strong>
            </div>
            <div class="progress-bar-bg" style="height:5px;"><div class="progress-bar-fill" style="width:94%; background:var(--primary);"></div></div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:2px;">
              <span>🧪 Molecular Polymers (Science Planet):</span>
              <strong style="color:var(--secondary);">88% Mastery (Strong)</strong>
            </div>
            <div class="progress-bar-bg" style="height:5px;"><div class="progress-bar-fill" style="width:88%; background:var(--secondary);"></div></div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:2px;">
              <span>📖 Verb Tenses (Word Valley):</span>
              <strong style="color:var(--warning);">70% Mastery (Needs Work)</strong>
            </div>
            <div class="progress-bar-bg" style="height:5px;"><div class="progress-bar-fill" style="width:70%; background:var(--warning);"></div></div>
          </div>
        </div>

      </div>

      <!-- Teacher Insight Cards -->
      <div class="card" style="padding:24px; border-top:4px solid var(--primary);">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-light); padding-bottom:12px; margin-bottom:20px;">
          <div>
            <h3 style="margin:0; font-size:1.1rem; font-weight:800; color:var(--text-primary);">👩‍🏫 Teacher Engagement Portal</h3>
            <span style="font-size:0.75rem; color:var(--text-secondary);">Verify topic mastery and dispatch recommended tasks.</span>
          </div>
          <span class="exam-priority-badge low" style="font-size:0.6rem; text-transform:uppercase; background:rgba(37,99,235,0.06); color:var(--primary);">Teacher View</span>
        </div>

        <!-- Engagement Statistics -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px; text-align:center;">
          <div style="background:var(--bg-main); border:1px solid var(--border-light); padding:12px; border-radius:var(--radius-sm);">
            <span style="font-size:0.6rem; color:var(--text-secondary); text-transform:uppercase; font-weight:800; display:block;">Active Engagement</span>
            <strong style="font-size:1.15rem; color:var(--primary);">8.5 Hours/Week</strong>
          </div>
          <div style="background:var(--bg-main); border:1px solid var(--border-light); padding:12px; border-radius:var(--radius-sm);">
            <span style="font-size:0.6rem; color:var(--text-secondary); text-transform:uppercase; font-weight:800; display:block;">Average Accuracy</span>
            <strong style="font-size:1.15rem; color:var(--success);">88.6% Correct</strong>
          </div>
        </div>

        <!-- Common Mistakes analysis -->
        <h4 style="font-size:0.85rem; font-weight:800; color:var(--text-primary); margin:0 0 10px 0;">Syllabus Mistake Log (Recent Attempts)</h4>
        <div style="display:flex; flex-direction:column; gap:10px; font-size:0.75rem; margin-bottom:20px;">
          <div style="background:rgba(239,68,68,0.02); border-left:3px solid var(--danger); padding:8px 12px; border-radius:var(--radius-xs);">
            <strong>Integration Constants:</strong> Student forgot to append "+ C" in Math Racer.
            <span style="display:block; font-size:0.65rem; color:var(--text-secondary); margin-top:2px;">Triggered: 3 times in Calculus module</span>
          </div>
          <div style="background:rgba(239,68,68,0.02); border-left:3px solid var(--danger); padding:8px 12px; border-radius:var(--radius-xs);">
            <strong>Solenoid Induction Units:</strong> Confused Henry and Weber in Science Escape.
            <span style="display:block; font-size:0.65rem; color:var(--text-secondary); margin-top:2px;">Triggered: 1 time in Electromagnetism lock</span>
          </div>
        </div>

        <!-- Recommended games -->
        <h4 style="font-size:0.85rem; font-weight:800; color:var(--text-primary); margin:0 0 10px 0;">Teacher Recommendations</h4>
        <div style="display:flex; flex-direction:column; gap:10px; font-size:0.8rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(37,99,235,0.03); border:1px solid var(--border-light); padding:10px 14px; border-radius:var(--radius-sm);">
            <div>
              <strong>Practice Word Builder:</strong>
              <span style="display:block; font-size:0.65rem; color:var(--text-secondary);">Focuses on weak verb spelling chapters.</span>
            </div>
            <button onclick="window.switchGamesTab('map')" class="btn btn-secondary" style="padding:4px 8px; font-size:0.65rem;">Play Target</button>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(37,99,235,0.03); border:1px solid var(--border-light); padding:10px 14px; border-radius:var(--radius-sm);">
            <div>
              <strong>Play Memory Cards:</strong>
              <span style="display:block; font-size:0.65rem; color:var(--text-secondary);">Improves recall of chemistry formulas.</span>
            </div>
            <button onclick="window.switchGamesTab('map')" class="btn btn-secondary" style="padding:4px 8px; font-size:0.65rem;">Play Target</button>
          </div>
        </div>

      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// TAB 4: SPECIAL EVENTS & DAILY CHALLENGES HTML
// -------------------------------------------------------------
function getEventsTabHTML() {
  const gs = AppState.gamingState;

  // Quest rows with claim buttons
  const questRow = (id, title, rewardText, isCompleted, xp, coins) => {
    const isClaimed = gs.claimedQuests.includes(id);
    let claimBtn = "";

    if (isClaimed) {
      claimBtn = `<button class="btn btn-secondary" style="padding:6px 12px; font-size:0.7rem; font-weight:800;" disabled>CLAIMED ✅</button>`;
    } else if (isCompleted) {
      claimBtn = `<button onclick="window.claimQuestReward('${id}', ${xp}, ${coins})" class="btn btn-login" style="padding:6px 12px; font-size:0.7rem; font-weight:800; background:var(--success);">CLAIM REWARD</button>`;
    } else {
      claimBtn = `<button class="btn btn-secondary" style="padding:6px 12px; font-size:0.7rem; color:var(--text-secondary); cursor:not-allowed;" disabled>IN PROGRESS</button>`;
    }

    return `
      <div class="quest-card ${isCompleted ? 'completed' : ''}">
        <div>
          <strong style="color:var(--text-primary); font-size:0.85rem; display:block;">${title}</strong>
          <span style="font-size:0.7rem; color:var(--text-secondary); display:block; margin-top:2px;">Rewards: <strong style="color:var(--accent);">${rewardText}</strong></span>
        </div>
        ${claimBtn}
      </div>
    `;
  };

  return `
    <div class="home-layout" style="grid-template-columns: 1.5fr 1fr; gap:24px;">
      
      <!-- Quests Section -->
      <div class="card" style="padding:24px;">
        <h3 style="font-size:1.1rem; font-weight:800; color:var(--text-primary); margin:0 0 4px 0; font-family:var(--font-heading);">📅 Active Challenge Quests</h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin:0 0 20px 0;">Accomplish daily tasks in games to unlock extra currencies.</p>
        
        <h4 style="font-size:0.8rem; color:var(--primary); font-weight:800; text-transform:uppercase; margin-bottom:10px;">Daily Challenges</h4>
        ${questRow("quest-daily-1", "Daily Speedrun: Complete 1 Math Racer challenge.", "+50 XP • 🪙 10 Coins", true, 50, 10)}
        ${questRow("quest-daily-2", "Color Hunt Master: Score a perfect round in Color Hunt.", "+50 XP • 🪙 10 Coins", false, 50, 10)}
        
        <h4 style="font-size:0.8rem; color:var(--secondary); font-weight:800; text-transform:uppercase; margin-top:20px; margin-bottom:10px;">Weekly Challenges</h4>
        ${questRow("quest-weekly-1", "Lab Escape Room Master: Crack 3 locks in Science Escape.", "+150 XP • 🪙 30 Coins", gs.completedGames >= 1, 150, 30)}
        ${questRow("quest-weekly-2", "Ladder Climber: Ascend 2 ladders in Word Snake & Ladder.", "+100 XP • 🪙 20 Coins", true, 100, 20)}
        
        <h4 style="font-size:0.8rem; color:var(--warning); font-weight:800; text-transform:uppercase; margin-top:20px; margin-bottom:10px;">Monthly & Seasonal Challenges</h4>
        ${questRow("quest-monthly-1", "Academic Overlord: Earn 1000 XP inside games this month.", "+500 XP • 🪙 100 Coins • 🏆 'Quiz Legend' Badge", gs.level >= 13, 500, 100)}
      </div>

      <!-- Special Events Sidebar -->
      <div style="display:flex; flex-direction:column; gap:24px;">
        
        <!-- Live event countdown card -->
        <div class="card" style="padding:20px; background:linear-gradient(135deg, rgba(79,70,229,0.06), rgba(37,99,235,0.04)); border:1px solid var(--border-light);">
          <span class="exam-priority-badge high" style="font-size:0.55rem; margin-bottom:8px; display:inline-block;">🔥 LIVE FESTIVAL EVENT</span>
          <h3 style="font-size:1rem; font-weight:800; color:var(--text-primary); margin:0 0 4px 0;">Math Week Challenges</h3>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin:0 0 16px 0;">Play any arithmetic games in Math Galaxy or Logic Forest to earn triple XP points!</p>
          
          <div style="display:flex; justify-content:space-between; align-items:center; background:#FFFFFF; padding:8px 12px; border-radius:var(--radius-sm); border:1px solid var(--border-light); font-size:0.75rem;">
            <span>Event Closes In:</span>
            <strong style="color:var(--danger);">02d : 14h : 35m</strong>
          </div>
        </div>

        <!-- Olympiad Banner -->
        <div class="card" style="padding:20px;">
          <h3 style="font-size:0.95rem; font-weight:800; color:var(--text-primary); margin:0 0 4px 0;">☄️ Science Olympiad Arena</h3>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin:0 0 12px 0;">Submit answers to daily experimental questions. Top scoring students represent the academy in national qualifiers.</p>
          <button onclick="window.switchGamesTab('map')" class="btn btn-secondary" style="font-size:0.7rem; padding:6px 12px; width:100%;">Enter Arena</button>
        </div>

        <!-- Reading Marathon Banner -->
        <div class="card" style="padding:20px;">
          <h3 style="font-size:0.95rem; font-weight:800; color:var(--text-primary); margin:0 0 4px 0;">📚 Reading Marathon Quests</h3>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin:0 0 12px 0;">Join the grammar island puzzle sprints. Earn exclusive 'Reading Master' badge frame frames.</p>
          <button onclick="window.switchGamesTab('map')" class="btn btn-secondary" style="font-size:0.7rem; padding:6px 12px; width:100%;">Start Marathon</button>
        </div>

      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// SUB-VIEW: LISTING GAMES FOR ACTIVE WORLD
// -------------------------------------------------------------
function getWorldGamesListHTML() {
  const gs = AppState.gamingState;
  
  // Games Registry by category/world
  const allWorldGames = {
    "Number Kingdom": [
      { id: "number-jump", name: "Number Jump", desc: "Jump onto correct numbers sequentially. Avoid negative math hurdles!", xp: 60, coins: 5, difficulty: "Easy", linkedSyllabus: "LKG Maths: Basic Counting" },
      { id: "shape-explorer", name: "Shape Explorer", desc: "Match outlines with floating geometric figures.", xp: 60, coins: 5, difficulty: "Easy", linkedSyllabus: "LKG Maths: Basic Shapes" },
      { id: "color-hunt", name: "Color Hunt", desc: "Select colors requested by the visual prompter.", xp: 60, coins: 5, difficulty: "Easy", linkedSyllabus: "LKG Art: Color Schemes" }
    ],
    "Word Valley": [
      { id: "alphabet-adventure", name: "Alphabet Adventure", desc: "Catch floating balloon letters to fill spelling gaps!", xp: 70, coins: 8, difficulty: "Easy", linkedSyllabus: "Class 1 English: Alphabet gaps" },
      { id: "picture-match", name: "Picture Match", desc: "Match vocabulary nouns with correct emoji icons.", xp: 60, coins: 5, difficulty: "Easy", linkedSyllabus: "Class 1 English: Noun association" },
      { id: "animal-world", name: "Animal World", desc: "Learn animal spellings and match shapes.", xp: 70, coins: 8, difficulty: "Easy", linkedSyllabus: "Class 1 Biology: Animal terms" }
    ],
    "Math Galaxy": [
      { id: "math-racer", name: "Math Speed Racer", desc: "Steer your highway vehicle into lanes containing correct arithmetic and calculus values to accelerate!", xp: 100, coins: 15, difficulty: "Medium", linkedSyllabus: "Class 5 Maths: Arithmetic & algebra" },
      { id: "treasure-mult", name: "Treasure Multiplication", desc: "Unlock lockboxes by evaluating algebraic calculations.", xp: 80, coins: 10, difficulty: "Medium", linkedSyllabus: "Class 4 Maths: Factors & products" }
    ],
    "Grammar Island": [
      { id: "snake-ladder-words", name: "Word Snake & Ladder", desc: "Verify spelling gaps. Climb ladders on correct letters, slide down snakes on errors.", xp: 100, coins: 15, difficulty: "Medium", linkedSyllabus: "Class 4 English: Verb vocabulary" },
      { id: "word-builder", name: "Word Builder", desc: "Rearrange jumbled anagram structures into syllabus vocabulary.", xp: 90, coins: 12, difficulty: "Medium", linkedSyllabus: "Class 5 English: Spelling chains" }
    ],
    "Knowledge City": [
      { id: "memory-cards", name: "Concept Memory Cards", desc: "Flip cards in a matrix grid to match chemistry symbols and names.", xp: 80, coins: 10, difficulty: "Medium", linkedSyllabus: "Class 5 Chemistry: Symbols" },
      { id: "quiz-battle", name: "RPG Quiz Battle", desc: "Face Dr. Catherine Halsey in an academic battle! Attack the tutor boss by answering questions correctly.", xp: 120, coins: 20, difficulty: "Hard", linkedSyllabus: "Class 5 Science: Biology & units" }
    ],
    "Logic Forest": [
      { id: "coding-logic-challenge", name: "Coding Logic Challenge", desc: "Rearrange syntax blocks in correct sequence orders to solve logic challenges.", xp: 110, coins: 18, difficulty: "Hard", linkedSyllabus: "Class 7 Computer: Array structures" },
      { id: "math-warrior", name: "Math Warrior Equations", desc: "Foil equation attacks using sword shields containing algebraic solutions.", xp: 120, coins: 20, difficulty: "Hard", linkedSyllabus: "Class 8 Maths: Algebraic equations" }
    ],
    "Future Tech World": [
      { id: "science-escape", name: "Science Lab Escape", desc: "Escape the locked institute! Solve Physics, Chemistry and Biology lockbox equations.", xp: 150, coins: 25, difficulty: "Hard", linkedSyllabus: "Class 10 Physics: Solenoids & Polymers" },
      { id: "grammar-master", name: "Grammar Master Gates", desc: "Bypass checkpoint security gates by correcting complex voice tense syntax errors.", xp: 130, coins: 22, difficulty: "Hard", linkedSyllabus: "Class 9 English: Passive voice" }
    ],
    "Knowledge Arena": [
      { id: "exam-survival", name: "Exam Survival Mode", desc: "Defend against timed countdown questions. Survive relentless trivia.", xp: 200, coins: 50, difficulty: "Insane", linkedSyllabus: "General: Advanced Term Quiz" },
      { id: "knowledge-arena", name: "Knowledge Arena Quiz", desc: "Showcase your general subject expertise across sciences and math in the grand arena.", xp: 180, coins: 40, difficulty: "Hard", linkedSyllabus: "General: Subject Olympiad" },
      { id: "history-timeline", name: "History Timeline Quest", desc: "Arrange major historic discoveries and world events in chronological order.", xp: 150, coins: 30, difficulty: "Hard", linkedSyllabus: "Class 8 History: Timelines" }
    ]
  };

  const list = allWorldGames[gs.activeWorld] || [];
  
  let gamesHTML = "";
  
  if (list.length === 0) {
    gamesHTML = `
      <div class="card" style="padding:40px; text-align:center; color:var(--text-secondary);">
        <h4>No games currently mapped to this world.</h4>
        <p>Return to Adventure map to choose another region.</p>
      </div>
    `;
  } else {
    list.forEach(game => {
      // Syllabus link highlight bonus
      let bonusTag = "";
      if (AppState.user.class.includes("12") && gs.activeWorld === "Math Galaxy") {
        bonusTag = `<span class="exam-priority-badge high" style="font-size:0.6rem; margin-left:8px;">🔥 +25% XP SYLLABUS BONUS</span>`;
      } else if (AppState.user.class.includes("10") && gs.activeWorld === "Word Valley") {
        bonusTag = `<span class="exam-priority-badge high" style="font-size:0.6rem; margin-left:8px;">🔥 +20% XP SYLLABUS BONUS</span>`;
      }

      const currentLvl = gs.gameProgress[game.id] || 1;

      gamesHTML += `
        <div class="card game-world-node card-hover-lift" style="padding:20px; border:1px solid var(--border-light); display:flex; justify-content:space-between; flex-wrap:wrap; gap:16px; margin-bottom:14px; align-items:center; background:#FFFFFF;">
          <div style="flex:1; min-width:240px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <h4 style="font-size:1.05rem; font-weight:800; margin:0; color:var(--text-primary);">${game.name}</h4>
              <span class="exam-priority-badge medium" style="font-size:0.55rem; padding:2px 6px; border-radius:2px;">${game.difficulty}</span>
              ${bonusTag}
            </div>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin:6px 0 10px 0;">${game.desc}</p>
            <span style="font-size:0.7rem; color:var(--text-secondary); display:block;">📚 Linked Syllabus: <strong style="color:var(--primary);">${game.linkedSyllabus}</strong></span>
          </div>
          <div style="text-align:right; display:flex; flex-direction:column; gap:8px;">
            <span style="font-size:0.75rem; font-weight:700; color:var(--secondary);">+${game.xp} XP • 🪙 ${game.coins} Coins</span>
            <button class="btn btn-login" onclick="window.startActiveGame('${game.id}')" style="padding:8px 16px; font-size:0.8rem; border-radius:var(--radius-sm); width:auto;">Play Level ${currentLvl}</button>
          </div>
        </div>
      `;
    });
  }

  return `
    <div class="games-view animate-fade">
      
      <!-- Back button -->
      <button class="btn btn-secondary" onclick="window.closeGameWorld()" style="display:flex; align-items:center; gap:6px; font-size:0.8rem; font-weight:700; padding:8px 14px; border-radius:var(--radius-sm); margin-bottom:20px; width:auto; border:1px solid var(--border-light); background:#FFFFFF;">
        ⬅ Back to Adventure Map
      </button>

      <div class="card" style="padding:24px; border-top:4px solid var(--primary); margin-bottom:24px;">
        <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); margin:0;">${gs.activeWorld} Game Vault</h2>
        <p style="color:var(--text-secondary); font-size:0.82rem; margin:4px 0 0 0;">Select a challenge linked to your academic syllabus topics.</p>
      </div>

      <div style="display:flex; flex-direction:column;">
        ${gamesHTML}
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// PLAYABLE GAMES ROUTER
// -------------------------------------------------------------
function getActiveGamePlayHTML() {
  const gs = AppState.gamingState;

  if (gs.activeGame === "math-racer") {
    return getMathRacerPlayHTML();
  } else if (gs.activeGame === "science-escape") {
    return getScienceEscapePlayHTML();
  } else if (gs.activeGame === "snake-ladder-words") {
    return getSnakeLadderWordsPlayHTML();
  } else if (gs.activeGame === "alphabet-adventure") {
    return getAlphabetAdventurePlayHTML();
  } else if (gs.activeGame === "picture-match") {
    return getPictureMatchPlayHTML();
  } else if (gs.activeGame === "quiz-battle") {
    return getQuizBattlePlayHTML();
  } else if (gs.activeGame === "number-jump") {
    return getNumberJumpPlayHTML();
  } else if (gs.activeGame === "shape-explorer") {
    return getShapeExplorerPlayHTML();
  } else if (gs.activeGame === "color-hunt") {
    return getColorHuntPlayHTML();
  } else if (gs.activeGame === "animal-world") {
    return getAnimalWorldPlayHTML();
  } else if (gs.activeGame === "treasure-mult") {
    return getTreasureMultPlayHTML();
  } else if (gs.activeGame === "word-builder") {
    return getWordBuilderPlayHTML();
  } else if (gs.activeGame === "memory-cards") {
    return getMemoryCardsPlayHTML();
  } else if (gs.activeGame === "coding-logic-challenge") {
    return getCodingLogicChallengePlayHTML();
  } else if (gs.activeGame === "math-warrior") {
    return getMathWarriorPlayHTML();
  } else if (gs.activeGame === "grammar-master") {
    return getGrammarMasterPlayHTML();
  } else if (gs.activeGame === "history-timeline") {
    return getHistoryTimelinePlayHTML();
  } else if (gs.activeGame === "knowledge-arena") {
    return getKnowledgeArenaPlayHTML();
  } else if (gs.activeGame === "exam-survival") {
    return getExamSurvivalPlayHTML();
  }

  // Fallback exit page
  return `
    <div class="games-view animate-fade">
      <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; margin-bottom:20px;">⬅ Exit Game</button>
      <div class="card" style="padding:40px; text-align:center; max-width:500px; margin:0 auto;">
        <h3 style="font-size:1.2rem; font-weight:800;">Unknown Game</h3>
        <button class="btn btn-secondary" onclick="window.closeActiveGame()">Back</button>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: NUMBER JUMP (LKG - Class 2)
// -------------------------------------------------------------
function getNumberJumpPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["number-jump"] || 1;

  let optionsHTML = "";
  q.choices.forEach((choice, index) => {
    optionsHTML += `
      <div id="jump-platform-${index}" class="number-platform" onclick="window.chooseNumberJump(${choice}, ${index})" style="background:linear-gradient(135deg, #10B981, #059669); border:3px solid #FFFFFF; width:140px; height:140px; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer; position:relative; box-shadow:0 8px 16px rgba(16, 185, 129, 0.3); transition:all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
        <strong style="color:white; font-size:3.5rem; text-shadow:0 2px 4px rgba(0,0,0,0.2);">${choice}</strong>
      </div>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <style>
        .jump-arena {
          height: 250px;
          background: linear-gradient(to bottom, #1E293B, #0F172A);
          border-radius: var(--radius-lg);
          position: relative;
          overflow: hidden;
          border: 2px solid var(--primary);
          display: flex;
          align-items: flex-end;
          justify-content: space-around;
          padding-bottom: 30px;
        }
        .jump-character {
          position: absolute;
          font-size: 3.5rem;
          transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
          z-index: 10;
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));
        }
        .number-platform:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 12px 20px rgba(16, 185, 129, 0.5);
        }
      </style>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Quit Game
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--danger);">Lives: <strong id="jump-lives">❤️ ${gs.lives}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
          <span style="color:var(--primary);">Completed: <strong>${gs.currentQuestionIndex} / ${gs.questions.length}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:30px; max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; text-align:center; font-family:var(--font-heading); color:var(--text-primary);">🐸 Number Jump - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); text-align:center; margin-bottom:20px;">Guide the frog to the correct platform to advance!</p>

        <!-- Question Display -->
        <div style="background:linear-gradient(135deg, var(--primary), var(--secondary)); color:#FFFFFF; border-radius:var(--radius-md); padding:20px; font-size:1.4rem; font-weight:800; text-align:center; margin-bottom:24px; box-shadow:var(--shadow-md);">
          ${q.qText}
        </div>

        <!-- Jump Arena -->
        <div class="jump-arena">
          <!-- Character token -->
          <div id="jump-char" class="jump-character" style="left: calc(50% - 28px); bottom: 130px;">🐸</div>
          ${optionsHTML}
        </div>

        <div style="margin-top:16px; text-align:center; font-size:0.75rem; color:var(--text-secondary);">
          Steer your frog to the right platform!
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: SHAPE EXPLORER (LKG - Class 2)
// -------------------------------------------------------------
function getShapeExplorerPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["shape-explorer"] || 1;

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="picture-match-btn" onclick="window.chooseShapeExplorer('${choice}')">
        ${choice}
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Explorer
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Score: <strong>${gs.score}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
          <span style="color:var(--primary);">Question: <strong>${gs.currentQuestionIndex + 1} / ${gs.questions.length}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:30px; text-align:center; max-width:550px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; font-family:var(--font-heading);">📐 Shape Explorer - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:20px;">Tap the shape matching the prompt below!</p>
        
        <!-- Shape Clue box -->
        <div style="background:linear-gradient(135deg, var(--secondary), var(--accent)); color:#FFFFFF; border-radius:var(--radius-md); padding:20px; font-size:1.25rem; font-weight:800; margin-bottom:24px; box-shadow:var(--shadow-md);">
          ${q.qText}
        </div>

        <!-- Options grid -->
        <div class="picture-match-grid" style="grid-template-columns: repeat(2, 1fr); gap:20px;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: COLOR HUNT (LKG - Class 2)
// -------------------------------------------------------------
function getColorHuntPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["color-hunt"] || 1;

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="picture-match-btn" onclick="window.chooseColorHunt('${choice}')">
        ${choice}
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Quit Hunt
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Score: <strong>${gs.score}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
          <span style="color:var(--primary);">Question: <strong>${gs.currentQuestionIndex + 1} / ${gs.questions.length}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:30px; text-align:center; max-width:550px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; font-family:var(--font-heading);">🎨 Color Hunt - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:20px;">Find and tap the correct color requested!</p>
        
        <!-- Prompt -->
        <div style="background:linear-gradient(135deg, #10B981, #06B6D4); color:#FFFFFF; border-radius:var(--radius-md); padding:20px; font-size:1.25rem; font-weight:800; margin-bottom:24px; box-shadow:var(--shadow-md);">
          ${q.qText}
        </div>

        <!-- Options grid -->
        <div class="picture-match-grid" style="grid-template-columns: repeat(2, 1fr); gap:20px;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: ANIMAL WORLD (LKG - Class 2)
// -------------------------------------------------------------
function getAnimalWorldPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["animal-world"] || 1;

  let optionsHTML = "";
  q.choices.forEach(choice => {
    const parts = choice.split(" ");
    const emoji = parts[0] || "🐾";
    const label = parts.slice(1).join(" ") || choice;

    optionsHTML += `
      <button class="picture-match-btn" onclick="window.chooseAnimalWorld('${choice}')" style="background:#FFFFFF; border:2px solid var(--border-light); border-radius:var(--radius-lg); cursor:pointer; transition:all 0.3s; box-shadow:var(--shadow-sm); display:inline-flex; flex-direction:column; align-items:center; justify-content:center; width:160px; height:160px; padding:15px; text-align:center;">
        <span style="font-size: 5.5rem;">${emoji}</span>
        <span style="font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-top:5px;">${label}</span>
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Safari
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Score: <strong>${gs.score}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
          <span style="color:var(--primary);">Question: <strong>${gs.currentQuestionIndex + 1} / ${gs.questions.length}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:30px; text-align:center; max-width:550px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; font-family:var(--font-heading);">🦁 Animal Safari - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:20px;">Use animal science clues to identify the correct animal!</p>
        
        <!-- Clue box -->
        <div style="background:linear-gradient(135deg, #F59E0B, #D97706); color:#FFFFFF; border-radius:var(--radius-md); padding:20px; font-size:1.15rem; font-weight:800; margin-bottom:24px; box-shadow:var(--shadow-md); line-height:1.4;">
          ${q.qText}
        </div>

        <!-- Options grid -->
        <div class="picture-match-grid" style="grid-template-columns: repeat(2, 1fr); gap:20px; justify-items: center; justify-content: center; max-width: 400px; margin: 0 auto;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: TREASURE MULTIPLICATION (Class 3 - 5)
// -------------------------------------------------------------
function getTreasureMultPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["treasure-mult"] || 1;

  let chestsHTML = "";
  for (let i = 0; i < gs.questions.length; i++) {
    const isUnlocked = i < gs.currentQuestionIndex;
    const isCurrent = i === gs.currentQuestionIndex;
    let chestColor = "#94A3B8";
    let chestLabel = "Locked";
    let chestIcon = "🔒🧰";
    if (isUnlocked) {
      chestColor = "#F59E0B";
      chestLabel = "Unlocked";
      chestIcon = "🔓🪙";
    } else if (isCurrent) {
      chestColor = "var(--primary)";
      chestLabel = "Active";
      chestIcon = "🔐🧰";
    }

    chestsHTML += `
      <div style="background:#FFFFFF; padding:12px; border-radius:var(--radius-md); border:2px solid ${chestColor}; text-align:center; box-shadow:var(--shadow-sm); transition:all 0.3s;">
        <span style="font-size:2rem; display:block;">${chestIcon}</span>
        <strong style="font-size:0.8rem; display:block; color:var(--text-primary); margin-top:4px;">${gs.questions[i].chestName}</strong>
        <span style="font-size:0.6rem; color:${chestColor}; font-weight:700; text-transform:uppercase;">${chestLabel}</span>
      </div>
    `;
  }

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="btn btn-secondary" onclick="window.chooseTreasureMult('${choice}')" style="padding:14px 20px; font-weight:700; font-size:1.15rem; border-radius:var(--radius-md); background:#FFFFFF; border:1px solid var(--border-light); width:100%; transition:all 0.2s; box-shadow:var(--shadow-sm);">
        ${choice}
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Vault
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Chests Opened: <strong>${gs.currentQuestionIndex} / ${gs.questions.length}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:24px; max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; text-align:center; font-family:var(--font-heading);">🏴‍☠️ Treasure Multiplication - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); text-align:center; margin-bottom:20px;">Unlock each chest by solving the multiplication lock code!</p>

        <!-- Chests progress row -->
        <div style="display:grid; grid-template-columns:repeat(${gs.questions.length}, 1fr); gap:16px; margin-bottom:24px;">
          ${chestsHTML}
        </div>

        <!-- Question display -->
        <div style="background:linear-gradient(135deg, #4F46E5, #3B82F6); color:#FFFFFF; border-radius:var(--radius-md); padding:24px; text-align:center; margin-bottom:24px; box-shadow:var(--shadow-md);">
          <span style="font-size:0.75rem; color:#E0E7FF; text-transform:uppercase; font-weight:800; display:block; margin-bottom:6px;">Evaluate Chest Code:</span>
          <h2 style="font-size:2.2rem; font-weight:800; color:#FFFFFF; margin:0;">${q.qText}</h2>
        </div>

        <!-- Options grid -->
        <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:16px;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: WORD BUILDER (Class 3 - 5)
// -------------------------------------------------------------
function getWordBuilderPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["word-builder"] || 1;

  // Jumbled letters layout
  let jumbledHTML = "";
  gs.wordBuilderJumbled.forEach((letter, idx) => {
    if (letter === "") return;
    jumbledHTML += `
      <button class="balloon-btn" onclick="window.clickWordBuilderLetter(${idx})" style="width:60px; height:60px; font-size:1.5rem; font-weight:800; border-radius:var(--radius-md); box-shadow:var(--shadow-sm);">${letter}</button>
    `;
  });

  // Current built layout
  let currentBuiltHTML = "";
  for (let i = 0; i < q.correct.length; i++) {
    const letter = gs.wordBuilderCurrent[i] || "_";
    currentBuiltHTML += `
      <div style="width:45px; height:45px; border-bottom:3px solid var(--primary); display:flex; align-items:center; justify-content:center; font-size:1.8rem; font-weight:800; color:var(--text-primary); margin:0 4px;">
        ${letter}
      </div>
    `;
  }

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit builder
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Completed: <strong>${gs.currentQuestionIndex} / ${gs.questions.length}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:24px; max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; text-align:center; font-family:var(--font-heading);">🧱 Word Builder - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); text-align:center; margin-bottom:20px;">Unscramble the letters to form the vocabulary word!</p>

        <!-- Clue card -->
        <div style="background:rgba(79,70,229,0.04); border-left:4px solid var(--primary); padding:12px 16px; border-radius:var(--radius-sm); margin-bottom:20px; font-size:0.85rem; color:var(--text-secondary);">
          <strong>Clue hint:</strong> ${q.clue}
        </div>

        <!-- Built display -->
        <div style="display:flex; justify-content:center; margin-bottom:30px; min-height:50px;">
          ${currentBuiltHTML}
        </div>

        <!-- Jumbled letters pool -->
        <div style="display:flex; gap:10px; justify-content:center; margin-bottom:24px; flex-wrap:wrap;">
          ${jumbledHTML}
        </div>

        <!-- Action buttons -->
        <div style="display:flex; gap:12px; justify-content:center;">
          <button class="btn btn-secondary" onclick="window.clearWordBuilder()" style="width:auto; padding:8px 18px; border:1px solid var(--border-light); background:#FFFFFF; font-weight:700; font-size:0.8rem;">Clear Letters</button>
          <button class="btn btn-login" onclick="window.submitWordBuilder()" style="width:auto; padding:8px 18px; font-weight:700; font-size:0.8rem;">Submit Word</button>
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: CONCEPT MEMORY CARDS (Class 3 - 5)
// -------------------------------------------------------------
function getMemoryCardsPlayHTML() {
  const gs = AppState.gamingState;
  const currentLvl = gs.gameProgress["memory-cards"] || 1;

  let cardsHTML = "";
  gs.memoryCards.forEach((card, index) => {
    let showContent = "";
    let backgroundStyle = "linear-gradient(135deg, #4F46E5, #3B82F6)";
    let borderStyle = "none";
    
    if (card.isFlipped || card.isMatched) {
      showContent = card.content;
      backgroundStyle = card.isMatched ? "linear-gradient(135deg, #10B981, #059669)" : "#FFFFFF";
      borderStyle = card.isMatched ? "none" : "2px solid var(--primary)";
    } else {
      showContent = "❓";
    }

    cardsHTML += `
      <div class="memory-card" onclick="window.flipMemoryCard(${index})" style="background:${backgroundStyle}; border:${borderStyle}; height:90px; border-radius:var(--radius-md); display:flex; align-items:center; justify-content:center; cursor:pointer; font-size:1rem; font-weight:700; color:${card.isFlipped || card.isMatched ? (card.isMatched ? 'white' : 'var(--text-primary)') : 'white'}; box-shadow:var(--shadow-sm); transition:all 0.3s; transform-style:preserve-3d; transform:${card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'none'};">
        <div style="transform:${card.isFlipped || card.isMatched ? 'rotateY(-180deg)' : 'none'}; text-align:center; padding:4px;">
          ${showContent}
        </div>
      </div>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Quit Game
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--primary);">Moves: <strong id="memory-moves">${gs.moves}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
          <span style="color:var(--accent);">Timer: <strong id="memory-timer-val">${gs.timer}s</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:24px; max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; text-align:center; font-family:var(--font-heading);">🧠 Memory Concept Matcher - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); text-align:center; margin-bottom:20px;">Flip cards and match chemistry elements with their correct atomic symbols!</p>

        <!-- Cards grid -->
        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:12px; min-height:220px;">
          ${cardsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: CODING LOGIC CHALLENGE (Classes 6 - 10)
// -------------------------------------------------------------
function getCodingLogicChallengePlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["coding-logic-challenge"] || 1;

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="btn btn-secondary" onclick="window.chooseCodingLogic('${choice}')" style="padding:12px 16px; font-family:monospace; font-weight:700; font-size:0.85rem; border-radius:var(--radius-md); background:#FFFFFF; border:1px solid var(--border-light); width:100%; text-align:left; box-shadow:var(--shadow-sm);">
        💻 ${choice}
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Editor
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Completed: <strong>${gs.currentQuestionIndex} / ${gs.questions.length}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:24px; max-width:650px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; font-family:var(--font-heading);">💻 Coding Logic Challenge - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:20px;">Analyze the syntax and fill in the missing programming logic blocks!</p>

        <!-- IDE Question Codebox -->
        <div style="background:#0F172A; border-radius:var(--radius-md); padding:20px; font-family:monospace; font-size:1rem; color:#38BDF8; border:1.5px solid #1E293B; margin-bottom:24px; box-shadow:var(--shadow-md); overflow-x:auto;">
          <span style="font-size:0.65rem; color:#64748B; text-transform:uppercase; font-weight:700; display:block; margin-bottom:8px;">Active Script Window:</span>
          <pre style="margin:0; line-height:1.5; white-space:pre-wrap;">${q.qText}</pre>
        </div>

        <!-- Options grid -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: MATH WARRIOR EQUATIONS (Classes 6 - 10)
// -------------------------------------------------------------
function getMathWarriorPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["math-warrior"] || 1;

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="btn btn-login" onclick="window.chooseMathWarrior('${choice}')" style="padding:14px 20px; font-weight:800; font-size:1rem; border-radius:var(--radius-md); width:100%; box-shadow:var(--shadow-md); text-align:center;">
        🛡️ Block: ${choice}
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Retreat
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Completed: <strong>${gs.currentQuestionIndex} / ${gs.questions.length}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:24px; max-width:650px; margin:0 auto; background:linear-gradient(135deg, #1E1B4B, #0F0E30); color:#F8FAFC; border:2px solid var(--primary); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; text-align:center; color:#E0E7FF; font-family:var(--font-heading);">⚔️ Math Warrior - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:#94A3B8; text-align:center; margin-bottom:20px;">Foil the equation spells by using the shield with the correct algebraic solution!</p>

        <!-- Battle HUD -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:20px; margin-bottom:20px; text-align:center; align-items:center;">
          <div>
            <div style="font-size:3.5rem;">🛡️🧑‍🌾</div>
            <strong style="color:var(--primary); font-size:1.05rem;">Student Warrior</strong>
            <div class="rpg-health-bar" style="margin-top:6px;">
              <div class="rpg-health-fill" style="width:${gs.playerHp}%; background:#10B981;"></div>
            </div>
            <span style="font-size:0.7rem; color:#94A3B8; display:block; margin-top:2px;">HP: ${gs.playerHp} / 100</span>
          </div>
          <div>
            <div style="font-size:3.5rem;">😈👹</div>
            <strong style="color:var(--danger); font-size:1.05rem;">Equation Boss</strong>
            <div class="rpg-health-bar" style="margin-top:6px;">
              <div class="rpg-health-fill" style="width:${gs.bossHp}%; background:#EF4444;"></div>
            </div>
            <span style="font-size:0.7rem; color:#94A3B8; display:block; margin-top:2px;">Boss HP: ${gs.bossHp} / 100</span>
          </div>
        </div>

        <!-- Equation Spell casting -->
        <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); padding:20px; border-radius:var(--radius-md); text-align:center; margin-bottom:24px;">
          <span style="font-size:0.65rem; color:#818CF8; text-transform:uppercase; font-weight:800; display:block; margin-bottom:6px;">Cast Equation Attack:</span>
          <h2 style="font-size:2rem; font-weight:800; color:#FFFFFF; margin:0;">${q.qText}</h2>
        </div>

        <!-- Options row -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: GRAMMAR MASTER GATES (Classes 6 - 10)
// -------------------------------------------------------------
function getGrammarMasterPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["grammar-master"] || 1;

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="btn btn-secondary" onclick="window.chooseGrammarMaster('${choice}')" style="padding:14px 18px; font-weight:700; font-size:0.85rem; border-radius:var(--radius-md); background:#FFFFFF; border:1.5px solid var(--border-light); width:100%; text-align:left; box-shadow:var(--shadow-sm); transition:all 0.2s;">
        🚧 Gate Key: "${choice}"
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Gates
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Gates Bypassed: <strong>${gs.currentQuestionIndex} / ${gs.questions.length}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:24px; max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; text-align:center; font-family:var(--font-heading);">🏰 Grammar Master Gates - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); text-align:center; margin-bottom:20px;">Bypass checkpoint security gates by correcting complex tenses and grammatical syntax errors!</p>

        <!-- Gate visual -->
        <div style="background:rgba(239, 68, 68, 0.04); border:1.5px dashed var(--danger); border-radius:var(--radius-md); padding:20px; text-align:center; margin-bottom:24px;">
          <span style="font-size:2.5rem; display:block; margin-bottom:8px;">🚧</span>
          <span style="font-size:0.7rem; color:var(--danger); text-transform:uppercase; font-weight:800; display:block; margin-bottom:4px;">Security Gate ${gs.currentQuestionIndex + 1} locked:</span>
          <h4 style="font-size:1.05rem; font-weight:700; color:var(--text-primary); margin:0; line-height:1.4;">${q.qText}</h4>
        </div>

        <!-- Options stack -->
        <div style="display:flex; flex-direction:column; gap:12px;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: HISTORY TIMELINE QUEST (Classes 6 - 10)
// -------------------------------------------------------------
function getHistoryTimelinePlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["history-timeline"] || 1;

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="btn btn-secondary" onclick="window.chooseHistoryTimeline('${choice}')" style="padding:14px 18px; font-weight:700; font-size:0.9rem; border-radius:var(--radius-md); background:#FFFFFF; border:1.5px solid var(--border-light); width:100%; text-align:left; box-shadow:var(--shadow-sm); transition:all 0.2s;">
        📅 Year: ${choice}
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Timeline
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Completed: <strong>${gs.currentQuestionIndex} / ${gs.questions.length}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:24px; max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; text-align:center; font-family:var(--font-heading);">📅 History Timeline Quest - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); text-align:center; margin-bottom:20px;">Place the historic milestone events into the correct chronological year!</p>

        <!-- Milestone Card -->
        <div style="background:linear-gradient(135deg, #10B981, #059669); color:#FFFFFF; border-radius:var(--radius-md); padding:24px; text-align:center; margin-bottom:24px; box-shadow:var(--shadow-md);">
          <span style="font-size:0.75rem; color:#D1FAE5; text-transform:uppercase; font-weight:800; display:block; margin-bottom:6px;">Historic Event:</span>
          <h2 style="font-size:1.4rem; font-weight:800; color:#FFFFFF; margin:0; line-height:1.4;">${q.qText}</h2>
        </div>

        <!-- Options grid -->
        <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:16px;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: KNOWLEDGE ARENA QUIZ (General / Classes 6 - 10)
// -------------------------------------------------------------
function getKnowledgeArenaPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["knowledge-arena"] || 1;

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="btn btn-secondary" onclick="window.chooseKnowledgeArena('${choice}')" style="padding:14px 18px; font-weight:700; font-size:0.85rem; border-radius:var(--radius-md); background:#FFFFFF; border:1.5px solid var(--border-light); width:100%; text-align:left; box-shadow:var(--shadow-sm); transition:all 0.2s;">
        ⚔️ Answer: "${choice}"
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Arena
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Score: <strong>${gs.score} / ${gs.questions.length}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:24px; max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid var(--border-light); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; text-align:center; font-family:var(--font-heading);">🏟️ Knowledge Arena Quiz - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); text-align:center; margin-bottom:20px;">Defeat the academic challenges in the grand school arena!</p>

        <!-- Question display -->
        <div style="background:linear-gradient(135deg, #7C3AED, #9333EA); color:#FFFFFF; border-radius:var(--radius-md); padding:24px; text-align:center; margin-bottom:24px; box-shadow:var(--shadow-md);">
          <h2 style="font-size:1.2rem; font-weight:800; color:#FFFFFF; margin:0; line-height:1.4;">${q.qText}</h2>
        </div>

        <!-- Options grid -->
        <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:16px;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME: EXAM SURVIVAL MODE (General / Classes 6 - 10)
// -------------------------------------------------------------
function getExamSurvivalPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";
  const currentLvl = gs.gameProgress["exam-survival"] || 1;

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="btn btn-login" onclick="window.chooseExamSurvival('${choice}')" style="padding:14px 18px; font-weight:700; font-size:0.9rem; border-radius:var(--radius-md); width:100%; box-shadow:var(--shadow-sm); text-align:center;">
        ⚡ ${choice}
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Quit Survival
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Answered: <strong>${gs.score}</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
          <span style="color:var(--danger);">Survival Timer: <strong id="survival-timer-val">${gs.timer}s</strong></span>
        </div>
      </div>

      <div class="card animate-slide" style="padding:24px; max-width:600px; margin:0 auto; background:linear-gradient(to bottom, #1E293B, #0F172A); color:#FFFFFF; border:2px solid var(--danger); box-shadow:var(--shadow-lg);">
        <h3 style="margin:0 0 10px 0; font-size:1.3rem; font-weight:800; text-align:center; color:#FECACA; font-family:var(--font-heading);">⏳ Exam Survival Mode - Level ${currentLvl}</h3>
        <p style="font-size:0.85rem; color:#94A3B8; text-align:center; margin-bottom:20px;">Survive the countdown storm! Answer as many rapid fire questions as you can!</p>

        <!-- Question display -->
        <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); padding:20px; border-radius:var(--radius-md); text-align:center; margin-bottom:24px;">
          <h2 style="font-size:1.25rem; font-weight:700; color:#FFFFFF; margin:0; line-height:1.4;">${q.qText}</h2>
        </div>

        <!-- Options grid -->
        <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:16px;">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}
function getAlphabetAdventurePlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="balloon-btn" onclick="window.chooseAlphabetBalloon('${choice}')">${choice}</button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Quit Adventure
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Lives: <strong id="balloon-lives">❤️ ${gs.lives}</strong></span>
          <span style="color:var(--primary);">Completed: <strong>${gs.currentQuestionIndex} / 3</strong></span>
        </div>
      </div>

      <div class="card" style="padding:30px; text-align:center; max-width:550px; margin:0 auto; background:#F8FAFC; border:2px solid var(--primary);">
        <div style="font-size:2.8rem; margin-bottom:10px;">🎈 Alphabet Adventure</div>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:20px;">Pop the balloon containing the missing letter!</p>
        
        <!-- Word Gap Display -->
        <div style="background:#FFFFFF; border:2px dashed var(--primary); border-radius:var(--radius-md); padding:24px; margin-bottom:24px;">
          <h2 style="font-size:3rem; font-weight:800; color:var(--text-primary); letter-spacing:8px; margin:0;">${q.wordTemplate}</h2>
          <span style="font-size:0.8rem; color:var(--text-secondary); display:block; margin-top:8px; font-weight:700;">Clue: ${q.clue}</span>
        </div>

        <!-- Floating Balloons grid -->
        <div class="balloon-container">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME 2: PICTURE MATCH (LKG - Class 2)
// -------------------------------------------------------------
function getPictureMatchPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";

  let optionsHTML = "";
  q.choices.forEach(choice => {
    // Label mapping for emoji buttons
    const labels = { "🍎": "Apple", "🍌": "Banana", "🚗": "Car", "🐶": "Dog", "🐱": "Cat" };
    optionsHTML += `
      <button class="picture-match-btn" onclick="window.choosePictureEmoji('${choice}')">
        ${choice}
        <span>${labels[choice] || 'Match'}</span>
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Matcher
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--success);">Score: <strong id="picture-score">${gs.score}</strong></span>
          <span style="color:var(--primary);">Question: <strong>${gs.currentQuestionIndex + 1} / 3</strong></span>
        </div>
      </div>

      <div class="card" style="padding:30px; text-align:center; max-width:550px; margin:0 auto; background:#F8FAFC; border:2px solid var(--secondary);">
        <div style="font-size:2.8rem; margin-bottom:10px;">🧩 Picture Match</div>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:20px;">Which picture matches the text below?</p>
        
        <!-- Noun card -->
        <div style="background:var(--primary); color:#FFFFFF; border-radius:var(--radius-md); padding:20px; font-size:2rem; font-weight:800; margin-bottom:24px; text-transform:uppercase; box-shadow:var(--shadow-md);">
          ${q.qText}
        </div>

        <!-- Options grid -->
        <div class="picture-match-grid">
          ${optionsHTML}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME 3: MATH RACER (Class 3 - 5)
// -------------------------------------------------------------
function getMathRacerPlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Quit Race
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--secondary);">Speed: <strong id="racer-speed">80 Km/h</strong></span>
          <span style="color:var(--success);">Coins: <strong id="racer-coins">🪙 ${gs.score * 5}</strong></span>
          <span style="color:var(--primary);">Question: <strong>${gs.currentQuestionIndex + 1} / 5</strong></span>
        </div>
      </div>

      <div class="card" style="padding:24px; position:relative; overflow:hidden; background:#0B0F19; border:1px solid #1E293B;">
        
        <!-- Score Bar / Progress -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
          <h3 style="color:#FFFFFF; margin:0; font-size:1.15rem; font-weight:700;">🏎️ Math Speed Racer</h3>
          <div style="display:flex; gap:6px;">
            <div id="racer-heart-1" style="font-size:1.2rem; color:var(--danger);">❤️</div>
            <div id="racer-heart-2" style="font-size:1.2rem; color:var(--danger);">❤️</div>
            <div id="racer-heart-3" style="font-size:1.2rem; color:var(--danger);">❤️</div>
          </div>
        </div>

        <!-- Gameplay HUD Question box -->
        <div style="background:rgba(255,255,255,0.04); padding:20px; border-radius:var(--radius-md); text-align:center; border:1px solid rgba(255,255,255,0.1); margin-bottom:20px;">
          <span style="font-size:0.65rem; color:#94A3B8; text-transform:uppercase; font-weight:700; letter-spacing:1px;">Solve and steer into the correct lane!</span>
          <h2 style="font-size:2rem; font-weight:800; color:#FFFFFF; margin:8px 0 0 0;" id="racer-question-text">${q.qText}</h2>
        </div>

        <!-- Animated Highway Road Arena -->
        <div class="racer-road-arena" style="height:180px; background:#1E293B; border-radius:var(--radius-md); position:relative; overflow:hidden; border:2px solid rgba(255,255,255,0.1);">
          <!-- Lane Divider dashed line -->
          <div class="road-dashed-line" style="position:absolute; top:50%; left:0; right:0; height:4px; border-top:4px dashed rgba(255,255,255,0.3); transform:translateY(-2px); z-index:1;"></div>
          
          <!-- Choices signs -->
          <div class="racer-choice-lane lane-top" style="position:absolute; top:20%; right:40px; background:rgba(37,99,235,0.15); border:1.5px solid var(--primary); padding:6px 14px; border-radius:var(--radius-sm); z-index:2; transition:all 0.3s; cursor:pointer;" onclick="window.steerRacerCar('top')">
            <strong style="color:#FFFFFF; font-size:1.2rem;" id="racer-opt-top">${q.choices[0]}</strong>
            <span style="display:block; font-size:0.5rem; color:#94A3B8; text-transform:uppercase; font-weight:700;">Steer Top (Arrow Up)</span>
          </div>
          <div class="racer-choice-lane lane-bottom" style="position:absolute; bottom:20%; right:40px; background:rgba(79,70,229,0.15); border:1.5px solid var(--secondary); padding:6px 14px; border-radius:var(--radius-sm); z-index:2; transition:all 0.3s; cursor:pointer;" onclick="window.steerRacerCar('bottom')">
            <strong style="color:#FFFFFF; font-size:1.2rem;" id="racer-opt-bottom">${q.choices[1]}</strong>
            <span style="display:block; font-size:0.5rem; color:#94A3B8; text-transform:uppercase; font-weight:700;">Steer Bottom (Arrow Down)</span>
          </div>

          <!-- Player Car SVG -->
          <div id="racer-car-player" style="position:absolute; left:40px; top:22%; z-index:3; transition:all 0.3s cubic-bezier(0.16, 1, 0.3, 1);">
            <svg width="60" height="30" viewBox="0 0 60 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="60" height="30" rx="6" fill="var(--primary)"/>
              <rect x="40" y="4" width="12" height="6" fill="#FFFFFF" opacity="0.8"/>
              <rect x="40" y="20" width="12" height="6" fill="#FFFFFF" opacity="0.8"/>
              <rect x="8" y="2" width="10" height="3" fill="#000" rx="1"/>
              <rect x="8" y="25" width="10" height="3" fill="#000" rx="1"/>
              <rect x="44" y="2" width="10" height="3" fill="#000" rx="1"/>
              <rect x="44" y="25" width="10" height="3" fill="#000" rx="1"/>
              <path d="M18 10 H34 V20 H18 Z" fill="#0E1726"/>
            </svg>
            <div style="position:absolute; top:-12px; left:14px; color:#FFFFFF; font-size:0.55rem; font-weight:bold; background:rgba(0,0,0,0.6); padding:1px 4px; border-radius:2px;">ALEX</div>
          </div>
        </div>

        <div style="margin-top:16px; color:#94A3B8; font-size:0.75rem; text-align:center;">
          Use mouse clicks or **Arrow Up / Arrow Down keys** on your keyboard to change lanes!
        </div>

      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME 4: SCIENCE LAB ESCAPE (Class 6 - 10)
// -------------------------------------------------------------
function getScienceEscapePlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";

  // Render locks state
  let locksHTML = "";
  for (let i = 0; i < 3; i++) {
    const isUnlocked = i < gs.currentQuestionIndex;
    const isCurrent = i === gs.currentQuestionIndex;
    let lockColor = "#64748B";
    let lockLabel = "Locked";
    if (isUnlocked) {
      lockColor = "var(--success)";
      lockLabel = "🔓 Unlocked";
    } else if (isCurrent) {
      lockColor = "var(--primary)";
      lockLabel = "⚡ Active";
    }

    locksHTML += `
      <div style="background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); border:1.5px solid ${lockColor}; text-align:center;">
        <span style="font-size:1.5rem; display:block; filter:${isUnlocked ? 'none' : 'grayscale(1)'};">${i === 0 ? '🧬' : (i === 1 ? '⚡' : '🧪')}</span>
        <strong style="font-size:0.75rem; display:block; color:var(--text-primary); margin-top:4px;">${i === 0 ? 'Biology' : (i === 1 ? 'Physics' : 'Chemistry')} Lock</strong>
        <span style="font-size:0.6rem; color:${lockColor}; font-weight:700; text-transform:uppercase;">${lockLabel}</span>
      </div>
    `;
  }

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="btn btn-secondary escape-opt-btn" onclick="window.chooseEscapeAnswer('${choice}')" style="padding:14px 20px; font-size:0.85rem; font-weight:600; text-align:left; border-radius:var(--radius-sm); border:1px solid var(--border-light); width:100%; transition:all 0.2s; background:#FFFFFF;">
        ${choice}
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Lab
        </button>
        <span style="font-size:0.8rem; font-weight:700; color:var(--text-secondary);">Escape Room: Science Lab Escape</span>
      </div>

      <div class="card" style="padding:24px; margin-bottom:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-light); padding-bottom:12px; margin-bottom:20px;">
          <div>
            <h3 style="margin:0; font-size:1.15rem; font-weight:800;">Escape the Institute Laboratory</h3>
            <span style="font-size:0.75rem; color:var(--text-secondary);">Crack the three academic discipline locks to escape the room.</span>
          </div>
          <div style="font-size:0.8rem; background:rgba(79,70,229,0.06); padding:4px 10px; border-radius:var(--radius-sm); border:1px solid rgba(79,70,229,0.15); font-weight:700; color:var(--secondary);">
            Time Limit: <span id="escape-timer-val">${gs.timer}s</span>
          </div>
        </div>

        <!-- Door Lock Badges Grid -->
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:16px; margin-bottom:24px;">
          ${locksHTML}
        </div>

        <!-- Active Lock Question HUD -->
        <div style="background:var(--bg-main); border:1px solid var(--border-light); padding:20px; border-radius:var(--radius-md); margin-bottom:20px;">
          <span style="font-size:0.65rem; color:var(--text-secondary); text-transform:uppercase; font-weight:700; display:block; margin-bottom:6px; letter-spacing:0.5px;">Active Lock: ${q.discipline} Challenge</span>
          <h2 style="font-size:1.1rem; font-weight:700; color:var(--text-primary); margin:0; line-height:1.4;">${q.qText}</h2>
        </div>

        <!-- Options Grid -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:10px;">
          ${optionsHTML}
        </div>

      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME 5: WORD SNAKE & LADDER (Class 3 - 5)
// -------------------------------------------------------------
function getSnakeLadderWordsPlayHTML() {
  const gs = AppState.gamingState;
  const currentLvl = gs.gameProgress["snake-ladder-words"] || 1;

  // Render a visual 20-space board grid
  let cellsHTML = "";
  // 20 to 1 board cells layout
  for (let i = 20; i >= 1; i--) {
    let specialLabel = "";
    let cellBg = "#FFFFFF";
    let cellBorder = "1px solid var(--border-light)";
    
    // Ladders and Snakes definition
    if (i === 4) { specialLabel = "🪜 ➔ 10"; cellBg = "rgba(16, 185, 129, 0.05)"; }
    else if (i === 12) { specialLabel = "🪜 ➔ 18"; cellBg = "rgba(16, 185, 129, 0.05)"; }
    else if (i === 9) { specialLabel = "🐍 ➔ 3"; cellBg = "rgba(239, 68, 68, 0.05)"; }
    else if (i === 17) { specialLabel = "🐍 ➔ 11"; cellBg = "rgba(239, 68, 68, 0.05)"; }
    else if (i === 20) { specialLabel = "🏆 Goal"; cellBg = "rgba(245, 158, 11, 0.1)"; }
    
    let tokenHTML = "";
    if (gs.snakeLadderPos === i) {
      tokenHTML = `
        <div style="background:var(--primary); color:#FFFFFF; font-size:0.55rem; font-weight:800; padding:2px 6px; border-radius:10px; margin-top:4px; display:inline-block; animation: bounce 0.6s infinite alternate;">
          🧑‍💻 Alex
        </div>
      `;
      cellBg = "rgba(37, 99, 235, 0.08)";
      cellBorder = "2.5px solid var(--primary)";
    }

    cellsHTML += `
      <div style="background:${cellBg}; border:${cellBorder}; border-radius:var(--radius-sm); padding:10px; min-height:70px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:var(--shadow-xs);">
        <div style="display:flex; justify-content:space-between; font-size:0.75rem; font-weight:800; color:var(--text-secondary);">
          <span>#${i}</span>
          <span style="color:${specialLabel.includes('🪜') ? 'var(--success)' : (specialLabel.includes('🐍') ? 'var(--danger)' : 'var(--warning)')}; font-size:0.6rem;">${specialLabel}</span>
        </div>
        <div style="text-align:center;">
          ${tokenHTML}
        </div>
      </div>
    `;
  }

  // Right side panel content depending on state
  let rightContentHTML = "";
  if (gs.showChallenge && gs.activeWordChallenge) {
    const q = gs.activeWordChallenge;
    let optionsBtns = "";
    q.choices.forEach(choice => {
      optionsBtns += `
        <button class="btn btn-secondary" onclick="window.chooseSnakeWordAnswer('${choice}')" style="padding:12px; font-weight:800; font-size:0.85rem; border-radius:var(--radius-md); background:#FFFFFF; border:1.5px solid var(--border-light); width:100%; transition:all 0.2s; box-shadow:var(--shadow-sm);">
          📖 ${choice}
        </button>
      `;
    });

    rightContentHTML = `
      <div class="card" style="padding:20px; border:1.5px solid var(--secondary);">
        <span class="exam-priority-badge high" style="font-size:0.55rem; margin-bottom:8px; display:inline-block;">⚡ WORD CHALLENGE</span>
        <h4 style="margin:0 0 12px 0; font-size:1rem; font-weight:800;">Complete the vocabulary word!</h4>

        <div style="background:var(--bg-main); padding:16px; border-radius:var(--radius-md); text-align:center; border:1px solid var(--border-light); margin-bottom:16px;">
          <h2 style="font-size:2rem; font-weight:800; color:var(--text-primary); margin:0; letter-spacing:4px;">${q.wordTemplate}</h2>
          <span style="display:block; font-size:0.75rem; color:var(--text-secondary); margin-top:6px;">Clue: ${q.clue}</span>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          ${optionsBtns}
        </div>
      </div>
    `;
  } else {
    const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    const currentFace = gs.lastRoll > 0 ? diceFaces[gs.lastRoll - 1] : "🎲";
    
    rightContentHTML = `
      <div class="card" style="padding:20px; text-align:center;">
        <h4 style="margin:0 0 12px 0; font-size:0.95rem; font-weight:800; text-transform:uppercase;">Dice Roller</h4>
        
        <div id="snake-dice-val" style="font-size:5rem; margin:16px 0; line-height:1; color:var(--primary); transition:transform 0.5s; display:inline-block; ${gs.isDiceRolling ? 'animation: spin 0.6s infinite;' : ''}">
          ${currentFace}
        </div>

        <button class="btn btn-login" onclick="window.rollSnakeLadderDice()" style="width:100%; font-weight:800; padding:12px;" ${gs.isDiceRolling ? 'disabled' : ''}>
          ${gs.isDiceRolling ? 'Rolling Dice...' : 'Roll Dice 🎲'}
        </button>

        <div style="margin-top:16px; font-size:0.72rem; color:var(--text-secondary); text-align:left; line-height:1.4;">
          <strong>Rules:</strong> Roll the dice to move. Answer the spelling challenge to secure your position. Landing on a Ladder 🪜 climbs you up. Wrong answers slide you back (Snake Penalty 🐍)! Reach space 20 to WIN!
        </div>
      </div>
    `;
  }

  return `
    <div class="games-view animate-fade">
      <style>
        .snake-board-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 10px;
        }
        @keyframes bounce {
          0% { transform: translateY(0); }
          100% { transform: translateY(-4px); }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      </style>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Exit Board
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--primary);">Current Space: <strong>Step ${gs.snakeLadderPos} / 20</strong></span>
          <span style="color:var(--secondary);">Level: <strong>${currentLvl}</strong></span>
        </div>
      </div>

      <div class="home-layout" style="grid-template-columns: 1.6fr 1fr; gap:24px; margin-bottom:24px;">
        
        <!-- Board Layout -->
        <div class="card" style="padding:20px;">
          <h4 style="margin:0 0 14px 0; font-size:0.95rem; font-weight:800; text-transform:uppercase; font-family:var(--font-heading);">Word Snake & Ladder Board</h4>
          <div class="snake-board-grid">
            ${cellsHTML}
          </div>
        </div>

        <!-- Action / MCQ HUD -->
        <div style="display:flex; flex-direction:column; gap:20px;">
          ${rightContentHTML}
        </div>

      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// GAME 6: RPG QUIZ BATTLE (Class 3 - 5 / Class 6 - 10)
// -------------------------------------------------------------
function getQuizBattlePlayHTML() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return "";

  let optionsHTML = "";
  q.choices.forEach(choice => {
    optionsHTML += `
      <button class="btn btn-secondary" onclick="window.chooseQuizBattleOption('${choice}')" style="padding:12px 16px; font-weight:700; font-size:0.85rem; border-radius:var(--radius-sm); background:#FFFFFF; border:1px solid var(--border-light); width:100%; text-align:left;">
        ⚔️ ${choice}
      </button>
    `;
  });

  return `
    <div class="games-view animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:#FFFFFF;">
          🚪 Flee Battle
        </button>
        <div style="display:flex; gap:16px; font-size:0.8rem; font-weight:700;">
          <span style="color:var(--danger);">Battle Timer: <strong id="battle-timer-val">${gs.timer}s</strong></span>
          <span style="color:var(--text-secondary);">Olympiad Quest: RPG Quiz Battle</span>
        </div>
      </div>

      <div class="card" style="padding:24px; margin-bottom:24px; background:linear-gradient(to bottom, #0F172A, #1E293B); color:#F8FAFC; border:2px solid var(--accent);">
        
        <!-- Battle Arena -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:24px; margin-bottom:20px; align-items:center; text-align:center;">
          <!-- Player Character -->
          <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div style="font-size:4rem;">🧑‍💻</div>
            <strong style="color:var(--primary); font-size:1.1rem;">${AppState.user.name}</strong>
            <span style="font-size:0.75rem; color:#94A3B8;">Level ${gs.level} Mage</span>
            <div style="width:100%; max-width:180px;">
              <div class="rpg-health-bar">
                <div class="rpg-health-fill" style="width:${gs.playerHp}%; background:var(--success);"></div>
              </div>
              <span style="font-size:0.7rem; color:#94A3B8; display:block; margin-top:2px;">HP: ${gs.playerHp} / 100</span>
            </div>
          </div>

          <!-- Boss Character (Dr. Catherine Halsey) -->
          <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div style="font-size:4rem;">👩‍🏫</div>
            <strong style="color:var(--danger); font-size:1.1rem;">Dr. Catherine Halsey</strong>
            <span style="font-size:0.75rem; color:#94A3B8;">Olympiad Coordinator</span>
            <div style="width:100%; max-width:180px;">
              <div class="rpg-health-bar">
                <div class="rpg-health-fill" style="width:${gs.bossHp}%; background:var(--danger);"></div>
              </div>
              <span style="font-size:0.7rem; color:#94A3B8; display:block; margin-top:2px;">Boss HP: ${gs.bossHp} / 100</span>
            </div>
          </div>
        </div>

        <!-- Combat Log Tracker -->
        <div style="background:rgba(0,0,0,0.3); padding:10px 16px; border-radius:var(--radius-sm); border:1px solid rgba(255,255,255,0.05); font-family:monospace; font-size:0.75rem; color:var(--accent); margin-bottom:20px; text-align:center;">
          🔊 Log: <span id="combat-log-text">${gs.combatLog}</span>
        </div>

        <!-- Question and options -->
        <div style="background:rgba(255,255,255,0.05); padding:20px; border-radius:var(--radius-md); text-align:center; border:1px solid rgba(255,255,255,0.1); margin-bottom:20px;">
          <span style="font-size:0.65rem; color:#94A3B8; text-transform:uppercase; font-weight:700; display:block; margin-bottom:6px;">Cast your spell by answering correctly!</span>
          <h2 style="font-size:1.2rem; font-weight:700; color:#FFFFFF; margin:0;" id="battle-question-text">${q.qText}</h2>
        </div>

        <!-- Options grid -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;" id="battle-options-container">
          ${optionsHTML}
        </div>

      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// INTERACTIVE LOGIC AND HANDLERS
// -------------------------------------------------------------

// Switch dynamic sub-tab inside games view
window.switchGamesTab = function(tabId) {
  if (AppState.gamingState) {
    AppState.gamingState.activeTab = tabId;
  }
  switchView("games");
};

// Demo dynamic grade switching
window.demoChangeGradeClass = function(classVal) {
  AppState.user.class = classVal;
  updateStudentUI();
  
  // Update available worlds on active states
  const gs = AppState.gamingState;
  if (classVal === "Class 1") {
    gs.unlockedWorlds = ["Number Kingdom", "Word Valley"];
  } else if (classVal === "Class 4") {
    gs.unlockedWorlds = ["Number Kingdom", "Word Valley", "Math Galaxy", "Grammar Island", "Knowledge City"];
  } else {
    gs.unlockedWorlds = ["Number Kingdom", "Word Valley", "Math Galaxy", "Grammar Island", "Knowledge City", "Logic Forest", "Future Tech World"];
  }
  
  showToast("success", `Class simulation switched to ${classVal}!`);
  switchView("games");
};

// Start Active Game mapping datasets
// Helper to generate game questions dynamically based on gameId and current level
window.generateGameQuestions = function(gameId, level) {
  let questions = [];
  if (gameId === "math-racer") {
    if (level === 1) { // Addition
      questions = [
        { qText: "3 + 3 = ?", choices: ["6", "3"], correct: "6" },
        { qText: "5 + 4 = ?", choices: ["9", "8"], correct: "9" },
        { qText: "12 + 6 = ?", choices: ["18", "16"], correct: "18" },
        { qText: "8 + 7 = ?", choices: ["15", "16"], correct: "15" },
        { qText: "15 + 9 = ?", choices: ["24", "23"], correct: "24" }
      ];
    } else if (level === 2) { // Subtraction
      questions = [
        { qText: "10 - 4 = ?", choices: ["6", "7"], correct: "6" },
        { qText: "15 - 8 = ?", choices: ["7", "6"], correct: "7" },
        { qText: "20 - 7 = ?", choices: ["13", "14"], correct: "13" },
        { qText: "18 - 9 = ?", choices: ["9", "8"], correct: "9" },
        { qText: "32 - 12 = ?", choices: ["20", "22"], correct: "20" }
      ];
    } else if (level === 3) { // Multiplication
      questions = [
        { qText: "4 x 3 = ?", choices: ["12", "16"], correct: "12" },
        { qText: "6 x 5 = ?", choices: ["30", "35"], correct: "30" },
        { qText: "8 x 4 = ?", choices: ["32", "28"], correct: "32" },
        { qText: "7 x 3 = ?", choices: ["21", "24"], correct: "21" },
        { qText: "9 x 6 = ?", choices: ["54", "48"], correct: "54" }
      ];
    } else if (level === 4) { // Division
      questions = [
        { qText: "12 / 3 = ?", choices: ["4", "3"], correct: "4" },
        { qText: "20 / 4 = ?", choices: ["5", "6"], correct: "5" },
        { qText: "45 / 9 = ?", choices: ["5", "6"], correct: "5" },
        { qText: "32 / 8 = ?", choices: ["4", "5"], correct: "4" },
        { qText: "72 / 12 = ?", choices: ["6", "8"], correct: "6" }
      ];
    } else if (level === 5) { // Tables
      questions = [
        { qText: "7 x 6 = ?", choices: ["42", "48"], correct: "42" },
        { qText: "8 x 7 = ?", choices: ["56", "54"], correct: "56" },
        { qText: "9 x 8 = ?", choices: ["72", "76"], correct: "72" },
        { qText: "12 x 7 = ?", choices: ["84", "88"], correct: "84" },
        { qText: "13 x 4 = ?", choices: ["52", "48"], correct: "52" }
      ];
    } else if (level === 6) { // Fractions
      questions = [
        { qText: "1/2 + 1/2 = ?", choices: ["1", "1/4"], correct: "1" },
        { qText: "3/4 - 1/4 = ?", choices: ["1/2", "1/4"], correct: "1/2" },
        { qText: "1/3 of 9 = ?", choices: ["3", "6"], correct: "3" },
        { qText: "2/5 + 1/5 = ?", choices: ["3/5", "3/10"], correct: "3/5" },
        { qText: "1/4 of 100 = ?", choices: ["25", "20"], correct: "25" }
      ];
    } else if (level === 7) { // Equations - Easy
      questions = [
        { qText: "2x = 10. x = ?", choices: ["5", "4"], correct: "5" },
        { qText: "x + 5 = 12. x = ?", choices: ["7", "6"], correct: "7" },
        { qText: "x - 4 = 6. x = ?", choices: ["10", "8"], correct: "10" },
        { qText: "3x = 18. x = ?", choices: ["6", "5"], correct: "6" },
        { qText: "x / 2 = 8. x = ?", choices: ["16", "14"], correct: "16" }
      ];
    } else if (level === 8) { // Equations - Medium
      questions = [
        { qText: "3x - 2 = 10. x = ?", choices: ["4", "3"], correct: "4" },
        { qText: "4x + 5 = 25. x = ?", choices: ["5", "6"], correct: "5" },
        { qText: "x/2 - 3 = 5. x = ?", choices: ["16", "12"], correct: "16" },
        { qText: "5x + 4 = 24. x = ?", choices: ["4", "5"], correct: "4" },
        { qText: "2x - 7 = 11. x = ?", choices: ["9", "8"], correct: "9" }
      ];
    } else if (level === 9) { // Calculus Limits
      questions = [
        { qText: "Limit of 2x as x -> 3:", choices: ["6", "5"], correct: "6" },
        { qText: "Limit of (x+1) as x -> 5:", choices: ["6", "7"], correct: "6" },
        { qText: "Limit of x² as x -> 4:", choices: ["16", "8"], correct: "16" },
        { qText: "Limit of 5 as x -> 10:", choices: ["5", "10"], correct: "5" },
        { qText: "Limit of (x-2) as x -> 0:", choices: ["-2", "2"], correct: "-2" }
      ];
    } else { // Calculus Derivatives
      questions = [
        { qText: "d/dx of x² = ?", choices: ["2x", "x"], correct: "2x" },
        { qText: "d/dx of 3x = ?", choices: ["3", "3x"], correct: "3" },
        { qText: "d/dx of sin(x) = ?", choices: ["cos(x)", "-cos(x)"], correct: "cos(x)" },
        { qText: "d/dx of cos(x) = ?", choices: ["-sin(x)", "sin(x)"], correct: "-sin(x)" },
        { qText: "d/dx of e^x = ?", choices: ["e^x", "e^(x-1)"], correct: "e^x" }
      ];
    }
  } else if (gameId === "snake-ladder-words") {
    // 20 word challenges bank
    questions = [
      { wordTemplate: "BA_L", clue: "A round object to play with", choices: ["BALL", "BELL", "BULL", "BILL"], correct: "BALL" },
      { wordTemplate: "BO_K", clue: "Something you read", choices: ["BOOK", "BACK", "BANK", "BULK"], correct: "BOOK" },
      { wordTemplate: "CO_E", clue: "Writing programming statements", choices: ["CODE", "COKE", "COME", "CONE"], correct: "CODE" },
      { wordTemplate: "S_HOOL", clue: "Where students learn", choices: ["SCHOOL", "SCHEME", "SCHOLAR", "SCROLL"], correct: "SCHOOL" },
      { wordTemplate: "PLA_ET", clue: "Earth is one", choices: ["PLANET", "PLANT", "PLATE", "PLANK"], correct: "PLANET" },
      { wordTemplate: "TE_CHER", clue: "Guides study sessions", choices: ["TEACHER", "TEASER", "TRACKER", "TENDER"], correct: "TEACHER" },
      { wordTemplate: "SCI_NCE", clue: "Study of elements and gravity", choices: ["SCIENCE", "SILENCE", "SCIENCE", "SCENERY"], correct: "SCIENCE" },
      { wordTemplate: "CL_SS", clue: "Group of students in a grade", choices: ["CLASS", "GLASS", "BRASS", "GRASS"], correct: "CLASS" },
      { wordTemplate: "LE_RN", clue: "Acquire academic knowledge", choices: ["LEARN", "LEAN", "LEAD", "LEAK"], correct: "LEARN" },
      { wordTemplate: "ST_DY", clue: "Prepare for an exam", choices: ["STUDY", "STICK", "STOCK", "STORY"], correct: "STUDY" },
      { wordTemplate: "GA_E", clue: "Learn with games!", choices: ["GAME", "GATE", "GALE", "GAZE"], correct: "GAME" },
      { wordTemplate: "RE_D", clue: "Go through text in a book", choices: ["READ", "ROAD", "RAID", "REED"], correct: "READ" },
      { wordTemplate: "WR_TE", clue: "Put words on paper with a pen", choices: ["WRITE", "WHITE", "WASTE", "WRATH"], correct: "WRITE" },
      { wordTemplate: "EX_M", clue: "Final assessment test", choices: ["EXAM", "EXIT", "EXILE", "EXTRA"], correct: "EXAM" },
      { wordTemplate: "BO_RD", clue: "Writing slate in front of class", choices: ["BOARD", "BROAD", "BEARD", "BOARD"], correct: "BOARD" },
      { wordTemplate: "CH_IR", clue: "Seat with a backrest", choices: ["CHAIR", "CHOIR", "CHIEF", "CHAIN"], correct: "CHAIR" },
      { wordTemplate: "PE_CIL", clue: "Drawing tool filled with graphite", choices: ["PENCIL", "PENAL", "PETAL", "PERCH"], correct: "PENCIL" },
      { wordTemplate: "P_PER", clue: "Thin sheet material made of wood pulp", choices: ["PAPER", "PIPER", "PAYER", "PAPER"], correct: "PAPER" },
      { wordTemplate: "R_LER", clue: "Straight measuring edge tool", choices: ["RULER", "RIDER", "RIVER", "ROVER"], correct: "RULER" },
      { wordTemplate: "S_BJECT", clue: "Chemistry or Mathematics is one", choices: ["SUBJECT", "SUBMIT", "SUBSET", "SUBWAY"], correct: "SUBJECT" }
    ];
  } else if (gameId === "quiz-battle") {
    const bank = [
      { qText: "Find the derivative of sin(x):", choices: ["cos(x)", "-cos(x)", "sin(x)", "-sin(x)"], correct: "cos(x)" },
      { qText: "Which gas is used inside fire extinguishers?", choices: ["CO2", "O2", "N2", "H2"], correct: "CO2" },
      { qText: "Solve for x: x/2 + 3 = 7", choices: ["8", "6", "4", "10"], correct: "8" },
      { qText: "What is the powerhouse of the cell?", choices: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"], correct: "Mitochondria" },
      { qText: "What is the SI unit of electric resistance?", choices: ["Ohm", "Ampere", "Volt", "Watt"], correct: "Ohm" },
      { qText: "Which element has atomic number 1?", choices: ["Hydrogen", "Helium", "Lithium", "Oxygen"], correct: "Hydrogen" },
      { qText: "What is the capital city of Japan?", choices: ["Tokyo", "Kyoto", "Osaka", "Seoul"], correct: "Tokyo" },
      { qText: "Who wrote 'Romeo and Juliet'?", choices: ["William Shakespeare", "Charles Dickens", "Mark Twain", "Leo Tolstoy"], correct: "William Shakespeare" },
      { qText: "Which ocean is the largest on Earth?", choices: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], correct: "Pacific Ocean" },
      { qText: "What is the value of Pi to two decimal places?", choices: ["3.14", "3.16", "3.12", "3.18"], correct: "3.14" }
    ];
    questions = bank.sort(() => 0.5 - Math.random()).slice(0, level === 1 ? 3 : (level === 2 ? 5 : 7));
  } else if (gameId === "number-jump") {
    if (level === 1) {
      questions = [
        { qText: "Jump on the EVEN number:", choices: [3, 6, 9], correct: 6 },
        { qText: "Jump on the ODD number:", choices: [4, 7, 10], correct: 7 },
        { qText: "Jump on the number GREATER THAN 10:", choices: [8, 9, 12], correct: 12 }
      ];
    } else if (level === 2) {
      questions = [
        { qText: "Jump on a MULTIPLE OF 3:", choices: [5, 12, 14], correct: 12 },
        { qText: "Jump on a MULTIPLE OF 5:", choices: [11, 15, 19], correct: 15 },
        { qText: "Jump on the PRIME number:", choices: [8, 9, 11], correct: 11 },
        { qText: "Jump on the number LESS THAN -5:", choices: [-2, -8, 0], correct: -8 }
      ];
    } else {
      questions = [
        { qText: "Jump on a MULTIPLE OF 7:", choices: [13, 21, 25], correct: 21 },
        { qText: "Jump on a SQUARE number:", choices: [12, 16, 20], correct: 16 },
        { qText: "Jump on the solution to 2x = 18:", choices: [7, 8, 9], correct: 9 },
        { qText: "Jump on the solution to x + 7 = 5:", choices: [-2, 2, 12], correct: -2 },
        { qText: "Jump on the PRIME number:", choices: [15, 21, 23], correct: 23 }
      ];
    }
  } else if (gameId === "shape-explorer") {
    if (level === 1) {
      questions = [
        { qText: "Identify the TRIANGLE (3 sides):", choices: ["🔺", "🟦", "🟢", "⭐"], correct: "🔺" },
        { qText: "Identify the SQUARE (4 equal sides):", choices: ["🟦", "🔺", "🟢", "⭐"], correct: "🟦" },
        { qText: "Identify the CIRCLE (round shape):", choices: ["🟢", "🟦", "🔺", "⭐"], correct: "🟢" }
      ];
    } else if (level === 2) {
      questions = [
        { qText: "Identify the PENTAGON (5 sides):", choices: ["⬠", "🟦", "🔺", "🟢"], correct: "⬠" },
        { qText: "Identify the HEXAGON (6 sides):", choices: ["⬡", "⬠", "🟦", "🔺"], correct: "⬡" },
        { qText: "Identify the STAR shape:", choices: ["⭐", "🟢", "🟦", "🔺"], correct: "⭐" },
        { qText: "Identify the OVAL shape:", choices: ["🥚", "🟢", "🟦", "🔺"], correct: "🥚" }
      ];
    } else {
      questions = [
        { qText: "Identify the OCTAGON (8 sides):", choices: ["🛑", "⬡", "⬠", "🟦"], correct: "🛑" },
        { qText: "Identify the CYLINDER shape:", choices: ["🥫", "🥚", "🟢", "🟦"], correct: "🥫" },
        { qText: "Identify the CUBE shape:", choices: ["🎲", "🟦", "🔺", "🟢"], correct: "🎲" },
        { qText: "Identify the PYRAMID shape:", choices: ["📐", "🔺", "🟦", "🟢"], correct: "📐" },
        { qText: "Identify the HEART shape:", choices: ["❤️", "⭐", "🟢", "🟦"], correct: "❤️" }
      ];
    }
  } else if (gameId === "color-hunt") {
    if (level === 1) {
      questions = [
        { qText: "Find the RED circle:", choices: ["🔴", "🟢", "🔵", "🟡"], correct: "🔴" },
        { qText: "Find the GREEN square:", choices: ["🟩", "🟥", "🟦", "🟨"], correct: "🟩" },
        { qText: "Find the YELLOW star:", choices: ["💛", "💙", "💚", "❤️"], correct: "💛" }
      ];
    } else if (level === 2) {
      questions = [
        { qText: "Select the BLUE circle:", choices: ["🔵", "🔴", "🟢", "🟡"], correct: "🔵" },
        { qText: "Select the ORANGE diamond:", choices: ["🔸", "🔹", "🔺", "🔻"], correct: "🔸" },
        { qText: "Select the PURPLE heart:", choices: ["💜", "❤️", "💙", "💚"], correct: "💜" },
        { qText: "Select the BLACK square:", choices: ["⬛", "⬜", "🟥", "🟦"], correct: "⬛" }
      ];
    } else {
      questions = [
        { qText: "Select the WHITE circle:", choices: ["⚪", "⚫", "🔴", "🔵"], correct: "⚪" },
        { qText: "Select the BROWN heart:", choices: ["🤎", "🖤", "🤍", "❤️"], correct: "🤎" },
        { qText: "Select the GREY square:", choices: ["⬜", "⬛", "🟦", "🟫"], correct: "⬜" },
        { qText: "Select the LIGHT BLUE diamond:", choices: ["🔹", "🔸", "🔺", "🔻"], correct: "🔹" },
        { qText: "Select the GREEN circle:", choices: ["🟢", "🔴", "🔵", "🟡"], correct: "🟢" }
      ];
    }
  } else if (gameId === "animal-world") {
    if (level === 1) {
      questions = [
        { qText: "Which animal is the King of the Jungle?", choices: ["🦁 Lion", "🐯 Tiger", "🐻 Bear", "🐘 Elephant"], correct: "🦁 Lion" },
        { qText: "Which animal has a long neck to eat leaves?", choices: ["🦒 Giraffe", "🦓 Zebra", "🦛 Hippo", "🐒 Monkey"], correct: "🦒 Giraffe" },
        { qText: "Which pet animal barks?", choices: ["🐶 Dog", "🐱 Cat", "🐰 Rabbit", "🐹 Hamster"], correct: "🐶 Dog" }
      ];
    } else if (level === 2) {
      questions = [
        { qText: "Which animal is slow-moving and has a hard shell?", choices: ["🐢 Turtle", "🐌 Snail", "🦀 Crab", "🐸 Frog"], correct: "🐢 Turtle" },
        { qText: "Which animal jumps and has a pouch?", choices: ["🦘 Kangaroo", "🐨 Koala", "🐼 Panda", "🦊 Fox"], correct: "🦘 Kangaroo" },
        { qText: "Which large animal has a trunk?", choices: ["🐘 Elephant", "🦏 Rhino", "🦛 Hippo", "🐪 Camel"], correct: "🐘 Elephant" },
        { qText: "Which animal can swing from tree branches?", choices: ["🐒 Monkey", "🐿️ Squirrel", "🦥 Sloth", "🐨 Koala"], correct: "🐒 Monkey" }
      ];
    } else {
      questions = [
        { qText: "Which animal lives in cold regions and waddles?", choices: ["🐧 Penguin", "🐻 Polar Bear", "🦭 Seal", "🦉 Owl"], correct: "🐧 Penguin" },
        { qText: "Which animal has black and white stripes?", choices: ["🦓 Zebra", "🐆 Leopard", "🐅 Tiger", "🐂 Bull"], correct: "🦓 Zebra" },
        { qText: "Which insect makes sweet honey?", choices: ["🐝 Honeybee", "🦋 Butterfly", "🐞 Ladybug", "🐜 Ant"], correct: "🐝 Honeybee" },
        { qText: "Which creature lives in water and has 8 legs?", choices: ["🐙 Octopus", "🦀 Crab", "🐟 Fish", "🐬 Dolphin"], correct: "🐙 Octopus" },
        { qText: "Which farm animal gives us wool?", choices: ["🐑 Sheep", "🐄 Cow", "🐖 Pig", "🐓 Rooster"], correct: "🐑 Sheep" }
      ];
    }
  } else if (gameId === "treasure-mult") {
    if (level === 1) {
      questions = [
        { chestName: "Bronze Chest 🥉", qText: "Solve: 4 x 6 = ?", choices: ["24", "20", "28", "18"], correct: "24" },
        { chestName: "Silver Chest 🥈", qText: "Solve: 7 x 5 = ?", choices: ["35", "30", "40", "42"], correct: "35" }
      ];
    } else if (level === 2) {
      questions = [
        { chestName: "Bronze Chest 🥉", qText: "Solve: 6 x 8 = ?", choices: ["48", "42", "54", "36"], correct: "48" },
        { chestName: "Silver Chest 🥈", qText: "Solve: 9 x 7 = ?", choices: ["63", "56", "72", "54"], correct: "63" },
        { chestName: "Gold Chest 🥇", qText: "Solve: 12 x 8 = ?", choices: ["96", "88", "108", "90"], correct: "96" }
      ];
    } else {
      questions = [
        { chestName: "Bronze Chest 🥉", qText: "Solve: 8 x 8 = ?", choices: ["64", "56", "72", "60"], correct: "64" },
        { chestName: "Silver Chest 🥈", qText: "Solve: 13 x 6 = ?", choices: ["78", "68", "88", "72"], correct: "78" },
        { chestName: "Gold Chest 🥇", qText: "Solve: 15 x 9 = ?", choices: ["135", "125", "145", "120"], correct: "135" },
        { chestName: "Platinum Chest 💎", qText: "Solve: 25 x 4 = ?", choices: ["100", "90", "125", "150"], correct: "100" }
      ];
    }
  } else if (gameId === "word-builder") {
    if (level === 1) {
      questions = [
        { jumbled: "T-A-C", correct: "CAT", clue: "A small furry pet" },
        { jumbled: "D-R-O-W", correct: "WORD", clue: "A unit of language" },
        { jumbled: "K-O-O-B", correct: "BOOK", clue: "Something you read" }
      ];
    } else if (level === 2) {
      questions = [
        { jumbled: "C-O-D-E-R", correct: "CODER", clue: "Someone who writes software" },
        { jumbled: "C-L-A-S-S", correct: "CLASS", clue: "Room full of students" },
        { jumbled: "L-E-A-R-N", correct: "LEARN", clue: "Acquire new skills" },
        { jumbled: "S-T-U-D-Y", correct: "STUDY", clue: "Review for exams" }
      ];
    } else {
      questions = [
        { jumbled: "S-C-H-O-O-L", correct: "SCHOOL", clue: "Educational institution" },
        { jumbled: "S-Y-L-L-A-B-U-S", correct: "SYLLABUS", clue: "Chapters to be taught" },
        { jumbled: "T-E-A-C-H-E-R", correct: "TEACHER", clue: "Academic guide" },
        { jumbled: "S-C-I-E-N-C-E", correct: "SCIENCE", clue: "Study of nature and elements" },
        { jumbled: "H-I-S-T-O-R-Y", correct: "HISTORY", clue: "Record of past events" }
      ];
    }
  } else if (gameId === "coding-logic-challenge") {
    if (level === 1) {
      questions = [
        { qText: "Print message in JS: _______('Hello')", choices: ["console.log", "print", "echo", "System.out.print"], correct: "console.log" },
        { qText: "Declare constant variable:", choices: ["const", "let", "var", "constant"], correct: "const" },
        { qText: "Single line comment in JS starts with:", choices: ["//", "/*", "#", "--"], correct: "//" }
      ];
    } else if (level === 2) {
      questions = [
        { qText: "Loop through code 5 times: for (let i = 0; ______; i++)", choices: ["i < 5", "i <= 5", "i = 5", "i > 5"], correct: "i < 5" },
        { qText: "Strict equal comparison operator:", choices: ["===", "==", "=", "!="], correct: "===" },
        { qText: "Declare block-scoped variable:", choices: ["let", "const", "var", "local"], correct: "let" },
        { qText: "Array index of first item:", choices: ["0", "1", "-1", "first"], correct: "0" }
      ];
    } else {
      questions = [
        { qText: "Add item to end of array in JS: arr._______(item)", choices: ["push", "pop", "shift", "unshift"], correct: "push" },
        { qText: "Convert string '10' to integer: ___________('10')", choices: ["parseInt", "parseString", "Number.toInt", "toInteger"], correct: "parseInt" },
        { qText: "Which statement stops loop iteration?", choices: ["break", "continue", "return", "exit"], correct: "break" },
        { qText: "Method to select DOM element by ID:", choices: ["document.getElementById", "document.queryID", "document.find", "document.select"], correct: "document.getElementById" },
        { qText: "Output of typeof NaN in JS:", choices: ["'number'", "'NaN'", "'undefined'", "'object'"], correct: "'number'" }
      ];
    }
  } else if (gameId === "math-warrior") {
    if (level === 1) {
      questions = [
        { qText: "Solve: x + 4 = 10", choices: ["x = 6", "x = 5"], correct: "x = 6" },
        { qText: "Solve: x - 3 = 7", choices: ["x = 10", "x = 8"], correct: "x = 10" },
        { qText: "Solve: 2x = 12", choices: ["x = 6", "x = 7"], correct: "x = 6" }
      ];
    } else if (level === 2) {
      questions = [
        { qText: "Solve: 3x + 5 = 17", choices: ["x = 4", "x = 3"], correct: "x = 4" },
        { qText: "Solve: 5x - 7 = 18", choices: ["x = 5", "x = 6"], correct: "x = 5" },
        { qText: "Solve: x/3 + 4 = 8", choices: ["x = 12", "x = 15"], correct: "x = 12" },
        { qText: "Solve: 2x + 10 = 24", choices: ["x = 7", "x = 8"], correct: "x = 7" }
      ];
    } else {
      questions = [
        { qText: "Solve: 2x/3 - 4 = 8", choices: ["x = 18", "x = 15"], correct: "x = 18" },
        { qText: "Solve: 5x + 12 = 3x + 22", choices: ["x = 5", "x = 4"], correct: "x = 5" },
        { qText: "Solve: 4(x - 2) = 16", choices: ["x = 6", "x = 5"], correct: "x = 6" },
        { qText: "Solve: x² - 9 = 0 (positive)", choices: ["x = 3", "x = 9"], correct: "x = 3" },
        { qText: "Solve: 3(x + 2) = 2x + 10", choices: ["x = 4", "x = 2"], correct: "x = 4" }
      ];
    }
  } else if (gameId === "grammar-master") {
    if (level === 1) {
      questions = [
        { qText: "Subject-verb: Each of the students _______ a book.", choices: ["has", "have"], correct: "has" },
        { qText: "Subject-verb: Bread and butter _______ my favorite breakfast.", choices: ["is", "are"], correct: "is" },
        { qText: "Subject-verb: The teachers along with the principal _______ arriving.", choices: ["are", "is"], correct: "are" }
      ];
    } else if (level === 2) {
      questions = [
        { qText: "Passive Voice of: 'She wrote a letter.'", choices: ["A letter was written by her.", "A letter is written by her.", "A letter had written by her.", "A letter was wrote by her."], correct: "A letter was written by her." },
        { qText: "Passive Voice of: 'They are playing cricket.'", choices: ["Cricket is being played by them.", "Cricket was being played by them.", "Cricket is played by them.", "Cricket has been played by them."], correct: "Cricket is being played by them." },
        { qText: "Active Voice of: 'A cake was baked by Mother.'", choices: ["Mother baked a cake.", "Mother bakes a cake.", "Mother was baking a cake.", "Mother is baking a cake."], correct: "Mother baked a cake." },
        { qText: "Identify the grammatically correct sentence:", choices: ["Neither the teacher nor the students were present.", "Neither the teacher nor the students was present.", "Neither the teacher nor the students is present.", "Either the teacher or the students was present."], correct: "Neither the teacher nor the students were present." }
      ];
    } else {
      questions = [
        { qText: "Indirect Speech of: He said, 'I am tired.'", choices: ["He said that he was tired.", "He said that he is tired.", "He says that he is tired.", "He told that he was tired."], correct: "He said that he was tired." },
        { qText: "Indirect Speech of: She said to me, 'Where are you going?'", choices: ["She asked me where I was going.", "She asked me where was I going.", "She told me where I was going.", "She asked to me where I was going."], correct: "She asked me where I was going." },
        { qText: "Identify the correct conditional sentence:", choices: ["If it rains, we will stay at home.", "If it will rain, we will stay at home.", "If it rained, we will stay at home.", "If it rains, we stay at home."], correct: "If it rains, we will stay at home." },
        { qText: "Fill in the blank: I wish I _______ a bird.", choices: ["were", "was", "am", "would be"], correct: "were" },
        { qText: "Find the synonym of 'Industrious':", choices: ["Hardworking", "Lazy", "Intelligent", "Rich"], correct: "Hardworking" }
      ];
    }
  } else if (gameId === "history-timeline") {
    if (level === 1) {
      questions = [
        { qText: "Which event occurred in 1947?", choices: ["Indian Independence", "World War I begins", "Discovery of America", "French Revolution"], correct: "Indian Independence" },
        { qText: "Which event occurred in 1939?", choices: ["World War II begins", "French Revolution", "First Moon Landing", "US Constitution written"], correct: "World War II begins" },
        { qText: "Which event occurred in 1969?", choices: ["Apollo 11 Moon Landing", "World War II ends", "Indian Independence", "Industrial Revolution begins"], correct: "Apollo 11 Moon Landing" }
      ];
    } else if (level === 2) {
      questions = [
        { qText: "When was the US Declaration of Independence signed?", choices: ["1776", "1789", "1812", "1492"], correct: "1776" },
        { qText: "When did Christopher Columbus arrive in the Americas?", choices: ["1492", "1588", "1620", "1348"], correct: "1492" },
        { qText: "When did the French Revolution start?", choices: ["1789", "1799", "1776", "1804"], correct: "1789" },
        { qText: "When did World War I start?", choices: ["1914", "1918", "1939", "1905"], correct: "1914" }
      ];
    } else {
      questions = [
        { qText: "When did the Magna Carta receive the royal seal?", choices: ["1215", "1066", "1348", "1415"], correct: "1215" },
        { qText: "When did the fall of the Western Roman Empire happen?", choices: ["476 AD", "313 AD", "1000 AD", "1453 AD"], correct: "476 AD" },
        { qText: "When was the printing press invented by Gutenberg?", choices: ["Around 1440", "Around 1520", "Around 1380", "Around 1600"], correct: "Around 1440" },
        { qText: "When did the Russian Revolution take place?", choices: ["1917", "1905", "1929", "1939"], correct: "1917" },
        { qText: "When did the Berlin Wall fall?", choices: ["1989", "1991", "1985", "2001"], correct: "1989" }
      ];
    }
  } else if (gameId === "knowledge-arena") {
    const bank = [
      { qText: "Which is the largest organ in the human body?", choices: ["Skin", "Liver", "Brain", "Heart"], correct: "Skin" },
      { qText: "What is the speed of light?", choices: ["300,000 km/s", "150,000 km/s", "1,000,000 km/s", "50,000 km/s"], correct: "300,000 km/s" },
      { qText: "Who proposed the theory of relativity?", choices: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Stephen Hawking"], correct: "Albert Einstein" },
      { qText: "What is the chemical formula of common salt?", choices: ["NaCl", "H2O", "CO2", "HCl"], correct: "NaCl" },
      { qText: "What is the capital city of Australia?", choices: ["Canberra", "Sydney", "Melbourne", "Brisbane"], correct: "Canberra" },
      { qText: "How many bones are there in an adult human body?", choices: ["206", "300", "150", "250"], correct: "206" },
      { qText: "Which gas is most abundant in Earth's atmosphere?", choices: ["Nitrogen", "Oxygen", "Carbon Dioxide", "Argon"], correct: "Nitrogen" }
    ];
    questions = bank.sort(() => 0.5 - Math.random()).slice(0, level === 1 ? 4 : (level === 2 ? 6 : 7));
  } else if (gameId === "exam-survival") {
    questions = [
      { qText: "Which planet is known as the Red Planet?", choices: ["Mars", "Venus", "Jupiter", "Saturn"], correct: "Mars" },
      { qText: "What is the square root of 144?", choices: ["12", "14", "10", "16"], correct: "12" },
      { qText: "What is the capital city of France?", choices: ["Paris", "London", "Rome", "Berlin"], correct: "Paris" },
      { qText: "Which chemical element has symbol O?", choices: ["Oxygen", "Osmium", "Gold", "Helium"], correct: "Oxygen" },
      { qText: "Solve: 5 x 6 = ?", choices: ["30", "25", "35", "20"], correct: "30" },
      { qText: "Which country is home to the Kangaroo?", choices: ["Australia", "South Africa", "India", "Brazil"], correct: "Australia" },
      { qText: "What is the boiling point of water?", choices: ["100°C", "90°C", "120°C", "80°C"], correct: "100°C" },
      { qText: "Which is the smallest prime number?", choices: ["2", "1", "3", "5"], correct: "2" },
      { qText: "Who painted the Mona Lisa?", choices: ["Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh", "Michelangelo"], correct: "Leonardo da Vinci" },
      { qText: "What is the largest mammal on Earth?", choices: ["Blue Whale", "Elephant", "Giraffe", "Shark"], correct: "Blue Whale" }
    ];
  } else if (gameId === "alphabet-adventure") {
    questions = [
      { wordTemplate: "A P P _ E", clue: "A sweet red fruit", choices: ["L", "T", "G", "R"], correct: "L" },
      { wordTemplate: "B _ N A N A", clue: "A long yellow fruit", choices: ["A", "E", "I", "U"], correct: "A" },
      { wordTemplate: "C _ T", clue: "A small furry house pet", choices: ["A", "O", "E", "Y"], correct: "A" }
    ];
  } else if (gameId === "picture-match") {
    questions = [
      { qText: "APPLE", choices: ["🍎", "🍌", "🚗", "🐶"], correct: "🍎" },
      { qText: "CAR", choices: ["🚗", "🍎", "🍌", "🐶"], correct: "🚗" },
      { qText: "DOG", choices: ["🐶", "🐱", "🚗", "🍌"], correct: "🐶" }
    ];
  } else if (gameId === "science-escape") {
    questions = [
      { discipline: "Biology", qText: "Which cellular organelle is commonly referred to as the powerhouse of the cell?", choices: ["Mitochondria", "Nucleus", "Ribosome", "Lysosome"], correct: "Mitochondria" },
      { discipline: "Physics", qText: "What is the SI unit of magnetic flux evaluated in solenoid induction tests?", choices: ["Weber", "Tesla", "Henry", "Faraday"], correct: "Weber" },
      { discipline: "Chemistry", qText: "Which chemical group categorization represents nylon polymer chains?", choices: ["Polyamide", "Polyester", "Teflon", "Polystyrene"], correct: "Polyamide" }
    ];
  }
  return questions;
};

// Helper to generate memory cards grid
window.generateMemoryCardsGrid = function(level) {
  const allPairs = [
    { text: "H", match: "Hydrogen" },
    { text: "O", match: "Oxygen" },
    { text: "C", match: "Carbon" },
    { text: "N", match: "Nitrogen" },
    { text: "He", match: "Helium" },
    { text: "Fe", match: "Iron" }
  ];
  let numPairs = 3;
  if (level === 2) numPairs = 4;
  if (level >= 3) numPairs = 6;
  
  const selectedPairs = allPairs.slice(0, numPairs);
  let cards = [];
  selectedPairs.forEach((pair, idx) => {
    cards.push({ id: `${idx}-a`, content: pair.text, pairId: idx, isFlipped: false, isMatched: false });
    cards.push({ id: `${idx}-b`, content: pair.match, pairId: idx, isFlipped: false, isMatched: false });
  });
  return cards.sort(() => 0.5 - Math.random());
};

window.startActiveGame = function(gameId) {
  const gs = AppState.gamingState;
  gs.activeGame = gameId;
  gs.score = 0;
  gs.lives = 3;
  gs.currentQuestionIndex = 0;
  gs.bossHp = 100;
  gs.playerHp = 100;
  gs.combatLog = "Prepare for battle! Dr. Catherine Halsey stands in your way.";
  
  const level = gs.gameProgress[gameId] || 1;
  gs.questions = window.generateGameQuestions(gameId, level);
  
  // Game specific initializations
  if (gameId === "snake-ladder-words") {
    gs.snakeLadderPos = 1;
    gs.showChallenge = false;
    gs.isDiceRolling = false;
    gs.lastRoll = 0;
    gs.activeWordChallenge = null;
  } else if (gameId === "memory-cards") {
    gs.memoryCards = window.generateMemoryCardsGrid(level);
    gs.selectedCards = [];
    gs.moves = 0;
    gs.matches = 0;
    gs.timer = 0;
    
    // Memory card game local timer
    if (gs.timerInterval) clearInterval(gs.timerInterval);
    gs.timerInterval = setInterval(() => {
      gs.timer++;
      const timerEl = document.getElementById("memory-timer-val");
      if (timerEl) timerEl.innerText = `${gs.timer}s`;
    }, 1000);
  } else if (gameId === "quiz-battle") {
    gs.timer = 15;
    if (gs.timerInterval) clearInterval(gs.timerInterval);
    gs.timerInterval = setInterval(() => {
      gs.timer--;
      const timerEl = document.getElementById("battle-timer-val");
      if (timerEl) timerEl.innerText = `${gs.timer}s`;
      
      if (gs.timer <= 0) {
        showToast("danger", "Time's up! Taking damage.");
        gs.playerHp -= 20;
        if (gs.playerHp <= 0) {
          gs.playerHp = 0;
          endActiveGame(false, "Defeat! You ran out of time.");
        } else {
          gs.currentQuestionIndex = (gs.currentQuestionIndex + 1) % gs.questions.length;
          gs.timer = 15;
          switchView("games");
        }
      }
    }, 1000);
  } else if (gameId === "science-escape") {
    gs.timer = 15;
    if (gs.timerInterval) clearInterval(gs.timerInterval);
    gs.timerInterval = setInterval(() => {
      gs.timer--;
      const timerEl = document.getElementById("escape-timer-val");
      if (timerEl) timerEl.innerText = `${gs.timer}s`;
      
      if (gs.timer <= 0) {
        showToast("danger", "Lock timeout! Alarm triggered.");
        endActiveGame(false, "Time ran out! Security locked the laboratory down.");
      }
    }, 1000);
  } else if (gameId === "exam-survival") {
    gs.timer = level === 1 ? 30 : (level === 2 ? 45 : 60);
    if (gs.timerInterval) clearInterval(gs.timerInterval);
    gs.timerInterval = setInterval(() => {
      gs.timer--;
      const timerEl = document.getElementById("survival-timer-val");
      if (timerEl) timerEl.innerText = `${gs.timer}s`;
      
      if (gs.timer <= 0) {
        gs.timer = 0;
        clearInterval(gs.timerInterval);
        gs.timerInterval = null;
        endActiveGame(true, `Survival complete! You survived the exam storm and answered ${gs.score} questions correctly!`);
      }
    }, 1000);
  } else if (gameId === "word-builder") {
    const q = gs.questions[gs.currentQuestionIndex];
    if (q) {
      gs.wordBuilderCurrent = [];
      gs.wordBuilderJumbled = q.jumbled.split("-");
    }
  } else if (gameId === "history-timeline") {
    // History timeline requires setting up selection order
    const q = gs.questions[gs.currentQuestionIndex];
    if (q) {
      gs.historyTimelineSelections = [];
    }
  }

  switchView("games");
};

// Close current game vault
window.closeActiveGame = function() {
  const gs = AppState.gamingState;
  if (gs.timerInterval) {
    clearInterval(gs.timerInterval);
    gs.timerInterval = null;
  }
  gs.activeGame = null;
  switchView("games");
};

// Close world list
window.closeGameWorld = function() {
  AppState.gamingState.activeWorld = null;
  switchView("games");
};

// Switch active map world
window.switchGameWorld = function(worldName) {
  AppState.gamingState.activeWorld = worldName;
  AppState.gamingState.activeGame = null;
  switchView("games");
};

// Confirm purchase popups
window.confirmUnlockWorld = function(worldName, cost, minLvl) {
  const gs = AppState.gamingState;
  if (gs.level < minLvl) {
    showToast("danger", `Cannot unlock! Requires level ${minLvl}. You are Level ${gs.level}.`);
    return;
  }
  if (gs.coins < cost) {
    showToast("danger", `Insufficient learning coins! Costs 🪙${cost}. You have 🪙${gs.coins}.`);
    return;
  }

  const ans = confirm(`Unlock ${worldName} for 🪙${cost} Coins?`);
  if (ans) {
    gs.coins -= cost;
    gs.unlockedWorlds.push(worldName);
    AppState.user.points = gs.coins;
    updateStudentUI();
    window.triggerConfetti();
    showToast("success", `Congratulations! ${worldName} is now unlocked!`);
    switchView("games");
  }
};

// Shop buys and equips
window.buyAvatarIcon = function(avatarName, cost, icon) {
  const gs = AppState.gamingState;
  if (gs.coins < cost) {
    showToast("danger", `Insufficient learning coins to unlock this avatar!`);
    return;
  }
  gs.coins -= cost;
  gs.unlockedAvatars.push(icon);
  gs.activeAvatar = icon;
  AppState.user.points = gs.coins;
  updateStudentUI();
  window.triggerConfetti();
  showToast("success", `${avatarName} unlocked and equipped!`);
  switchView("games");
};

window.equipAvatarIcon = function(icon) {
  if (AppState.gamingState) {
    AppState.gamingState.activeAvatar = icon;
    showToast("success", `Avatar equipped successfully!`);
    switchView("games");
  }
};

// Claim daily challenge rewards
window.claimQuestReward = function(questId, xp, coins) {
  const gs = AppState.gamingState;
  if (gs.claimedQuests.includes(questId)) return;
  
  gs.claimedQuests.push(questId);
  gs.xp += xp;
  gs.coins += coins;
  AppState.user.points = gs.coins;
  
  showToast("success", `Quest Reward Claimed! +${xp} XP • 🪙 +${coins}`);
  
  // Level up evaluator
  if (gs.xp >= 2000) {
    gs.level++;
    gs.xp = gs.xp % 2000;
    setTimeout(() => {
      showToast("success", `🎉 LEVEL UP! You reached Player Level ${gs.level}!`);
      window.triggerConfetti();
    }, 1200);
  }
  
  updateStudentUI();
  switchView("games");
};

// -------------------------------------------------------------
// GAMEPLAY INPUT LISTENERS
// -------------------------------------------------------------

// Game: Number Jump platform steering
window.chooseNumberJump = function(choice, index) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  const charEl = document.getElementById("jump-char");
  const platformEl = document.getElementById(`jump-platform-${index}`);
  if (charEl && platformEl) {
    const rectPlatform = platformEl.getBoundingClientRect();
    const rectArena = platformEl.parentElement.getBoundingClientRect();
    const targetLeft = rectPlatform.left - rectArena.left + (rectPlatform.width / 2) - 28;
    charEl.style.left = `${targetLeft}px`;
    charEl.style.bottom = "40px";
  }

  setTimeout(() => {
    if (choice === q.correct) {
      gs.score++;
      showToast("success", "Correct jump! The frog landed safely.");
      gs.currentQuestionIndex++;
      
      if (gs.currentQuestionIndex >= gs.questions.length) {
        endActiveGame(true, `Victory! You completed the Number Jump challenge! Score: ${gs.score}/${gs.questions.length}.`);
      } else {
        switchView("games");
      }
    } else {
      gs.lives--;
      showToast("danger", "Wrong platform! The frog fell in the water!");
      if (gs.lives <= 0) {
        endActiveGame(false, "Out of lives! The frog got too tired to jump.");
      } else {
        switchView("games");
      }
    }
  }, 550);
};

// Game: Shape Explorer selector
window.chooseShapeExplorer = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.score++;
    showToast("success", "Excellent! Correct shape matched.");
  } else {
    showToast("danger", "Oops! That is not the correct shape.");
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    endActiveGame(true, `Great job! You found ${gs.score} / ${gs.questions.length} shapes.`);
  } else {
    switchView("games");
  }
};

// Game: Color Hunt selector
window.chooseColorHunt = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.score++;
    showToast("success", "Spot on! Correct color matched.");
  } else {
    showToast("danger", "Wrong choice! Keep hunting.");
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    endActiveGame(true, `Completed! You found ${gs.score} / ${gs.questions.length} colors.`);
  } else {
    switchView("games");
  }
};

// Game: Animal World safari selector
window.chooseAnimalWorld = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.score++;
    showToast("success", "Correct animal! You are a zoology genius.");
  } else {
    showToast("danger", "Incorrect animal. Try next.");
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    endActiveGame(true, `Safari finished! You identified ${gs.score} / ${gs.questions.length} animals correctly.`);
  } else {
    switchView("games");
  }
};

// Game: Treasure Multiplication chests keys solver
window.chooseTreasureMult = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.score++;
    showToast("success", "Correct! Chest unlocked and rewards claimed.");
    gs.currentQuestionIndex++;
    if (gs.currentQuestionIndex >= gs.questions.length) {
      endActiveGame(true, `Gold Rush! You unlocked all chests and cleared the multiplier vault!`);
    } else {
      switchView("games");
    }
  } else {
    showToast("danger", "Wrong answer! The chest has locked itself.");
    endActiveGame(false, `Failure! The lockbox was sealed shut.`);
  }
};

// Game: Word Builder letters puzzle clickers
window.clickWordBuilderLetter = function(idx) {
  const gs = AppState.gamingState;
  const letter = gs.wordBuilderJumbled[idx];
  if (letter === "") return;

  gs.wordBuilderCurrent.push(letter);
  gs.wordBuilderJumbled[idx] = ""; // remove letter from pool
  switchView("games");
};

window.clearWordBuilder = function() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  gs.wordBuilderCurrent = [];
  gs.wordBuilderJumbled = q.jumbled.split("-");
  switchView("games");
};

window.submitWordBuilder = function() {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  const built = gs.wordBuilderCurrent.join("");
  if (built === q.correct) {
    gs.score++;
    showToast("success", `Excellent! You built the word: ${q.correct}`);
    gs.currentQuestionIndex++;
    
    if (gs.currentQuestionIndex >= gs.questions.length) {
      endActiveGame(true, `Great job! You unscrambled all words successfully!`);
    } else {
      const nextQ = gs.questions[gs.currentQuestionIndex];
      gs.wordBuilderCurrent = [];
      gs.wordBuilderJumbled = nextQ.jumbled.split("-");
      switchView("games");
    }
  } else {
    showToast("danger", "Incorrect spelling! Try clearing and rebuilding.");
  }
};

// Game: Concept Memory Cards flip handlers
window.flipMemoryCard = function(index) {
  const gs = AppState.gamingState;
  const card = gs.memoryCards[index];
  if (card.isFlipped || card.isMatched) return;
  if (gs.selectedCards.length >= 2) return;

  card.isFlipped = true;
  gs.selectedCards.push({ card, index });
  switchView("games");

  if (gs.selectedCards.length === 2) {
    gs.moves++;
    const [c1, c2] = gs.selectedCards;
    if (c1.card.pairId === c2.card.pairId) {
      c1.card.isMatched = true;
      c2.card.isMatched = true;
      gs.matches++;
      gs.selectedCards = [];
      showToast("success", "Concept match found!");
      
      const totalPairs = gs.memoryCards.length / 2;
      if (gs.matches >= totalPairs) {
        setTimeout(() => {
          endActiveGame(true, `Victory! Completed memory grid in ${gs.moves} moves and ${gs.timer} seconds.`);
        }, 800);
      } else {
        switchView("games");
      }
    } else {
      setTimeout(() => {
        c1.card.isFlipped = false;
        c2.card.isFlipped = false;
        gs.selectedCards = [];
        switchView("games");
      }, 1000);
    }
  }
};

// Game: Coding Logic Challenge selector
window.chooseCodingLogic = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.score++;
    showToast("success", "Correct syntax logic! Code builds successfully.");
  } else {
    showToast("danger", "Compiler error! Invalid code structure.");
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    endActiveGame(true, `Completed! You debugged ${gs.score} / ${gs.questions.length} blocks correctly.`);
  } else {
    switchView("games");
  }
};

// Game: Math Warrior equation blocker shield clickers
window.chooseMathWarrior = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.bossHp -= 35;
    if (gs.bossHp < 0) gs.bossHp = 0;
    gs.score++;
    showToast("success", "Spell Blocked! Counter-attack deals 35 damage to boss!");
  } else {
    gs.playerHp -= 35;
    if (gs.playerHp < 0) gs.playerHp = 0;
    showToast("danger", "Shield Broke! You take 35 damage from equation blast.");
  }

  if (gs.playerHp <= 0) {
    endActiveGame(false, "Defeat! The algebraic bosses overpowered your defense shields.");
    return;
  }

  if (gs.bossHp <= 0) {
    endActiveGame(true, "VICTORY! You defeated the equation boss and saved the forest!");
    return;
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    gs.currentQuestionIndex = 0;
  }
  switchView("games");
};

// Game: Grammar Master Gates solver
window.chooseGrammarMaster = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.score++;
    showToast("success", "Correct grammar key! Gate unlocked.");
    gs.currentQuestionIndex++;
    if (gs.currentQuestionIndex >= gs.questions.length) {
      endActiveGame(true, "All gates bypassed! You are the Grammar Master!");
    } else {
      switchView("games");
    }
  } else {
    showToast("danger", "Incorrect sentence format! Gate lockdown triggered.");
    endActiveGame(false, "Lockdown activated! Checkpoint gates closed.");
  }
};

// Game: History Timeline Quest year selector
window.chooseHistoryTimeline = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.score++;
    showToast("success", "Correct historical year mapped!");
  } else {
    showToast("danger", `Wrong year! The correct answer was ${q.correct}.`);
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    endActiveGame(true, `Timeline finished! You mapped ${gs.score} / ${gs.questions.length} milestones successfully.`);
  } else {
    switchView("games");
  }
};

// Game: Knowledge Arena MCQ selector
window.chooseKnowledgeArena = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.score++;
    showToast("success", "Correct MCQ! Crowd cheers in the arena.");
  } else {
    showToast("danger", "Wrong answer! Focus next.");
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    endActiveGame(true, `Arena cleared! You answered ${gs.score} / ${gs.questions.length} questions correctly.`);
  } else {
    switchView("games");
  }
};

// Game: Exam Survival Mode rapid selection
window.chooseExamSurvival = function(choice) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (choice === q.correct) {
    gs.score++;
    showToast("success", "Survival correct! Combo streak increased!");
  } else {
    showToast("danger", "Survival wrong! Answer rapidly!");
  }

  gs.currentQuestionIndex = (gs.currentQuestionIndex + 1) % gs.questions.length;
  switchView("games");
};

// Game: Alphabet Adventure Letter balloon clicker
window.chooseAlphabetBalloon = function(letter) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (letter === q.correct) {
    gs.score++;
    showToast("success", "Correct! You popped the letter balloon!");
    
    gs.currentQuestionIndex++;
    if (gs.currentQuestionIndex >= gs.questions.length) {
      endActiveGame(true, `Splendid! You completed the alphabet adventure puzzle! Score: ${gs.score}/3.`);
    } else {
      switchView("games");
    }
  } else {
    gs.lives--;
    showToast("danger", "Wrong letter! Balloon popped but word is incomplete.");
    
    if (gs.lives <= 0) {
      endActiveGame(false, "Out of lives! Balloons floated away.");
    } else {
      switchView("games");
    }
  }
};

// Game: Picture Match Emojis selector
window.choosePictureEmoji = function(emoji) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (emoji === q.correct) {
    gs.score++;
    showToast("success", "Match found! Brilliant job.");
  } else {
    showToast("danger", "Incorrect picture! Try again.");
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    endActiveGame(true, `Finished! You matched ${gs.score} / 3 pictures successfully.`);
  } else {
    switchView("games");
  }
};

// Game: RPG Quiz Battle turn handler
window.chooseQuizBattleOption = function(option) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  const logEl = document.getElementById("combat-log-text");

  if (option === q.correct) {
    gs.bossHp -= 35;
    if (gs.bossHp < 0) gs.bossHp = 0;
    gs.score++;
    
    gs.combatLog = `Crit strike! You solved the MCQ and deal 35 damage. Dr. Halsey looks stunned!`;
    if (logEl) logEl.innerText = gs.combatLog;
    showToast("success", "Correct MCQ spell! Deals 35 damage!");
  } else {
    gs.playerHp -= 35;
    if (gs.playerHp < 0) gs.playerHp = 0;
    
    gs.combatLog = `Ouch! Wrong MCQ option. Dr. Halsey retaliates with a heavy essay project! You take 35 damage.`;
    if (logEl) logEl.innerText = gs.combatLog;
    showToast("danger", "Wrong answer! Boss strikes back for 35 damage.");
  }

  if (gs.playerHp <= 0) {
    setTimeout(() => {
      endActiveGame(false, "Defeat! Dr. Catherine Halsey overloaded you with homework files.");
    }, 1500);
    return;
  }

  if (gs.bossHp <= 0) {
    setTimeout(() => {
      endActiveGame(true, "VICTORY! You defeated the coordinator and claimed the Olympiad Trophy badge!");
    }, 1500);
    return;
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    // Loop questions to keep fight active
    gs.currentQuestionIndex = 0;
  }

  // Animate battle reload
  setTimeout(() => {
    switchView("games");
  }, 1200);
};

// Game: Math Racer Lane Steer controller
window.steerRacerCar = function(direction) {
  const gs = AppState.gamingState;
  const car = document.getElementById("racer-car-player");
  const q = gs.questions[gs.currentQuestionIndex];
  if (!car || !q) return;

  // Visual animation of steering
  if (direction === "top") {
    car.style.top = "22%";
  } else {
    car.style.top = "60%";
  }

  const chosenVal = direction === "top" ? q.choices[0] : q.choices[1];
  const speedEl = document.getElementById("racer-speed");
  const coinsEl = document.getElementById("racer-coins");

  if (chosenVal === q.correct) {
    gs.score++;
    if (speedEl) speedEl.innerText = `${80 + gs.score * 20} Km/h`;
    if (coinsEl) coinsEl.innerText = `🪙 ${gs.score * 5}`;
    showToast("success", "Correct lane! Speed increased!");
  } else {
    gs.lives--;
    const heart = document.getElementById(`racer-heart-${gs.lives + 1}`);
    if (heart) heart.style.opacity = "0.2";
    if (speedEl) speedEl.innerText = "40 Km/h";
    showToast("danger", "Wrong lane! Car crashed and slowed down.");
  }

  if (gs.lives <= 0) {
    endActiveGame(false, "Your car crashed too many times!");
    return;
  }

  gs.currentQuestionIndex++;
  if (gs.currentQuestionIndex >= gs.questions.length) {
    endActiveGame(true, `Race complete! You solved ${gs.score} / 5 questions correctly.`);
  } else {
    // Render next question details
    setTimeout(() => {
      const qTextEl = document.getElementById("racer-question-text");
      const optTop = document.getElementById("racer-opt-top");
      const optBottom = document.getElementById("racer-opt-bottom");
      const nextQ = gs.questions[gs.currentQuestionIndex];
      if (qTextEl && optTop && optBottom && nextQ) {
        qTextEl.innerText = nextQ.qText;
        optTop.innerText = nextQ.choices[0];
        optBottom.innerText = nextQ.choices[1];
        // Reset car visual position to top lane
        car.style.top = "22%";
      }
    }, 600);
  }
};

// Game: Science Escape Lock solver
window.chooseEscapeAnswer = function(chosen) {
  const gs = AppState.gamingState;
  const q = gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (chosen === q.correct) {
    gs.score++;
    showToast("success", `${q.discipline} Lock cracked! Unlocking next door...`);
    
    gs.currentQuestionIndex++;
    if (gs.currentQuestionIndex >= gs.questions.length) {
      endActiveGame(true, "All locks cracked! You escaped the Science Lab!");
    } else {
      // Reload view to draw updated padlock states
      switchView("games");
      gs.timer = 15; // Reset timer for next lock
    }
  } else {
    gs.lives--;
    showToast("danger", "Incorrect combination! System locked down.");
    endActiveGame(false, "Lockdown triggered! Security captured you.");
  }
};

// Game: Word Snake & Ladder spelling gap clicker and dice rolling
window.rollSnakeLadderDice = function() {
  const gs = AppState.gamingState;
  if (gs.isDiceRolling) return;

  gs.isDiceRolling = true;
  gs.showChallenge = false;
  gs.lastRoll = 0;
  
  // Directly update UI state to animate
  let rollCount = 0;
  const rollInterval = setInterval(() => {
    gs.lastRoll = Math.floor(Math.random() * 6) + 1;
    const diceValEl = document.getElementById("snake-dice-val");
    if (diceValEl) {
      const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
      diceValEl.innerText = diceFaces[gs.lastRoll - 1];
    }
    rollCount++;
    if (rollCount >= 8) {
      clearInterval(rollInterval);
      gs.isDiceRolling = false;
      
      // Select question
      gs.activeWordChallenge = gs.questions[gs.currentQuestionIndex];
      gs.showChallenge = true;
      
      switchView("games");
    }
  }, 100);
};

window.chooseSnakeWordAnswer = function(chosen) {
  const gs = AppState.gamingState;
  const q = gs.activeWordChallenge || gs.questions[gs.currentQuestionIndex];
  if (!q) return;

  if (chosen === q.correct) {
    const steps = gs.lastRoll || 1;
    let newPos = gs.snakeLadderPos + steps;
    let ladderMsg = "";
    
    if (newPos >= 20) {
      gs.snakeLadderPos = 20;
      showToast("success", `Correct answer! Reached space 20!`);
      setTimeout(() => {
        endActiveGame(true, "Congratulations! You reached Step 20 and finished the board!");
      }, 1000);
      return;
    }

    // Check ladders: 4 -> 10, 12 -> 18
    if (newPos === 4) {
      newPos = 10;
      ladderMsg = " 🪜 Climbed a ladder to step 10!";
    } else if (newPos === 12) {
      newPos = 18;
      ladderMsg = " 🪜 Climbed a ladder to step 18!";
    }
    
    gs.snakeLadderPos = newPos;
    showToast("success", `Correct answer! +${steps} steps.${ladderMsg}`);
  } else {
    // Wrong answer: Snake penalty!
    let newPos = Math.max(1, gs.snakeLadderPos - 3);
    let snakeMsg = " Slid back 3 spaces.";
    
    // Check snakes: 9 -> 3, 17 -> 11
    if (newPos === 9) {
      newPos = 3;
      snakeMsg += " 🐍 Slid down a snake to step 3!";
    } else if (newPos === 17) {
      newPos = 11;
      snakeMsg += " 🐍 Slid down a snake to step 11!";
    }
    
    gs.snakeLadderPos = newPos;
    showToast("danger", `Incorrect. Correct was ${q.correct}.${snakeMsg}`);
  }

  gs.currentQuestionIndex = (gs.currentQuestionIndex + 1) % gs.questions.length;
  gs.showChallenge = false;
  gs.activeWordChallenge = null;

  switchView("games");
};

// Universal Game ending evaluator
function endActiveGame(success, message) {
  const gs = AppState.gamingState;
  if (gs.timerInterval) {
    clearInterval(gs.timerInterval);
    gs.timerInterval = null;
  }

  // Calculate rewards
  let xpGained = 0;
  let coinsGained = 0;
  let summaryTitle = "Game Over";
  let summaryIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2.5" style="width:64px;height:64px;margin-bottom:16px;"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;

  if (success) {
    xpGained = gs.activeGame === "science-escape" ? 150 : 100;
    coinsGained = gs.activeGame === "science-escape" ? 25 : 15;
    
    // Add syllabus linked bonus multipliers
    if (AppState.user.class.includes("12") && gs.activeWorld === "Math Galaxy") {
      xpGained = Math.round(xpGained * 1.25);
    } else if (AppState.user.class.includes("10") && gs.activeWorld === "Word Valley") {
      xpGained = Math.round(xpGained * 1.20);
    }

    summaryTitle = "VICTORY! Challenge Complete!";
    summaryIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.5" style="width:64px;height:64px;margin-bottom:16px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    
    // Save progress level
    if (gs.gameProgress && gs.activeGame) {
      gs.gameProgress[gs.activeGame] = (gs.gameProgress[gs.activeGame] || 1) + 1;
    }

    // Add rewards to state
    gs.xp += xpGained;
    gs.coins += coinsGained;
    AppState.user.points = gs.coins; // Sync coins with points in main dashboard
    gs.completedGames++;
    
    // Check level up (threshold every 2000 XP)
    if (gs.xp >= 2000) {
      gs.level++;
      gs.xp = gs.xp % 2000;
      setTimeout(() => {
        showToast("success", `🎉 LEVEL UP! You reached Player Level ${gs.level}!`);
        window.triggerConfetti();
      }, 1500);
    }
  }

  // Render game completion summary template
  const panel = document.getElementById("main-content-panel");
  if (panel) {
    panel.innerHTML = `
      <div class="games-view animate-fade">
        <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; margin-bottom:20px; border:1px solid var(--border-light); background:#FFFFFF;">⬅ Exit Game</button>
        
        <div class="card animate-slide" style="text-align:center; padding:40px; max-width:560px; margin:0 auto; border-top:4px solid ${success ? 'var(--success)' : 'var(--danger)'}; background:#FFFFFF;">
          ${summaryIcon}
          <h2 style="font-size:1.6rem; font-weight:800; margin-bottom:8px; color:var(--text-primary);">${summaryTitle}</h2>
          <p style="color:var(--text-secondary); font-size:0.9rem; margin-bottom:20px; line-height:1.4;">${message}</p>
          
          <div style="background:var(--bg-main); border:1px solid var(--border-light); padding:16px; border-radius:var(--radius-sm); margin-bottom:24px; display:flex; justify-content:space-around; font-size:0.85rem;">
            <div>
              <span style="display:block; color:var(--text-secondary); font-size:0.65rem; text-transform:uppercase;">XP Awarded</span>
              <strong style="color:var(--primary); font-size:1.15rem;">+${xpGained} XP</strong>
            </div>
            <div>
              <span style="display:block; color:var(--text-secondary); font-size:0.65rem; text-transform:uppercase;">Coins Earned</span>
              <strong style="color:var(--accent); font-size:1.15rem;">🪙 +${coinsGained}</strong>
            </div>
            <div>
              <span style="display:block; color:var(--text-secondary); font-size:0.65rem; text-transform:uppercase;">Current Level</span>
              <strong style="color:var(--secondary); font-size:1.15rem;">Lvl ${gs.level}</strong>
            </div>
          </div>

          <div style="display:flex; gap:12px; justify-content:center;">
            ${success ? `<button class="btn btn-login" onclick="window.startActiveGame('${gs.activeGame}')" style="width:auto; padding:10px 20px; background:linear-gradient(135deg, var(--success), #059669); border:none;">Next Level ➔</button>` : `<button class="btn btn-login" onclick="window.startActiveGame('${gs.activeGame}')" style="width:auto; padding:10px 20px;">Try Again</button>`}
            <button class="btn btn-secondary" onclick="window.closeActiveGame()" style="width:auto; padding:10px 20px; border:1px solid var(--border-light); background:#FFFFFF;">Back to Vault</button>
          </div>
        </div>
      </div>
    `;

    if (success) {
      window.triggerConfetti();
      updateStudentUI();
    }
  }
};

// Help simulate games for mock interfaces
window.simulateGameVictory = function(success) {
  const gs = AppState.gamingState;
  if (success) {
    endActiveGame(true, `Victory simulated! Successfully resolved curriculum challenges.`);
  } else {
    endActiveGame(false, `Failure simulated! Critical errors encountered.`);
  }
};

// Pure Canvas Interactive Confetti Celebration
window.triggerConfetti = function() {
  const canvas = document.createElement("canvas");
  canvas.id = "confetti-canvas";
  canvas.style.position = "fixed";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "9999";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#2563EB", "#4F46E5", "#06B6D4", "#22C55E", "#F59E0B", "#EF4444"];
  const pieces = [];
  for (let i = 0; i < 120; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * canvas.height,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    });
  }

  let animationFrameId;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;

    pieces.forEach(p => {
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
      p.x += Math.sin(p.tiltAngle);
      p.tilt = Math.sin(p.tiltAngle - p.r / 2) * 5;

      if (p.y < canvas.height) active = true;

      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();
    });

    if (active) {
      animationFrameId = requestAnimationFrame(draw);
    } else {
      canvas.remove();
    }
  }

  draw();
  setTimeout(() => {
    cancelAnimationFrame(animationFrameId);
    if (canvas.parentNode) canvas.remove();
  }, 4000);
};

// Key event listener handles for Math Speed Racer
let racerKeydownAttached = false;

function bindGamesEvents() {
  const gs = AppState.gamingState;
  
  if (gs && gs.activeGame === "math-racer" && !racerKeydownAttached) {
    document.addEventListener("keydown", function(e) {
      if (AppState.activeView === "games" && AppState.gamingState.activeGame === "math-racer") {
        if (e.key === "ArrowUp") {
          e.preventDefault();
          window.steerRacerCar("top");
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          window.steerRacerCar("bottom");
        }
      }
    });
    racerKeydownAttached = true;
  }
}

// F. STUDY NOTES VIEW (PREMIUM LIBRARY)
function getNotesHTML() {
  return `
    <div class="library-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>📚 Study Notes &amp; Digital Library</h1>
          <p>Everything you need to learn, revise and succeed — chapter by chapter.</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;">
          <input type="text" id="lib-search" placeholder="🔍  Search subjects, notes, PDFs..."
            style="padding:11px 16px;border:1.5px solid var(--border-light);border-radius:var(--radius-md);font-size:0.88rem;width:250px;background:var(--bg-card);color:var(--text-primary);">
          <button class="btn btn-login" style="padding:11px 18px;font-size:0.85rem;" onclick="showToast('info','Showing bookmarked materials.')">⭐ Bookmarks</button>
        </div>
      </div>

      <div class="lib-overview-grid">
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(37,99,235,0.1);">📖</div><div class="lib-stat-info"><div class="lib-stat-num" id="lib-n1">0</div><div class="lib-stat-lbl">Total Subjects</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(34,197,94,0.1);">📝</div><div class="lib-stat-info"><div class="lib-stat-num" id="lib-n2">0</div><div class="lib-stat-lbl">Class Notes</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(239,68,68,0.1);">📄</div><div class="lib-stat-info"><div class="lib-stat-num" id="lib-n3">0</div><div class="lib-stat-lbl">PDF Materials</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(245,158,11,0.1);">🎬</div><div class="lib-stat-info"><div class="lib-stat-num" id="lib-n4">0</div><div class="lib-stat-lbl">Video Lessons</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(79,70,229,0.1);">⬇️</div><div class="lib-stat-info"><div class="lib-stat-num" id="lib-n5">0</div><div class="lib-stat-lbl">Downloaded</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(6,182,212,0.1);">🕐</div><div class="lib-stat-info"><div class="lib-stat-num" id="lib-n6">0</div><div class="lib-stat-lbl">Recently Viewed</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(249,115,22,0.1);">⭐</div><div class="lib-stat-info"><div class="lib-stat-num" id="lib-n7">0</div><div class="lib-stat-lbl">Bookmarks</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(168,85,247,0.1);">⏱️</div><div class="lib-stat-info"><div class="lib-stat-num" id="lib-n8">0</div><div class="lib-stat-lbl">Study Hours</div></div></div>
      </div>

      <div class="lib-recent-section">
        <h3 class="section-title">🕐 Recently Viewed</h3>
        <div class="lib-recent-item" onclick="showToast('info','Opening: Integration Calculus Notes')">
          <div style="width:42px;height:42px;background:rgba(37,99,235,0.1);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0;">📝</div>
          <div style="flex:1;"><div style="font-size:0.92rem;font-weight:700;">Integration Calculus — Class Notes</div><div style="font-size:0.75rem;color:var(--text-secondary);margin-top:2px;">Mathematics • Chapter 7 • Viewed 2 hours ago</div></div>
          <span class="lib-res-badge note">NOTE</span>
        </div>
        <div class="lib-recent-item" onclick="showToast('info','Opening Electromagnetism PDF')">
          <div style="width:42px;height:42px;background:rgba(239,68,68,0.1);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0;">📄</div>
          <div style="flex:1;"><div style="font-size:0.92rem;font-weight:700;">Electromagnetism Reference Manual</div><div style="font-size:0.75rem;color:var(--text-secondary);margin-top:2px;">Physics • Chapter 5 • Viewed yesterday</div></div>
          <span class="lib-res-badge pdf">PDF</span>
        </div>
        <div class="lib-recent-item" onclick="showToast('info','Opening: Organic Chemistry Video')">
          <div style="width:42px;height:42px;background:rgba(37,99,235,0.1);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0;">🎬</div>
          <div style="flex:1;"><div style="font-size:0.92rem;font-weight:700;">Organic Chemistry — Recorded Class</div><div style="font-size:0.75rem;color:var(--text-secondary);margin-top:2px;">Chemistry • Chapter 3 • Viewed 3 days ago</div></div>
          <span class="lib-res-badge video">VIDEO</span>
        </div>
      </div>

      <h3 class="section-title" style="margin-top:28px;">📂 Subject Library</h3>
      <div class="lib-subjects-grid" id="lib-subjects-grid"></div>
    </div>
  `;
}

function bindNotesEvents() {
  const counters = [
    { id: 'lib-n1', val: 6 }, { id: 'lib-n2', val: 48 }, { id: 'lib-n3', val: 34 }, { id: 'lib-n4', val: 22 },
    { id: 'lib-n5', val: 15 }, { id: 'lib-n6', val: 8 }, { id: 'lib-n7', val: 12 }, { id: 'lib-n8', val: 47 },
  ];
  counters.forEach(c => {
    const el = document.getElementById(c.id);
    if (!el) return;
    let cur = 0; const step = Math.ceil(c.val / 20);
    const t = setInterval(() => { cur = Math.min(cur + step, c.val); el.textContent = cur; if (cur >= c.val) clearInterval(t); }, 50);
  });
  const subjectsData = [
    { key: 'mathematics', name: 'Mathematics', icon: '📐', color: '#2563EB', teacher: 'Prof. Alan Turing', notes: 12, progress: 85, tags: ['Calculus','Algebra','Geometry'] },
    { key: 'physics', name: 'Physics', icon: '⚛️', color: '#4F46E5', teacher: 'Dr. Catherine Halsey', notes: 10, progress: 72, tags: ['Electrostatics','Magnetism','Optics'] },
    { key: 'chemistry', name: 'Chemistry', icon: '🧪', color: '#06B6D4', teacher: 'Ms. Marie Curie', notes: 8, progress: 90, tags: ['Organic','Electrochemistry','Polymers'] },
    { key: 'cs', name: 'Computer Science', icon: '💻', color: '#22C55E', teacher: 'Mr. Alan Lovelace', notes: 9, progress: 78, tags: ['Algorithms','Python','Networks'] },
    { key: 'english', name: 'English', icon: '✍️', color: '#F59E0B', teacher: 'Mrs. Jane Austen', notes: 7, progress: 65, tags: ['Prose','Poetry','Writing'] },
    { key: 'social', name: 'Social Studies', icon: '🌍', color: '#EF4444', teacher: 'Mr. N. Mandela', notes: 11, progress: 60, tags: ['History','Geography','Civics'] },
  ];
  const grid = document.getElementById('lib-subjects-grid');
  if (grid) {
    grid.innerHTML = subjectsData.map(s => `
      <div class="lib-subject-card" style="--subject-color:${s.color};" onclick="openLibSubject('${s.key}')">
        <span class="lib-subj-icon">${s.icon}</span>
        <div class="lib-subj-name">${s.name}</div>
        <div class="lib-subj-teacher">👨‍🏫 ${s.teacher}</div>
        <div class="lib-subj-meta">
          <span class="lib-meta-chip">📝 ${s.notes} Notes</span>
          <span class="lib-meta-chip">📄 PDF</span>
          <span class="lib-meta-chip">🎬 Video</span>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap;">${s.tags.map(t => `<span style="font-size:0.68rem;padding:2px 8px;background:rgba(0,0,0,0.04);border-radius:99px;color:var(--text-secondary);">${t}</span>`).join('')}</div>
        <div class="lib-subj-progress-bar"><div class="lib-subj-progress-fill" style="width:${s.progress}%;"></div></div>
        <div style="display:flex;justify-content:space-between;font-size:0.73rem;color:var(--text-secondary);margin-bottom:14px;"><span>Coverage</span><span style="font-weight:700;color:${s.color};">${s.progress}%</span></div>
        <button class="lib-open-btn" style="--subject-color:${s.color};">📂 Open Library →</button>
      </div>
    `).join('');
  }
  const si = document.getElementById('lib-search');
  if (si) si.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.lib-subject-card').forEach(c => { c.style.display = c.textContent.toLowerCase().includes(q) ? '' : 'none'; });
  });
}

window.openLibSubject = function(key) {
  const subj = { mathematics: { name:'Mathematics',icon:'📐',color:'#2563EB',teacher:'Prof. Alan Turing' }, physics: { name:'Physics',icon:'⚛️',color:'#4F46E5',teacher:'Dr. Catherine Halsey' }, chemistry: { name:'Chemistry',icon:'🧪',color:'#06B6D4',teacher:'Ms. Marie Curie' }, cs: { name:'Computer Science',icon:'💻',color:'#22C55E',teacher:'Mr. Alan Lovelace' }, english: { name:'English',icon:'✍️',color:'#F59E0B',teacher:'Mrs. Jane Austen' }, social: { name:'Social Studies',icon:'🌍',color:'#EF4444',teacher:'Mr. N. Mandela' } };
  const s = subj[key] || subj.mathematics;
  const chapters = [
    { num:1, name:'Chapter 1 — Introduction', resources: [
      { icon:'📝', name:'Class Notes — Full', meta:'Uploaded Jun 1 • By Teacher', badge:'note' },
      { icon:'📄', name:'Reference PDF', meta:'2.4 MB • Jun 2', badge:'pdf' },
      { icon:'🎬', name:'Video Lecture', meta:'42 min • Recorded', badge:'video' },
      { icon:'📋', name:'Practice Worksheet', meta:'15 Questions', badge:'ws' },
    ]},
    { num:2, name:'Chapter 2 — Core Concepts', resources: [
      { icon:'📝', name:'Summary Notes', meta:'Uploaded May 28', badge:'note' },
      { icon:'📄', name:'Formula Sheet', meta:'1.1 MB • May 30', badge:'pdf' },
      { icon:'🎬', name:'Recorded Session', meta:'55 min • May 27', badge:'video' },
    ]},
    { num:3, name:'Chapter 3 — Advanced Topics', resources: [
      { icon:'📝', name:'Chapter Notes', meta:'Uploaded Jun 4', badge:'note' },
      { icon:'📄', name:'Important Questions PDF', meta:'1.8 MB', badge:'pdf' },
      { icon:'📋', name:'Revision Worksheet', meta:'20 Questions', badge:'ws' },
    ]},
  ];
  const chapHTML = chapters.map((ch,i) => `
    <div class="lib-chapter-accordion">
      <div class="lib-chapter-header ${i===0?'open':''}" onclick="this.classList.toggle('open');this.nextElementSibling.classList.toggle('open')">
        <div class="lib-chapter-num">${ch.num}</div>
        <div class="lib-chapter-title"><div class="lib-chapter-name">${ch.name}</div><div class="lib-chapter-sub">${ch.resources.length} resources available</div></div>
        <svg class="lib-chapter-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </div>
      <div class="lib-chapter-body ${i===0?'open':''}">
        <div class="lib-resources-grid">
          ${ch.resources.map(r => `<div class="lib-resource-item" onclick="showToast('success','Opening: ${r.name}')"><div class="lib-res-icon">${r.icon}</div><div class="lib-res-info" style="flex:1;"><div class="lib-res-name">${r.name}</div><div class="lib-res-meta">${r.meta}</div></div><span class="lib-res-badge ${r.badge}">${r.badge.toUpperCase()}</span></div>`).join('')}
        </div>
        <div style="display:flex;gap:8px;margin-top:4px;">
          <button style="padding:7px 14px;border:1px solid var(--border-light);border-radius:var(--radius-sm);font-size:0.78rem;font-weight:600;color:var(--primary);background:rgba(37,99,235,0.06);cursor:pointer;" onclick="showToast('success','All chapter materials downloaded!')">⬇️ Download All</button>
          <button style="padding:7px 14px;border:1px solid var(--border-light);border-radius:var(--radius-sm);font-size:0.78rem;font-weight:600;color:var(--success);background:rgba(34,197,94,0.06);cursor:pointer;" onclick="showToast('success','Chapter bookmarked!')">⭐ Bookmark Chapter</button>
        </div>
      </div>
    </div>
  `).join('');
  const main = document.getElementById('main-content-panel');
  if (!main) return;
  main.innerHTML = `
    <div class="library-view lib-detail-view">
      <div class="page-header">
        <div class="page-title-group"><h1>${s.icon} ${s.name} Library</h1><p>Teacher: ${s.teacher} — Chapter-wise resources</p></div>
        <button onclick="switchView('notes')" style="padding:11px 20px;border:1.5px solid var(--border-light);border-radius:var(--radius-md);font-weight:700;cursor:pointer;background:var(--bg-card);font-size:0.9rem;">← All Subjects</button>
      </div>
      <div class="lib-detail-header">
        <div class="lib-detail-icon">${s.icon}</div>
        <div class="lib-detail-info">
          <h2>${s.name}</h2>
          <p style="color:var(--text-secondary);font-size:0.9rem;">👨‍🏫 ${s.teacher}</p>
          <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;">
            <span class="lib-meta-chip">📖 3 Chapters</span>
            <span class="lib-meta-chip">📝 10 Resources</span>
            <span class="lib-meta-chip">🎬 Video Lessons</span>
            <span class="lib-meta-chip">📄 PDFs Available</span>
          </div>
        </div>
        <div style="margin-left:auto;text-align:right;">
          <div style="font-size:2rem;font-weight:800;color:${s.color};font-family:'Outfit',sans-serif;">78%</div>
          <div style="font-size:0.75rem;color:var(--text-secondary);">Coverage Complete</div>
          <div style="width:100px;height:6px;background:var(--bg-main);border-radius:99px;margin-top:6px;overflow:hidden;"><div style="width:78%;height:100%;background:${s.color};border-radius:99px;"></div></div>
        </div>
      </div>
      <div class="lib-tabs-bar">
        <button class="lib-tab-btn active" onclick="this.parentElement.querySelectorAll('.lib-tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active');">📚 All Resources</button>
        <button class="lib-tab-btn" onclick="this.parentElement.querySelectorAll('.lib-tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active');">📝 Class Notes</button>
        <button class="lib-tab-btn" onclick="this.parentElement.querySelectorAll('.lib-tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active');">📄 PDFs</button>
        <button class="lib-tab-btn" onclick="this.parentElement.querySelectorAll('.lib-tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active');">🎬 Videos</button>
        <button class="lib-tab-btn" onclick="this.parentElement.querySelectorAll('.lib-tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active');">📋 Worksheets</button>
      </div>
      <h3 class="section-title">📖 Chapter-wise Resources</h3>
      ${chapHTML}
    </div>
  `;
};

// G. PRACTICE MODULES VIEW (PREMIUM)
function getPracticeHTML() {
  return `
    <div class="practice-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>🎯 Practice Modules</h1>
          <p>Topic-wise, chapter-wise and subject-wise practice with instant feedback and analytics.</p>
        </div>
      </div>

      <!-- Performance overview -->
      <div class="results-overview-grid" style="margin-bottom:28px;">
        <div class="result-overview-card">
          <div style="font-size:1.6rem;margin-bottom:8px;">✅</div>
          <div style="font-size:1.8rem;font-weight:800;color:var(--success);font-family:'Outfit',sans-serif;">247</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;text-transform:uppercase;font-weight:600;">Questions Solved</div>
        </div>
        <div class="result-overview-card">
          <div style="font-size:1.6rem;margin-bottom:8px;">🎯</div>
          <div style="font-size:1.8rem;font-weight:800;color:var(--primary);font-family:'Outfit',sans-serif;">84%</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;text-transform:uppercase;font-weight:600;">Accuracy Rate</div>
        </div>
        <div class="result-overview-card">
          <div style="font-size:1.6rem;margin-bottom:8px;">🏆</div>
          <div style="font-size:1.8rem;font-weight:800;color:var(--warning);font-family:'Outfit',sans-serif;">#4</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;text-transform:uppercase;font-weight:600;">Class Rank</div>
        </div>
        <div class="result-overview-card">
          <div style="font-size:1.6rem;margin-bottom:8px;">🔥</div>
          <div style="font-size:1.8rem;font-weight:800;color:var(--danger);font-family:'Outfit',sans-serif;">7</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;text-transform:uppercase;font-weight:600;">Day Streak</div>
        </div>
      </div>

      <!-- Subject cards -->
      <h3 class="section-title">📚 Select Subject to Practice</h3>
      <div class="prac-subj-grid">
        <div class="prac-subj-card" onclick="startPracticeQuiz('Mathematics')">
          <span class="prac-card-icon">📐</span>
          <div class="prac-card-name">Mathematics</div>
          <div class="prac-card-count">6 Topics • 180 Questions</div>
          <div style="margin-top:12px;height:5px;background:var(--bg-main);border-radius:99px;overflow:hidden;"><div style="width:85%;height:100%;background:#2563EB;border-radius:99px;"></div></div>
          <div style="font-size:0.72rem;color:var(--text-secondary);margin-top:5px;">85% accuracy</div>
        </div>
        <div class="prac-subj-card" onclick="startPracticeQuiz('Physics')">
          <span class="prac-card-icon">⚛️</span>
          <div class="prac-card-name">Physics</div>
          <div class="prac-card-count">5 Topics • 150 Questions</div>
          <div style="margin-top:12px;height:5px;background:var(--bg-main);border-radius:99px;overflow:hidden;"><div style="width:72%;height:100%;background:#4F46E5;border-radius:99px;"></div></div>
          <div style="font-size:0.72rem;color:var(--text-secondary);margin-top:5px;">72% accuracy</div>
        </div>
        <div class="prac-subj-card" onclick="startPracticeQuiz('Chemistry')">
          <span class="prac-card-icon">🧪</span>
          <div class="prac-card-name">Chemistry</div>
          <div class="prac-card-count">4 Topics • 120 Questions</div>
          <div style="margin-top:12px;height:5px;background:var(--bg-main);border-radius:99px;overflow:hidden;"><div style="width:90%;height:100%;background:#06B6D4;border-radius:99px;"></div></div>
          <div style="font-size:0.72rem;color:var(--text-secondary);margin-top:5px;">90% accuracy</div>
        </div>
        <div class="prac-subj-card" onclick="startPracticeQuiz('English')">
          <span class="prac-card-icon">✍️</span>
          <div class="prac-card-name">English</div>
          <div class="prac-card-count">3 Topics • 90 Questions</div>
          <div style="margin-top:12px;height:5px;background:var(--bg-main);border-radius:99px;overflow:hidden;"><div style="width:78%;height:100%;background:#F59E0B;border-radius:99px;"></div></div>
          <div style="font-size:0.72rem;color:var(--text-secondary);margin-top:5px;">78% accuracy</div>
        </div>
        <div class="prac-subj-card" onclick="startPracticeQuiz('Computer Science')">
          <span class="prac-card-icon">💻</span>
          <div class="prac-card-name">Computer Science</div>
          <div class="prac-card-count">5 Topics • 130 Questions</div>
          <div style="margin-top:12px;height:5px;background:var(--bg-main);border-radius:99px;overflow:hidden;"><div style="width:96%;height:100%;background:#22C55E;border-radius:99px;"></div></div>
          <div style="font-size:0.72rem;color:var(--text-secondary);margin-top:5px;">96% accuracy</div>
        </div>
        <div class="prac-subj-card" onclick="startPracticeQuiz('Social Studies')">
          <span class="prac-card-icon">🌍</span>
          <div class="prac-card-name">Social Studies</div>
          <div class="prac-card-count">4 Topics • 110 Questions</div>
          <div style="margin-top:12px;height:5px;background:var(--bg-main);border-radius:99px;overflow:hidden;"><div style="width:65%;height:100%;background:#EF4444;border-radius:99px;"></div></div>
          <div style="font-size:0.72rem;color:var(--text-secondary);margin-top:5px;">65% accuracy</div>
        </div>
      </div>

      <!-- Weak topics section -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;">
        <div class="card">
          <h3 class="section-title">⚠️ Focus Areas (Weak Topics)</h3>
          ${['Integration Limits','Electrostatics — Gauss Law','Organic Chemistry Reactions','Essay Writing — Arguments'].map((t,i) => `
            <div style="display:flex;align-items:center;gap:12px;padding:12px;background:rgba(239,68,68,0.04);border-radius:var(--radius-sm);margin-bottom:8px;border:1px solid rgba(239,68,68,0.12);cursor:pointer;" onclick="startPracticeQuiz('Mathematics')">
              <div style="width:28px;height:28px;background:rgba(239,68,68,0.1);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:800;color:var(--danger);">⚠️</div>
              <div style="flex:1;"><div style="font-size:0.88rem;font-weight:700;">${t}</div><div style="font-size:0.72rem;color:var(--text-secondary);">Needs more practice</div></div>
              <button style="padding:5px 12px;background:var(--danger);color:white;border-radius:var(--radius-sm);font-size:0.75rem;font-weight:700;border:none;cursor:pointer;">Practice →</button>
            </div>
          `).join('')}
        </div>
        <div class="card">
          <h3 class="section-title">💪 Strong Topics</h3>
          ${['Number Theory','Computer Networks','Chemical Bonding','Python Programming'].map((t,i) => `
            <div style="display:flex;align-items:center;gap:12px;padding:12px;background:rgba(34,197,94,0.04);border-radius:var(--radius-sm);margin-bottom:8px;border:1px solid rgba(34,197,94,0.12);">
              <div style="width:28px;height:28px;background:rgba(34,197,94,0.1);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:800;color:var(--success);">✅</div>
              <div style="flex:1;"><div style="font-size:0.88rem;font-weight:700;">${t}</div><div style="font-size:0.72rem;color:var(--success);">95%+ accuracy</div></div>
              <span style="font-size:1.2rem;">🏆</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// H. RESULTS & ANALYSIS VIEW (PREMIUM)
function getResultsHTML() {
  const isParent = AppState.userRole === "parent";
  const parentName = AppState.userRole === "parent" ? AppState.user.name : "Mr. David Vance";
  const parentMsgStatus = AppState.whatsappSent ? "Sent via WhatsApp" : "Pending Dispatch";
  const parentMsgColor = AppState.whatsappSent ? "var(--success)" : "var(--warning)";

  return `
    <div class="results-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>📊 Results &amp; Academic Analysis</h1>
          <p>Complete performance dashboard with subject analytics and trend insights.</p>
        </div>
        <div style="display:flex;gap:10px;">
          <select style="padding:10px 14px;border:1.5px solid var(--border-light);border-radius:var(--radius-md);font-size:0.88rem;background:var(--bg-card);color:var(--text-primary);cursor:pointer;">
            <option>Term 2 — 2025-26</option><option>Term 1 — 2025-26</option><option>Annual — 2024-25</option>
          </select>
          <button class="btn btn-login" style="padding:10px 18px;font-size:0.85rem;" onclick="showToast('success','Report card downloaded!')">⬇️ Download Report</button>
        </div>
      </div>

      <!-- Overview cards -->
      <div class="results-overview-grid">
        <div class="result-overview-card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <span style="font-size:1.5rem;">📈</span>
            <span style="background:rgba(34,197,94,0.1);color:var(--success);padding:4px 10px;border-radius:99px;font-size:0.72rem;font-weight:700;">+5.2%</span>
          </div>
          <div style="font-size:2rem;font-weight:800;color:var(--text-primary);font-family:'Outfit',sans-serif;">87.2%</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">Overall Percentage</div>
        </div>
        <div class="result-overview-card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <span style="font-size:1.5rem;">🏆</span>
            <span style="background:rgba(37,99,235,0.1);color:var(--primary);padding:4px 10px;border-radius:99px;font-size:0.72rem;font-weight:700;">Top 5</span>
          </div>
          <div style="font-size:2rem;font-weight:800;color:var(--primary);font-family:'Outfit',sans-serif;">#4</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">Class Rank</div>
        </div>
        <div class="result-overview-card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <span style="font-size:1.5rem;">📝</span>
          </div>
          <div style="font-size:2rem;font-weight:800;color:var(--success);font-family:'Outfit',sans-serif;">436</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">Total Marks Obtained</div>
        </div>
        <div class="result-overview-card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <span style="font-size:1.5rem;">⭐</span>
          </div>
          <div style="font-size:2rem;font-weight:800;color:var(--warning);font-family:'Outfit',sans-serif;">A+</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">Overall Grade</div>
        </div>
      </div>

      <!-- Peer Comparison Analysis (Page 2 Requirement) -->
      <div class="card" style="margin-bottom: 24px;">
        <h3 class="section-title">👥 Class Rank Comparison Dashboard</h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom: 20px;">Compare your overall progress against the Class average and the Top Scorer to analyze rankings.</p>
        
        <div style="display:flex; flex-direction:column; gap:16px;">
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:6px;">
              <span>🥇 Class Top Scorer (Siddharth Roy)</span>
              <strong>96.8%</strong>
            </div>
            <div class="progress-bar-bg" style="height:12px; background:#f1f5f9; border-radius:99px;">
              <div class="progress-bar-fill" style="width: 96.8%; background: linear-gradient(90deg, #F59E0B, #D97706); height:100%; border-radius:99px;"></div>
            </div>
          </div>

          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:6px;">
              <span>🎓 Your Score (Alexander Vance)</span>
              <strong style="color:var(--primary);">87.2% (Rank #4)</strong>
            </div>
            <div class="progress-bar-bg" style="height:12px; background:#f1f5f9; border-radius:99px;">
              <div class="progress-bar-fill" style="width: 87.2%; background: linear-gradient(90deg, var(--primary), var(--secondary)); height:100%; border-radius:99px;"></div>
            </div>
          </div>

          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:6px;">
              <span>📊 Class Average Score</span>
              <strong>76.5%</strong>
            </div>
            <div class="progress-bar-bg" style="height:12px; background:#f1f5f9; border-radius:99px;">
              <div class="progress-bar-fill" style="width: 76.5%; background: linear-gradient(90deg, #64748B, #94A3B8); height:100%; border-radius:99px;"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Parent WhatsApp Results Dispatch (Page 2 Requirement) -->
      <div class="card" style="margin-bottom: 24px; border-left: 5px solid #25D366; background: rgba(37, 211, 102, 0.03); display:flex; justify-content:space-between; align-items:center; padding: 20px 24px;">
        <div style="display:flex; align-items:center; gap:16px;">
          <div style="width: 48px; height: 48px; background: #25D366; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:1.6rem;">
            💬
          </div>
          <div>
            <h3 style="margin:0; font-size:1.05rem; color:var(--text-primary);">WhatsApp Parent Notification</h3>
            <p style="margin:4px 0 0 0; font-size:0.82rem; color:var(--text-secondary);">Direct marks and term results dispatch to parents. Status: <strong style="color:${parentMsgColor}">${parentMsgStatus}</strong></p>
          </div>
        </div>
        <div>
          <button class="btn btn-login" style="background:#25D366; border-color:#25D366; color:white; font-weight:700; width:auto; padding:10px 18px; font-size:0.82rem;" onclick="window.dispatchResultsToWhatsApp()">
            Send Marks to WhatsApp
          </button>
        </div>
      </div>

      <!-- Subject scores -->
      <h3 class="section-title">📚 Subject-wise Performance</h3>
      <div class="result-subjects-grid">
        ${[
          { name:'Mathematics', marks:'90/100', pct:90, grade:'A+', icon:'📐', color:'#2563EB', remark:'Excellent performance. Continue maintaining this standard.' },
          { name:'Physics', marks:'78/100', pct:78, grade:'B+', icon:'⚛️', color:'#4F46E5', remark:'Good effort. Focus more on Electrostatics and Wave Optics.' },
          { name:'Chemistry', marks:'92/100', pct:92, grade:'A+', icon:'🧪', color:'#06B6D4', remark:'Outstanding! Organic Chemistry section was particularly strong.' },
          { name:'Computer Science', marks:'96/100', pct:96, grade:'A+', icon:'💻', color:'#22C55E', remark:'Brilliant performance. Top scorer in the class.' },
          { name:'English', marks:'80/100', pct:80, grade:'A', icon:'✍️', color:'#F59E0B', remark:'Good writing skills. Work on grammar and comprehension speed.' },
          { name:'Social Studies', marks:'62/100', pct:62, grade:'B', icon:'🌍', color:'#EF4444', remark:'Average performance. Revise History and Geography chapters.' },
        ].map(s => `
          <div class="result-subject-card" onclick="showToast('info','Detailed analysis for ${s.name} coming soon.')">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="font-size:1.8rem;">${s.icon}</div>
                <div>
                  <div style="font-size:1rem;font-weight:700;">${s.name}</div>
                  <div style="font-size:0.78rem;color:var(--text-secondary);">${s.marks} • Term 2</div>
                </div>
              </div>
              <span class="grade-badge ${s.pct>=90?'a':s.pct>=75?'b':'c'}">${s.grade}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
              <div style="flex:1;height:8px;background:var(--bg-main);border-radius:99px;overflow:hidden;"><div style="width:${s.pct}%;height:100%;background:${s.color};border-radius:99px;"></div></div>
              <span style="font-size:0.85rem;font-weight:800;color:${s.color};width:36px;">${s.pct}%</span>
            </div>
            <div style="font-size:0.78rem;color:var(--text-secondary);line-height:1.4;">
              <span style="font-weight:600;">📌 Teacher Remark:</span> ${s.remark}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- SVG Bar Chart -->
      <div class="card" style="margin-bottom:24px;">
        <h3 class="section-title">📈 Performance Trend — This Year</h3>
        <div style="overflow-x:auto;">
          <svg viewBox="0 0 600 200" style="width:100%;min-width:400px;">
            <defs><linearGradient id="barGradR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2563EB"/><stop offset="100%" stop-color="#06B6D4"/></linearGradient></defs>
            ${[{x:60,h:120,lbl:'Term 1'},{x:160,h:135,lbl:'Term 2'},{x:260,h:110,lbl:'UT1'},{x:360,h:145,lbl:'UT2'},{x:460,h:160,lbl:'Pre-Board'}].map(b => `
              <rect x="${b.x}" y="${180-b.h}" width="50" height="${b.h}" fill="url(#barGradR)" rx="6"></rect>
              <text x="${b.x+25}" y="${180-b.h-8}" text-anchor="middle" font-size="11" font-weight="700" fill="#2563EB">${Math.round(b.h*100/160)}%</text>
              <text x="${b.x+25}" y="195" text-anchor="middle" font-size="11" fill="#64748B">${b.lbl}</text>
            `).join('')}
            <line x1="40" y1="180" x2="560" y2="180" stroke="#E2E8F0" stroke-width="1"/>
          </svg>
        </div>
      </div>

      <!-- Personalized recommendations -->
      <div class="card">
        <h3 class="section-title">💡 Personalized Recommendations</h3>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;">
          ${[
            { icon:'📐', title:'Focus on Algebra', desc:'Practice 20 more algebraic expression problems to reach 95%', color:'#2563EB' },
            { icon:'✍️', title:'Improve Grammar', desc:'Complete grammar worksheet set 3 before next English test', color:'#F59E0B' },
            { icon:'🧪', title:'Revise Science Unit 3', desc:'Review Electrochemistry notes — likely to appear in finals', color:'#06B6D4' },
            { icon:'📝', title:'Practice Mock Tests', desc:'Take 2 mock tests per week for better time management', color:'#4F46E5' },
          ].map(r => `
            <div style="display:flex;align-items:center;gap:14px;padding:16px;background:rgba(${r.color==='#2563EB'?'37,99,235':r.color==='#F59E0B'?'245,158,11':r.color==='#06B6D4'?'6,182,212':'79,70,229'},0.05);border-radius:var(--radius-md);border:1px solid rgba(${r.color==='#2563EB'?'37,99,235':r.color==='#F59E0B'?'245,158,11':r.color==='#06B6D4'?'6,182,212':'79,70,229'},0.15);">
              <div style="font-size:1.8rem;">${r.icon}</div>
              <div><div style="font-size:0.9rem;font-weight:700;margin-bottom:3px;">${r.title}</div><div style="font-size:0.78rem;color:var(--text-secondary);">${r.desc}</div></div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// I. APPLY LEAVE VIEW (PREMIUM)
function getLeaveHTML() {
  return `
    <div class="leave-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>📋 Apply For Leave</h1>
          <p>Submit leave applications with parent approval and track status in real-time.</p>
        </div>
      </div>

      <!-- Leave status summary -->
      <div class="leave-status-grid">
        <div class="leave-status-card">
          <div style="font-size:2rem;margin-bottom:8px;">⏳</div>
          <div style="font-size:1.8rem;font-weight:800;color:var(--warning);font-family:'Outfit',sans-serif;">2</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">Pending Approval</div>
        </div>
        <div class="leave-status-card">
          <div style="font-size:2rem;margin-bottom:8px;">✅</div>
          <div style="font-size:1.8rem;font-weight:800;color:var(--success);font-family:'Outfit',sans-serif;">5</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">Approved Leaves</div>
        </div>
        <div class="leave-status-card">
          <div style="font-size:2rem;margin-bottom:8px;">❌</div>
          <div style="font-size:1.8rem;font-weight:800;color:var(--danger);font-family:'Outfit',sans-serif;">1</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:4px;">Rejected</div>
        </div>
      </div>

      <!-- Leave history -->
      <div class="card" style="margin-bottom:24px;">
        <h3 class="section-title">📜 Leave History</h3>
        ${[
          { date:'Jun 5–6', reason:'Medical Emergency', days:2, status:'Approved', color:'var(--success)', bg:'rgba(34,197,94,0.08)' },
          { date:'May 20–22', reason:'Family Function', days:3, status:'Approved', color:'var(--success)', bg:'rgba(34,197,94,0.08)' },
          { date:'Apr 15', reason:'Doctor Appointment', days:1, status:'Pending', color:'var(--warning)', bg:'rgba(245,158,11,0.08)' },
          { date:'Mar 10', reason:'Personal Reason', days:1, status:'Rejected', color:'var(--danger)', bg:'rgba(239,68,68,0.08)' },
        ].map(l => `
          <div class="leave-history-item" style="background:${l.bg};border:1px solid ${l.color}22;">
            <div style="font-size:1.3rem;">${l.status==='Approved'?'✅':l.status==='Pending'?'⏳':'❌'}</div>
            <div style="flex:1;"><div style="font-size:0.9rem;font-weight:700;">${l.reason}</div><div style="font-size:0.75rem;color:var(--text-secondary);">${l.date} • ${l.days} Day${l.days>1?'s':''}</div></div>
            <span style="padding:4px 12px;background:${l.color}22;color:${l.color};border-radius:99px;font-size:0.75rem;font-weight:700;">${l.status}</span>
          </div>
        `).join('')}
      </div>

      <!-- Leave form -->
      <div class="card">
        <h3 class="section-title">📝 New Leave Application</h3>
        <form id="leave-form" style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            <div><label class="form-label">Student Name</label><input type="text" class="form-input" value="Alexander Vance" style="padding:11px 14px;" readonly></div>
            <div><label class="form-label">Roll Number</label><input type="text" class="form-input" value="INX-2026-89" style="padding:11px 14px;" readonly></div>
            <div><label class="form-label">From Date</label><input type="date" class="form-input" id="leave-start" required style="padding:11px 14px;"></div>
            <div><label class="form-label">To Date</label><input type="date" class="form-input" id="leave-end" required style="padding:11px 14px;"></div>
            <div><label class="form-label">Parent Name</label><input type="text" class="form-input" placeholder="Guardian Name" style="padding:11px 14px;"></div>
            <div><label class="form-label">Parent Mobile</label><input type="tel" class="form-input" placeholder="+91 XXXXX XXXXX" style="padding:11px 14px;"></div>
          </div>
          <div>
            <label class="form-label">Leave Category</label>
            <select class="form-input" id="leave-type" style="padding:11px 14px;cursor:pointer;">
              <option>Medical Emergency Leave</option>
              <option>Casual / Family Leave</option>
              <option>Extracurricular Activity</option>
              <option>Personal / Other</option>
            </select>
          </div>
          <div><label class="form-label">Reason for Leave</label><textarea class="form-textarea" id="leave-reason" placeholder="Describe the reason clearly..." required style="min-height:100px;"></textarea></div>
          <div style="background:rgba(37,99,235,0.04);border:1.5px solid rgba(37,99,235,0.15);border-radius:var(--radius-md);padding:16px;">
            <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:12px;">🔏 Parent Digital Consent</h4>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.88rem;font-weight:600;padding:10px 16px;border:1.5px solid var(--border-light);border-radius:var(--radius-sm);background:var(--bg-card);"><input type="radio" name="consent" value="digital"> Digital Signature</label>
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.88rem;font-weight:600;padding:10px 16px;border:1.5px solid var(--border-light);border-radius:var(--radius-sm);background:var(--bg-card);"><input type="radio" name="consent" value="otp"> OTP Verification</label>
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.88rem;font-weight:600;padding:10px 16px;border:1.5px solid var(--border-light);border-radius:var(--radius-sm);background:var(--bg-card);"><input type="radio" name="consent" value="whatsapp"> WhatsApp Approval</label>
            </div>
          </div>
          <div>
            <label class="form-label">Parent Signature Canvas</label>
            <div class="signature-box"><canvas class="signature-pad-canvas" id="signature-canvas"></canvas><button type="button" class="clear-sig-btn" id="clear-sig-btn">Clear Canvas</button></div>
          </div>
          <button type="submit" class="btn btn-login" onclick="event.preventDefault();showToast('success','Leave application submitted! Awaiting principal approval.');this.closest('form').reset();">🚀 Submit Leave Application</button>
        </form>
      </div>
    </div>
  `;
}

// K. HELP CENTER (PREMIUM)
function getHelpHTML() {
  return `
    <div class="help-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>🆘 Help Center &amp; Support</h1>
          <p>Get assistance, raise concerns and connect with your school team.</p>
        </div>
      </div>

      <!-- Support options grid -->
      <h3 class="section-title">📌 How Can We Help You?</h3>
      <div class="help-options-grid">
        <div class="help-option-card" onclick="showHelpSection('doubt')">
          <span class="help-option-icon">🤔</span>
          <div class="help-option-title">Ask a Doubt</div>
          <div class="help-option-desc">Submit academic doubts directly to your subject teacher</div>
        </div>
        <div class="help-option-card" onclick="showHelpSection('contact')">
          <span class="help-option-icon">👨‍🏫</span>
          <div class="help-option-title">Contact Teacher</div>
          <div class="help-option-desc">Send a message to any class or subject teacher</div>
        </div>
        <div class="help-option-card" onclick="showHelpSection('academic')">
          <span class="help-option-icon">📚</span>
          <div class="help-option-title">Academic Concern</div>
          <div class="help-option-desc">Raise concerns related to syllabus, exams or marks</div>
        </div>
        <div class="help-option-card" onclick="showHelpSection('technical')">
          <span class="help-option-icon">💻</span>
          <div class="help-option-title">Technical Support</div>
          <div class="help-option-desc">Report portal issues, login problems or bugs</div>
        </div>
        <div class="help-option-card" onclick="showHelpSection('feedback')">
          <span class="help-option-icon">⭐</span>
          <div class="help-option-title">Faculty Feedback</div>
          <div class="help-option-desc">Give feedback about your teachers and classes</div>
        </div>
        <div class="help-option-card" onclick="showHelpSection('complaint')">
          <span class="help-option-icon">📣</span>
          <div class="help-option-title">School Complaint</div>
          <div class="help-option-desc">Report a serious concern to school management</div>
        </div>
      </div>

      <!-- Quick support form -->
      <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:20px;">
        <div class="card">
          <h3 class="section-title">📬 Submit Support Ticket</h3>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
              <div><label class="form-label">Select Teacher</label>
                <select class="form-input" style="padding:11px 14px;cursor:pointer;">
                  <option>Prof. Alan Turing — Mathematics</option>
                  <option>Dr. Catherine Halsey — Physics</option>
                  <option>Ms. Marie Curie — Chemistry</option>
                  <option>Mrs. Jane Austen — English</option>
                </select>
              </div>
              <div><label class="form-label">Priority Level</label>
                <select class="form-input" style="padding:11px 14px;cursor:pointer;">
                  <option>🔴 High Priority</option>
                  <option selected>🟡 Medium</option>
                  <option>🟢 Low Priority</option>
                </select>
              </div>
            </div>
            <div><label class="form-label">Subject / Topic</label><input type="text" class="form-input" placeholder="e.g. Integration by parts — Chapter 7" style="padding:11px 14px;"></div>
            <div><label class="form-label">Your Question / Concern</label><textarea class="form-textarea" placeholder="Describe your question or issue in detail..." style="min-height:110px;"></textarea></div>
            <button class="btn btn-login" style="padding:12px;" onclick="showToast('success','Ticket submitted! Teacher will respond within 24 hours.')">📤 Submit Ticket</button>
          </div>
        </div>

        <div>
          <!-- Active tickets -->
          <div class="card" style="margin-bottom:18px;">
            <h3 class="section-title">📋 My Support Tickets</h3>
            ${[
              { id:'TKT-001', title:'Integration doubt — Q.12', status:'Resolved', color:'var(--success)', ago:'2 days ago' },
              { id:'TKT-002', title:'Login issue on mobile', status:'In Progress', color:'var(--warning)', ago:'1 day ago' },
              { id:'TKT-003', title:'Attendance marked wrong', status:'Open', color:'var(--primary)', ago:'Today' },
            ].map(t => `
              <div class="help-ticket-item">
                <div style="font-size:1.3rem;">${t.status==='Resolved'?'✅':t.status==='In Progress'?'⏳':'🔵'}</div>
                <div style="flex:1;"><div style="font-size:0.88rem;font-weight:700;">${t.title}</div><div style="font-size:0.72rem;color:var(--text-secondary);">${t.id} • ${t.ago}</div></div>
                <span style="padding:3px 10px;background:${t.color}22;color:${t.color};border-radius:99px;font-size:0.7rem;font-weight:700;">${t.status}</span>
              </div>
            `).join('')}
          </div>

          <!-- FAQ -->
          <div class="card">
            <h3 class="section-title">❓ Quick FAQs</h3>
            <div class="faq-accordion">
              <div class="faq-item"><button class="faq-question-btn"><span>How to check attendance?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="faq-arrow" style="width:16px;height:16px;"><polyline points="6 9 12 15 18 9"></polyline></svg></button><div class="faq-answer"><div class="faq-answer-inner">Go to the Attendance module in the left sidebar. Your daily, weekly and monthly attendance is shown with color indicators.</div></div></div>
              <div class="faq-item"><button class="faq-question-btn"><span>How do I download report cards?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="faq-arrow" style="width:16px;height:16px;"><polyline points="6 9 12 15 18 9"></polyline></svg></button><div class="faq-answer"><div class="faq-answer-inner">Navigate to Results &amp; Analysis and click the Download Report button at the top right.</div></div></div>
              <div class="faq-item"><button class="faq-question-btn"><span>How is class rank calculated?</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="faq-arrow" style="width:16px;height:16px;"><polyline points="6 9 12 15 18 9"></polyline></svg></button><div class="faq-answer"><div class="faq-answer-inner">Rank is based on total marks obtained across all subjects in the term examination. Ties are broken by internal assessment scores.</div></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// J. MONTHLY TASKS (KANBAN)
function getTasksHTML() {
  return `
    <div class="tasks-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>Monthly Tasks Kanban Board</h1>
          <p>Plan assignments, projects, and track self-study objectives.</p>
        </div>
        <button class="btn" onclick="addNewKanbanTask()" style="background-color:var(--primary);color:#FFFFFF;padding:8px 16px;font-size:0.85rem;border-radius:var(--radius-sm);">+ New Task</button>
      </div>

      <div class="kanban-board">
        <!-- TO DO -->
        <div class="kanban-col">
          <div class="kanban-col-header">To-Do <span id="count-todo">0</span></div>
          <div class="kanban-list" id="col-todo" data-status="todo">
            <!-- Dynamic tasks -->
          </div>
        </div>

        <!-- IN PROGRESS -->
        <div class="kanban-col">
          <div class="kanban-col-header">In Progress <span id="count-inprogress">0</span></div>
          <div class="kanban-list" id="col-inprogress" data-status="inprogress">
            <!-- Dynamic tasks -->
          </div>
        </div>

        <!-- COMPLETED -->
        <div class="kanban-col">
          <div class="kanban-col-header">Completed <span id="count-done">0</span></div>
          <div class="kanban-list" id="col-done" data-status="done">
            <!-- Dynamic tasks -->
          </div>
        </div>
      </div>
    </div>
  `;
}

// K. HELP CENTER (FAQ)
function getHelpHTML() {
  return `
    <div class="help-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>Portal Help Center & FAQs</h1>
          <p>Browse common solutions or register support tickets.</p>
        </div>
      </div>

      <div class="home-layout" style="grid-template-columns: 1.5fr 1fr;">
        <!-- FAQ Accordion -->
        <div class="faq-accordion">
          <div class="faq-item">
            <button class="faq-question-btn">
              <span>How do I request a timetable slot adjustment?</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="faq-arrow" style="width:16px;height:16px;"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Timetable slot allocations are decided by division deans. If there is a calendar conflict, please open the INNOXEL AI Assistant widget at the bottom right and select "Contact Class Teacher" for support ticket filing.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question-btn">
              <span>How are my Achievement Points calculated?</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="faq-arrow" style="width:16px;height:16px;"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Achievement points are awarded based on: practice module completion (+20 points), mini-game high scores (+10 points per round), and class participation badges issued directly by coordinators.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question-btn">
              <span>Where do I submit winter projects?</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="faq-arrow" style="width:16px;height:16px;"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Winter project upload portals will be activated on July 10th directly inside your Home dashboard overview center announcements. File sizes are capped at 50MB in PDF formats.
              </div>
            </div>
          </div>
        </div>

        <!-- Help desk form -->
        <div class="card">
          <h3 class="section-title">Submit Support Ticket</h3>
          <form id="support-ticket-form" style="display:flex;flex-direction:column;gap:12px;" onsubmit="e => e.preventDefault()">
            <div>
              <label class="form-label">Subject</label>
              <input type="text" class="form-input" placeholder="e.g. Attendance discrepancy" required style="padding:10px 12px;padding-left:14px;">
            </div>
            <div>
              <label class="form-label">Description</label>
              <textarea class="form-textarea" placeholder="Explain the technical issue or concern in detail..." required style="min-height:90px;"></textarea>
            </div>
            <button type="submit" class="btn btn-login" style="padding:10px 16px;font-size:0.85rem;" onclick="submitSupportTicket(event)">Send Ticket</button>
          </form>
        </div>
      </div>
    </div>
  `;
}

// L. TESTS & QUIZZES LIST
function getTestsHTML() {
  return `
    <div class="tests-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>Active Assessment Center</h1>
          <p>Complete academic tests and review performance scorecards.</p>
        </div>
      </div>

      <div class="card test-list-box">
        <div class="test-row">
          <div class="test-info-group">
            <span class="test-sub">Physics • Class 12-A</span>
            <h4 class="test-name">Electrostatic Potentials Weekly Assessment</h4>
            <span class="test-deadline">Due date: Tomorrow, 11:59 PM</span>
          </div>
          <button class="start-test-btn" onclick="openInteractiveTest('Physics Assessment')">Start Test (10 mins)</button>
        </div>

        <div class="test-row">
          <div class="test-info-group">
            <span class="test-sub">Mathematics • Class 12-A</span>
            <h4 class="test-name">Integration Limits & Methods Quiz</h4>
            <span class="test-deadline" style="color:var(--text-secondary);">Closed on 2026-06-05</span>
          </div>
          <button class="start-test-btn" style="background-color:var(--bg-main);color:var(--text-secondary);cursor:not-allowed;" disabled>Finished (90%)</button>
        </div>
      </div>
    </div>
  `;
}

// M. DOUBTS DISCUSSION BOARD
function getDoubtsHTML() {
  return `
    <div class="doubts-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>Doubts Desk Discussions</h1>
          <p>Raise questions directly to your subject tutors.</p>
        </div>
      </div>

      <div class="card doubts-layout">
        <div class="ask-doubt-bar">
          <input type="text" class="doubt-input" id="doubt-query-input" placeholder="Type your academic query or doubt here...">
          <button class="ask-doubt-btn" id="post-doubt-btn">Post Question</button>
        </div>

        <div class="doubts-list" id="doubts-list-board">
          <div class="card doubt-card">
            <div class="doubt-header">
              <span class="doubt-author">Alexander Vance</span>
              <span>June 9, 2026 • Physics</span>
            </div>
            <p class="doubt-body">Why does a dielectric slab placed inside a parallel plate capacitor increase its total capacitance values?</p>
            <div class="doubt-reply">
              <div class="reply-header">Reply from Dr. Catherine Halsey (Physics Tutor)</div>
              <p class="reply-body">Excellent question, Alexander. The molecules in the dielectric slab polarize in response to the electric field between the plates, creating an opposing internal electric field. This polarization decreases the net potential difference (V) between the plates. Since C = Q / V and Q remains constant, a lower V results in a higher capacitance C.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// =========================================================================
// 7. ROUTED VIEW EVENT BINDERS
// =========================================================================
function bindViewEvents(viewName) {
  switch (viewName) {
    case "home":
      bindHomeEvents();
      break;
    case "attendance":
      bindAttendanceEvents();
      break;
    case "schedules":
      if (typeof window.bindSchedulesEvents === "function") {
        window.bindSchedulesEvents();
      }
      break;
    case "syllabus":
      if (typeof window.bindSyllabusEvents === "function") {
        window.bindSyllabusEvents();
      }
      break;
    case "games":
      bindGamesEvents();
      break;
    case "notes":
      bindNotesEvents();
      break;
    case "fees":
      if (typeof bindFeesEvents === "function") bindFeesEvents();
      break;
    case "leave":
      bindLeaveEvents();
      break;
    case "tasks":
      bindTasksEvents();
      break;
    case "help":
      bindHelpEvents();
      break;
    case "doubts":
      bindDoubtsEvents();
      break;
    case "iit-academy":
      bindIITAcademyEvents();
      break;
    case "neet-academy":
      bindNEETAcademyEvents();
      break;
  }
}

// Home Carousel & Checkboxes
function bindHomeEvents() {
  // Close button trigger bind for homework modal
  const modalClose = document.getElementById("homework-modal-close");
  if (modalClose) {
    modalClose.onclick = () => window.closeHomeworkModal();
  }

  // Tasks checkboxes binding
  document.querySelectorAll(".quick-checklist .check-item").forEach(item => {
    const chk = item.querySelector('input[type="checkbox"]');
    chk.addEventListener("change", () => {
      if (chk.checked) {
        item.classList.add("done");
        showToast("success", "Task marked as completed.");
      } else {
        item.classList.remove("done");
      }
    });
  });
}





// Apply Leave signature canvas drawing
function bindLeaveEvents() {
  const canvas = document.getElementById("signature-canvas");
  const clearBtn = document.getElementById("clear-sig-btn");
  const form = document.getElementById("leave-form");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let drawing = false;

  const resizeCanvas = () => {
    // Set internal resolution matching element client dimension sizes
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
  };
  
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const startDraw = (e) => {
    drawing = true;
    ctx.beginPath();
    const rect = canvas.getBoundingClientRect();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e) => {
    if (!drawing) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDraw = () => {
    drawing = false;
  };

  // Mouse Listeners
  canvas.addEventListener("mousedown", startDraw);
  canvas.addEventListener("mousemove", draw);
  canvas.addEventListener("mouseup", stopDraw);
  canvas.addEventListener("mouseleave", stopDraw);

  // Touch Support
  canvas.addEventListener("touchstart", (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(touch.clientX - rect.left, touch.clientY - rect.top);
    drawing = true;
  });

  canvas.addEventListener("touchmove", (e) => {
    e.preventDefault();
    if (!drawing) return;
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
    ctx.stroke();
  });

  canvas.addEventListener("touchend", stopDraw);

  clearBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const start = document.getElementById("leave-start").value;
    const end = document.getElementById("leave-end").value;
    const type = document.getElementById("leave-type").value;
    const reason = document.getElementById("leave-reason").value.trim();

    // Push dummy leave in AppState
    AppState.leaves.push({
      id: AppState.leaves.length + 1,
      type: type,
      from: start,
      to: end,
      status: "Pending Principal Review"
    });

    showToast("success", "Leave application submitted to student welfare desks!");
    switchView("attendance");
  });
}

// Kanban Tasks operations
function bindTasksEvents() {
  renderKanbanBoard();
}

function renderKanbanBoard() {
  const colTodo = document.getElementById("col-todo");
  const colInprogress = document.getElementById("col-inprogress");
  const colDone = document.getElementById("col-done");
  
  if (!colTodo || !colInprogress || !colDone) return;

  colTodo.innerHTML = "";
  colInprogress.innerHTML = "";
  colDone.innerHTML = "";

  let counts = { todo: 0, inprogress: 0, done: 0 };

  AppState.tasks.forEach(t => {
    counts[t.status]++;
    const card = document.createElement("div");
    card.className = "kanban-card";
    card.draggable = true;
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <h4 class="kanban-card-title">${t.title}</h4>
        <div style="display:flex;gap:4px;">
          ${t.status !== 'todo' ? `<button onclick="moveTask('${t.id}', 'prev')" style="font-size:0.7rem;color:var(--text-secondary);">◀</button>` : ''}
          ${t.status !== 'done' ? `<button onclick="moveTask('${t.id}', 'next')" style="font-size:0.7rem;color:var(--text-secondary);">▶</button>` : ''}
          <button onclick="deleteTask('${t.id}')" style="font-size:0.7rem;color:var(--danger);margin-left:6px;">✖</button>
        </div>
      </div>
      <p class="kanban-card-desc">${t.desc}</p>
    `;
    
    if (t.status === "todo") colTodo.appendChild(card);
    else if (t.status === "inprogress") colInprogress.appendChild(card);
    else colDone.appendChild(card);
  });

  document.getElementById("count-todo").innerText = counts.todo;
  document.getElementById("count-inprogress").innerText = counts.inprogress;
  document.getElementById("count-done").innerText = counts.done;
}

// Move Task Left or Right
window.moveTask = (id, direction) => {
  const task = AppState.tasks.find(t => t.id === id);
  if (!task) return;

  const statuses = ["todo", "inprogress", "done"];
  let currIdx = statuses.indexOf(task.status);
  
  if (direction === "next" && currIdx < 2) {
    task.status = statuses[currIdx + 1];
  } else if (direction === "prev" && currIdx > 0) {
    task.status = statuses[currIdx - 1];
  }

  renderKanbanBoard();
  showToast("info", `Task status updated.`);
};

// Delete Task
window.deleteTask = (id) => {
  AppState.tasks = AppState.tasks.filter(t => t.id !== id);
  renderKanbanBoard();
  showToast("danger", "Task deleted.");
};

// Add new Task
window.addNewKanbanTask = () => {
  const title = prompt("Enter task title:");
  if (!title) return;
  const desc = prompt("Enter task description:");
  
  AppState.tasks.push({
    id: `task-${Date.now()}`,
    title: title,
    desc: desc || "",
    status: "todo"
  });
  
  renderKanbanBoard();
  showToast("success", "Task added successfully.");
};

// Help accordion trigger binds
function bindHelpEvents() {
  const faqItems = document.querySelectorAll(".faq-accordion .faq-item");
  faqItems.forEach(item => {
    const btn = item.querySelector(".faq-question-btn");
    btn.addEventListener("click", () => {
      // Toggle current FAQ
      const isActive = item.classList.contains("active");
      faqItems.forEach(i => i.classList.remove("active"));
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

window.submitSupportTicket = (e) => {
  e.preventDefault();
  showToast("success", "Support ticket opened successfully. Reference: #SR-8921");
  switchView("home");
};

// Doubts board post
function bindDoubtsEvents() {
  const input = document.getElementById("doubt-query-input");
  const btn = document.getElementById("post-doubt-btn");
  const board = document.getElementById("doubts-list-board");

  btn.addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) return;

    const doubtNode = document.createElement("div");
    doubtNode.className = "card doubt-card animate-slide";
    doubtNode.innerHTML = `
      <div class="doubt-header">
        <span class="doubt-author">${AppState.user.name}</span>
        <span>Just now • Science</span>
      </div>
      <p class="doubt-body">${text}</p>
      <div style="font-size:0.75rem;color:var(--text-secondary);font-style:italic;">Awaiting teacher feedback...</div>
    `;

    board.insertBefore(doubtNode, board.firstChild);
    input.value = "";
    showToast("success", "Question posted to Science Discussion boards.");
  });
}

// Tests start pop-up
window.openInteractiveTest = (testName) => {
  const start = confirm(`Would you like to start the virtual session for ${testName}? This is a time-bound assessment.`);
  if (!start) return;

  const panel = document.getElementById("main-content-panel");
  panel.innerHTML = `
    <div class="card test-session-card animate-slide" style="max-width:600px;margin: 0 auto;padding:30px;">
      <h2 style="font-size:1.4rem;font-weight:700;margin-bottom:6px;">${testName}</h2>
      <p style="color:var(--text-secondary);font-size:0.8rem;margin-bottom:20px;">Question 1 of 1: Calculate electrostatic force parameters.</p>
      
      <div class="game-quest-box" style="margin-bottom:20px;">
        <p style="font-size:1.05rem;font-weight:600;">Two charges 2μC and 3μC are separated by 3 meters in vacuum. Calculate Coulombic repulsion force force vectors?</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
        <label style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid var(--border-light);border-radius:var(--radius-sm);cursor:pointer;"><input type="radio" name="test-q" value="a"> 6.0 x 10^-3 N</label>
        <label style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid var(--border-light);border-radius:var(--radius-sm);cursor:pointer;"><input type="radio" name="test-q" value="b"> 5.4 x 10^-3 N</label>
        <label style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid var(--border-light);border-radius:var(--radius-sm);cursor:pointer;"><input type="radio" name="test-q" value="c"> 6.2 x 10^-3 N</label>
      </div>

      <button class="btn btn-login" onclick="submitAssessmentTest()">Submit Answers</button>
    </div>
  `;
};

window.submitAssessmentTest = () => {
  showToast("success", "Assessment answers transmitted securely. Scorecards released shortly.");
  switchView("home");
};

window.startPracticeQuiz = (subject) => {
  showToast("info", `Practice sheets loaded for ${subject}`);
  const panel = document.getElementById("main-content-panel");
  panel.innerHTML = `
    <div class="card test-session-card animate-slide" style="max-width:600px;margin: 0 auto;padding:30px;">
      <h2 style="font-size:1.4rem;font-weight:700;margin-bottom:6px;">${subject} Practice Worksheet</h2>
      <p style="color:var(--text-secondary);font-size:0.8rem;margin-bottom:20px;">Question 1 of 1: Practice drills.</p>
      
      <div class="game-quest-box" style="margin-bottom:20px;">
        <p style="font-size:1.05rem;font-weight:600;">Identify correct formulas or terminology related to ${subject} fundamentals?</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
        <label style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid var(--border-light);border-radius:var(--radius-sm);cursor:pointer;"><input type="radio" name="test-q" value="a"> Formula Option A</label>
        <label style="display:flex;align-items:center;gap:10px;padding:12px;border:1px solid var(--border-light);border-radius:var(--radius-sm);cursor:pointer;"><input type="radio" name="test-q" value="b"> Formula Option B</label>
      </div>

      <button class="btn btn-login" onclick="submitPracticeWorksheet()">Submit Sheet</button>
    </div>
  `;
};

window.submitPracticeWorksheet = () => {
  AppState.user.points += 20;
  updateStudentUI();
  showToast("success", "Practice module complete! +20 Achievement points awarded.");
  switchView("home");
};

// =========================================================================
// 8. INNOXEL AI CHAT ASSISTANT PANEL
// =========================================================================
function initAIAssistant() {
  const trigger = document.getElementById("ai-trigger-btn");
  const drawer = document.getElementById("ai-chat-drawer");
  const closeBtn = document.getElementById("ai-close-btn");
  const chatMessages = document.getElementById("ai-chat-messages");
  const quickOpts = document.querySelectorAll(".ai-quick-options .quick-opt-btn");

  trigger.addEventListener("click", () => {
    drawer.classList.toggle("hide");
    // Scroll chat to bottom when opening
    chatMessages.scrollTop = chatMessages.scrollHeight;
  });

  closeBtn.addEventListener("click", () => {
    drawer.classList.add("hide");
  });

  quickOpts.forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-action");
      const userText = btn.innerText;
      
      // Append user bubble
      appendMessage("user", userText);
      
      // Show simulated typing status
      appendTypingIndicator();
      
      setTimeout(() => {
        removeTypingIndicator();
        let reply = getBotReply(action);
        appendMessage("bot", reply);
      }, 1200);
    });
  });

  function appendMessage(sender, text) {
    const msg = document.createElement("div");
    msg.className = `chat-message ${sender} animate-slide`;
    msg.innerHTML = `<div class="message-bubble">${text}</div>`;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function appendTypingIndicator() {
    const indicator = document.createElement("div");
    indicator.className = "chat-message bot typing-indicator-bubble";
    indicator.id = "ai-typing-indicator";
    indicator.innerHTML = `
      <div class="message-bubble">
        <div class="typing-dots">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    chatMessages.appendChild(indicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function removeTypingIndicator() {
    const el = document.getElementById("ai-typing-indicator");
    if (el) el.remove();
  }

  function getBotReply(action) {
    switch (action) {
      case "exam":
        return `📅 <strong>Exam Schedule:</strong><br>The Term-End examination starts from <strong>July 1st, 2026</strong>. Practical experiments reports must be completed and submitted to corresponding lab divisions before June 25th.`;
      case "homework":
        return `📝 <strong>Homework status:</strong><br>You have <strong>2 pending assignments</strong>:<br>1. Maths integration limits sheet.<br>2. Lab reports writeup for Physics Solenoids. Check these details under the main "Today Diary" dashboard panel.`;
      case "leave_status":
        const lastLeave = AppState.leaves[AppState.leaves.length - 1];
        return `📬 <strong>Leave Status:</strong><br>Your latest leave request from <strong>${lastLeave.from} to ${lastLeave.to}</strong> is currently flagged as: <strong>"${lastLeave.status}"</strong>.`;
      case "grades":
        return `📈 <strong>Grade report:</strong><br>Your current GPA is <strong>9.25/10.00</strong>. You are currently ranked <strong>#4</strong> in Class 12-A Alpha division. Keep up the good work!`;
      case "contact":
        return `📧 <strong>Contact Class Teacher:</strong><br>Your class teacher coordinator is <strong>Dr. Catherine Halsey</strong>.<br>Email: <code>halsey.c@innoxel.edu</code><br>Phone: +1 (555) 902-8821.`;
      default:
        return "Support request logged. Tutors will reply to your registered email.";
    }
  }
}

// =========================================================================
// 9. TOAST NOTIFICATION UTILITIES
// =========================================================================
function showToast(type, message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let iconSvg = "";
  if (type === "success") {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="toast-icon"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
  } else if (type === "danger") {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="toast-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
  } else {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="toast-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
  }

  toast.innerHTML = `
    ${iconSvg}
    <span class="toast-msg">${message}</span>
  `;

  container.appendChild(toast);

  // Remove toast automatically
  setTimeout(() => {
    toast.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-10px)";
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3000);
}

// =========================================================================
// 10. MOBILE VIEWS ADJUSTMENTS FOR SIDEBAR & PROFILE PANEL
// =========================================================================
// Add helper toggles to DOM for mobile users
(function initMobileToggles() {
  // Wait for DOM to write toggles
  window.addEventListener("load", () => {
    const header = document.querySelector(".dashboard-header");
    if (!header) return;

    // Create Hamburger Menu for Left Sidebar
    const menuBtn = document.createElement("button");
    menuBtn.className = "mobile-menu-toggle-btn";
    menuBtn.style.cssText = `
      display: none;
      color: var(--text-secondary);
      padding: 6px;
      border-radius: var(--radius-sm);
      margin-right: -8px;
    `;
    menuBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:24px;height:24px;">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    `;
    
    // Insert hamburger as first child in header-left
    const headerLeft = header.querySelector(".header-left");
    if (headerLeft) {
      headerLeft.insertBefore(menuBtn, headerLeft.firstChild);
    }

    // Toggle Left Sidebar
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const sidebar = document.getElementById("dashboard-sidebar");
      sidebar.classList.toggle("mobile-open");
      
      // Close right profile sidebar if open
      document.getElementById("profile-sidebar").classList.remove("mobile-open");
    });

    // Toggle Right Profile Panel
    const profileTrigger = document.getElementById("profile-menu-trigger");
    const profileSidebar = document.getElementById("profile-sidebar");
    
    // In mobile, prevent dropdown, toggle sidebar instead
    const handleProfileMobile = (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation();
        profileSidebar.classList.add("mobile-open");
        // Close left sidebar if open
        document.getElementById("dashboard-sidebar").classList.remove("mobile-open");
      }
    };
    
    profileTrigger.addEventListener("touchstart", handleProfileMobile);
    profileTrigger.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        handleProfileMobile(e);
      }
    });

    // Close buttons
    document.getElementById("profile-close-btn").addEventListener("click", () => {
      profileSidebar.classList.remove("mobile-open");
    });

    // Close overlays when clicking main content
    document.getElementById("main-content-panel").addEventListener("click", () => {
      document.getElementById("dashboard-sidebar").classList.remove("mobile-open");
      profileSidebar.classList.remove("mobile-open");
    });

    // Style adjustments for hamburger
    const responsiveStyle = document.createElement("style");
    responsiveStyle.innerHTML = `
      @media (max-width: 768px) {
        .mobile-menu-toggle-btn { display: inline-flex !important; }
      }
    `;
    document.head.appendChild(responsiveStyle);
  });
})();

// =========================================================================
// 11. TODAY DIARY HOMEWORK MODALS INTERACTIVITY
// =========================================================================
window.openHomeworkModal = function(subjectId) {
  const s = AppState.subjectsData.find(x => x.id === subjectId);
  if (!s) return;

  const modalBody = document.getElementById("homework-modal-body");
  if (!modalBody) return;

  let btnHTML = "";
  if (s.status === "completed") {
    btnHTML = `<button class="btn btn-login" style="background:var(--success);cursor:not-allowed;box-shadow:none;" disabled>Task Completed</button>`;
  } else {
    btnHTML = `<button class="btn btn-login" onclick="window.markHomeworkComplete('${s.id}')">Mark As Complete</button>`;
  }

  modalBody.innerHTML = `
    <h2 style="font-size:1.4rem;font-weight:700;margin-bottom:4px;color:var(--primary);">${s.name}</h2>
    <p style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:20px;">Taught by <strong>${s.teacher}</strong></p>
    
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;font-size:0.8rem;">
      <div style="background:var(--bg-main);padding:10px;border-radius:var(--radius-sm);">
        <span style="display:block;color:var(--text-secondary);font-weight:500;">Date Assigned</span>
        <strong>${s.assignedDate}</strong>
      </div>
      <div style="background:var(--bg-main);padding:10px;border-radius:var(--radius-sm);">
        <span style="display:block;color:var(--text-secondary);font-weight:500;">Submission Date</span>
        <strong>${s.submissionDate}</strong>
      </div>
      <div style="background:var(--bg-main);padding:10px;border-radius:var(--radius-sm);">
        <span style="display:block;color:var(--text-secondary);font-weight:500;">Estimated Time</span>
        <strong>${s.estTime}</strong>
      </div>
      <div style="background:var(--bg-main);padding:10px;border-radius:var(--radius-sm);">
        <span style="display:block;color:var(--text-secondary);font-weight:500;">Difficulty Level</span>
        <strong style="color:${s.difficulty === 'Hard' ? 'var(--danger)' : 'var(--primary)'}">${s.difficulty}</strong>
      </div>
    </div>

    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:6px;">Homework Description</h4>
      <p style="font-size:0.85rem;color:var(--text-primary);line-height:1.4;">${s.desc}</p>
    </div>

    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:6px;">Reference Materials</h4>
      <ul style="list-style:none;padding-left:0;font-size:0.8rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:6px;">
        ${s.refMaterials.map(m => `<li>📖 ${m}</li>`).join('')}
      </ul>
    </div>

    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:6px;">Attached Study Files</h4>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        ${s.files.map(f => `
          <button class="btn btn-secondary" style="padding:6px 12px;font-size:0.75rem;width:auto;" onclick="showToast('success', '${f} downloaded successfully.')">
            📥 ${f}
          </button>
        `).join('')}
      </div>
    </div>

    <div style="margin-bottom:24px;">
      <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:6px;">Important Teacher Notes</h4>
      <p style="font-size:0.8rem;color:var(--text-secondary);background-color:rgba(245,158,11,0.05);border-left:3px solid var(--warning);padding:10px;border-radius:var(--radius-sm);">${s.notes}</p>
    </div>

    <div style="margin-bottom:24px;">
      <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:4px;">
        <span>Progress</span>
        <strong>${s.completion}%</strong>
      </div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" style="width: ${s.completion}%;"></div>
      </div>
    </div>

    ${btnHTML}
  `;

  document.getElementById("homework-modal").classList.remove("hide");
};

window.closeHomeworkModal = function() {
  document.getElementById("homework-modal").classList.add("hide");
};

window.markHomeworkComplete = function(subjectId) {
  const s = AppState.subjectsData.find(x => x.id === subjectId);
  if (!s) return;

  s.status = "completed";
  s.completion = 100;
  
  // Award points
  AppState.user.points += 50;
  updateStudentUI();

  showToast("success", "Homework marked complete! +50 Points awarded.");
  window.closeHomeworkModal();
  
  // Re-render diary view to reflect updates
  if (AppState.activeView === "home") {
    switchView("home");
  }
};

// =========================================================================
// 12. ATTENDANCE INTERACTIVE CALENDAR & DRAWERS
// =========================================================================
function getAttendanceStatus(day, month, year) {
  const date = new Date(year, month, day);
  const dayOfWeek = date.getDay(); // 0 is Sunday, 6 is Saturday
  
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    return "holiday";
  }
  
  // June 2026 custom academic schedules
  if (year === 2026 && month === 5) {
    if (day === 10) return "exam";
    if (day === 12) return "present";
    if (day === 15) return "absent";
    if (day === 18) return "exam";
    if (day === 24) return "exam";
  }
  
  // Seed other dates
  const seed = (day * 3 + month * 7 + year * 5) % 100;
  if (seed < 8) return "absent";
  if (seed < 20) return "exam";
  
  return "present";
}

window.renderInteractiveCalendar = function(month, year) {
  const container = document.getElementById("large-calendar-grid-container");
  const titleDisplay = document.getElementById("calendar-title-display");
  if (!container || !titleDisplay) return;

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  titleDisplay.innerText = `${months[month]} ${year}`;

  container.innerHTML = "";

  // Render Day Names headers
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  dayNames.forEach(d => {
    const header = document.createElement("div");
    header.className = "day-name";
    header.innerText = d;
    container.appendChild(header);
  });

  // Calculate start offset day and total days
  // JS Date uses 0 for Sunday, 1 for Monday... 6 for Saturday
  // We want: 0 for Monday, 6 for Sunday
  const firstDayIndex = new Date(year, month, 1).getDay();
  let startOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Render empty padding cells
  for (let i = 0; i < startOffset; i++) {
    const pad = document.createElement("div");
    pad.className = "large-day-cell other-month";
    pad.innerHTML = `<span class="large-day-num"></span>`;
    container.appendChild(pad);
  }

  // Render day cells
  for (let d = 1; d <= daysInMonth; d++) {
    const status = getAttendanceStatus(d, month, year);
    const cell = document.createElement("div");
    cell.className = `large-day-cell ${status}`;
    
    // Check if today is selected to give highlight
    const isToday = d === 9 && month === 5 && year === 2026;
    if (isToday) {
      cell.style.border = "2px solid var(--primary)";
    }

    let statusLabel = "";
    if (status === "present") statusLabel = "PR";
    else if (status === "absent") statusLabel = "AB";
    else if (status === "holiday") statusLabel = "WE";
    else if (status === "exam") statusLabel = "EX";

    cell.innerHTML = `
      <span class="large-day-num">${d}</span>
      <span class="large-day-label">${statusLabel}</span>
    `;

    cell.onclick = () => window.openAttendanceDrawer(d, month, year);
    container.appendChild(cell);
  }
};

window.openAttendanceDrawer = function(day, month, year) {
  const drawerBody = document.getElementById("attendance-drawer-body");
  if (!drawerBody) return;

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dateStr = `${months[month]} ${day}, ${year}`;
  
  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dayName = daysOfWeek[new Date(year, month, day).getDay()];

  const status = getAttendanceStatus(day, month, year);
  
  let statusTitle = "";
  let statusColor = "";
  let checkin = "08:15 AM";
  let checkout = "02:45 PM";
  let remark = "";
  let tutorRemark = "";

  if (status === "present") {
    statusTitle = "Present (Full Day)";
    statusColor = "var(--success)";
    remark = "Attended all periods on time.";
    tutorRemark = "Alexander was active and punctual during Physics discussions.";
  } else if (status === "absent") {
    statusTitle = "Absent";
    statusColor = "var(--danger)";
    checkin = "—";
    checkout = "—";
    remark = "No leave application registered.";
    tutorRemark = "Absent without formal parent approval logs.";
  } else if (status === "holiday") {
    statusTitle = "Weekend / Academic Off";
    statusColor = "var(--text-secondary)";
    checkin = "—";
    checkout = "—";
    remark = "Weekly scheduled holiday.";
    tutorRemark = "No academic sessions conducted.";
  } else if (status === "exam") {
    statusTitle = "Exam / Assessment Session";
    statusColor = "var(--primary)";
    remark = "Attended Calculus / Solenoids assessment loops.";
    tutorRemark = "Completed mid-term worksheets. Paper submitted successfully.";
  }

  drawerBody.innerHTML = `
    <h2 style="font-size:1.4rem;font-weight:700;margin-bottom:4px;color:var(--primary);">${statusTitle}</h2>
    <p style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:24px;">${dateStr} • ${dayName}</p>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;font-size:0.85rem;">
      <div style="background:var(--bg-main);padding:12px;border-radius:var(--radius-sm);">
        <span style="display:block;color:var(--text-secondary);font-weight:500;">Check-In Time</span>
        <strong>${checkin}</strong>
      </div>
      <div style="background:var(--bg-main);padding:12px;border-radius:var(--radius-sm);">
        <span style="display:block;color:var(--text-secondary);font-weight:500;">Check-Out Time</span>
        <strong>${checkout}</strong>
      </div>
    </div>

    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:4px;">Check-In Remarks</h4>
      <p style="font-size:0.85rem;color:var(--text-primary);line-height:1.4;">${remark}</p>
    </div>

    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:4px;">Teacher / Tutor Remarks</h4>
      <p style="font-size:0.85rem;color:var(--text-secondary);line-height:1.4;font-style:italic;">"${tutorRemark}"</p>
    </div>

    <div style="margin-bottom:20px;">
      <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:4px;">Academic Notes</h4>
      <p style="font-size:0.8rem;color:var(--text-secondary);background-color:rgba(37,99,235,0.04);padding:10px;border-radius:var(--radius-sm);border-left:3px solid var(--primary);">Standard calendar day rules apply. For modifications, please contact support desks.</p>
    </div>
  `;

  document.getElementById("attendance-drawer").classList.remove("hide");
};

window.closeAttendanceDrawer = function() {
  document.getElementById("attendance-drawer").classList.add("hide");
};

function bindAttendanceEvents() {
  // Bind close button
  const drawerClose = document.getElementById("attendance-drawer-close");
  if (drawerClose) {
    drawerClose.onclick = () => window.closeAttendanceDrawer();
  }

  const prevBtn = document.getElementById("cal-prev-btn");
  const nextBtn = document.getElementById("cal-next-btn");
  const monthSelect = document.getElementById("calendar-month-select");
  const yearSelect = document.getElementById("calendar-year-select");

  if (!prevBtn || !nextBtn || !monthSelect || !yearSelect) return;

  const updateControls = () => {
    monthSelect.value = AppState.selectedCalendarMonth;
    yearSelect.value = AppState.selectedCalendarYear;
    window.renderInteractiveCalendar(AppState.selectedCalendarMonth, AppState.selectedCalendarYear);
  };

  prevBtn.addEventListener("click", () => {
    AppState.selectedCalendarMonth--;
    if (AppState.selectedCalendarMonth < 0) {
      AppState.selectedCalendarMonth = 11;
      AppState.selectedCalendarYear--;
      if (AppState.selectedCalendarYear < 2025) AppState.selectedCalendarYear = 2025;
    }
    updateControls();
  });

  nextBtn.addEventListener("click", () => {
    AppState.selectedCalendarMonth++;
    if (AppState.selectedCalendarMonth > 11) {
      AppState.selectedCalendarMonth = 0;
      AppState.selectedCalendarYear++;
      if (AppState.selectedCalendarYear > 2027) AppState.selectedCalendarYear = 2027;
    }
    updateControls();
  });

  monthSelect.addEventListener("change", () => {
    AppState.selectedCalendarMonth = parseInt(monthSelect.value);
    updateControls();
  });

  yearSelect.addEventListener("change", () => {
    AppState.selectedCalendarYear = parseInt(yearSelect.value);
    updateControls();
  });

  // Render first time
  window.renderInteractiveCalendar(AppState.selectedCalendarMonth, AppState.selectedCalendarYear);
}

// =========================================================================
// HELP CENTER SECTION HANDLER
// =========================================================================
window.showHelpSection = function(section) {
  const messages = {
    doubt: 'Type your doubt in the ticket form below and select your subject teacher.',
    contact: 'Select a teacher and compose your message in the ticket form.',
    academic: 'Raise your academic concern in the ticket form. It will go to your coordinator.',
    technical: 'Describe the technical issue. Our team responds within 4 hours.',
    feedback: 'Your faculty feedback helps improve teaching quality.',
    complaint: 'Serious complaints are handled confidentially by school management.',
  };
  showToast('info', messages[section] || 'Support section opened.');
};

window.markTaskDone = function(btn) {
  const card = btn.closest('.task-item, .kanban-card, div[style]');
  if (card) card.style.opacity = '0.5';
  showToast('success', 'Task marked as done! +10 XP earned.');
};

// =========================================================================
// FEE MANAGEMENT & FINANCIAL DASHBOARD
// =========================================================================
function getFeesHTML() {
  return `
    <div class="fees-view">
      <div class="page-header">
        <div class="page-title-group">
          <h1>💼 Fee Management & Financial Dashboard</h1>
          <p>Track payments, dues, receipts and financial history in one place.</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;">
          <button class="btn btn-login" style="padding:11px 18px;font-size:0.85rem;" onclick="showToast('info','Redirecting to Payment Gateway...')">💳 Pay Dues Now</button>
        </div>
      </div>

      <!-- Financial Health Score & Quick Stats -->
      <div class="card" style="margin-bottom: 24px; display: flex; align-items: center; justify-content: space-between; padding: 20px 30px; background: linear-gradient(135deg, rgba(37,99,235,0.05) 0%, rgba(168,85,247,0.05) 100%);">
        <div style="display:flex;align-items:center;gap:20px;">
          <div style="width: 70px; height: 70px; border-radius: 50%; background: var(--success); display: flex; align-items: center; justify-content: center; font-size: 2rem; color: white; box-shadow: 0 4px 15px rgba(34,197,94,0.3);">
            Excellent
          </div>
          <div>
            <h2 style="margin: 0; font-size: 1.5rem; color: var(--text-primary);">Financial Health Score</h2>
            <p style="margin: 4px 0 0 0; color: var(--text-secondary); font-size: 0.9rem;">Your account is in excellent standing with no overdue penalties.</p>
          </div>
        </div>
        <div style="display:flex;gap:30px;">
           <div style="text-align:right;">
             <div style="font-size:0.8rem;color:var(--text-secondary);text-transform:uppercase;font-weight:700;">Timely Payments</div>
             <div style="font-size:1.5rem;font-weight:800;color:var(--primary);font-family:'Outfit',sans-serif;">100%</div>
           </div>
           <div style="text-align:right;">
             <div style="font-size:0.8rem;color:var(--text-secondary);text-transform:uppercase;font-weight:700;">Overdue Status</div>
             <div style="font-size:1.5rem;font-weight:800;color:var(--success);font-family:'Outfit',sans-serif;">Clear</div>
           </div>
        </div>
      </div>

      <!-- Overview Cards -->
      <div class="lib-overview-grid" style="margin-bottom: 24px;">
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(37,99,235,0.1);">💰</div><div class="lib-stat-info"><div class="lib-stat-num" id="fee-total">$12,500</div><div class="lib-stat-lbl">Total Annual Fee</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(34,197,94,0.1);">✅</div><div class="lib-stat-info"><div class="lib-stat-num" id="fee-paid">$8,000</div><div class="lib-stat-lbl">Amount Paid</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(245,158,11,0.1);">⏳</div><div class="lib-stat-info"><div class="lib-stat-num" id="fee-pending">$4,500</div><div class="lib-stat-lbl">Pending Amount</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(239,68,68,0.1);">📅</div><div class="lib-stat-info"><div class="lib-stat-num" id="fee-upcoming">$1,500</div><div class="lib-stat-lbl">Upcoming Due</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(168,85,247,0.1);">🎓</div><div class="lib-stat-info"><div class="lib-stat-num" id="fee-scholarship">$2,000</div><div class="lib-stat-lbl">Scholarship</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(239,68,68,0.1);">⚠️</div><div class="lib-stat-info"><div class="lib-stat-num" id="fee-late">$0</div><div class="lib-stat-lbl">Late Fee</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(6,182,212,0.1);">🚌</div><div class="lib-stat-info"><div class="lib-stat-num" id="fee-transport">Clear</div><div class="lib-stat-lbl">Transport Fee Status</div></div></div>
        <div class="lib-stat-card"><div class="lib-stat-icon" style="background:rgba(34,197,94,0.1);">💳</div><div class="lib-stat-info"><div class="lib-stat-num" id="fee-status">Active</div><div class="lib-stat-lbl">Current Payment Status</div></div></div>
      </div>

      <div style="display:grid;grid-template-columns: 2fr 1fr; gap:20px; margin-bottom: 24px;">
        
        <!-- Fee Breakdown Table -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
            <h3 class="section-title" style="margin:0;">📊 Complete Fee Breakdown</h3>
            <button style="padding:6px 12px;background:var(--bg-main);border:1px solid var(--border-light);border-radius:var(--radius-sm);cursor:pointer;">Download Statement</button>
          </div>
          <div style="overflow-x:auto;">
            <table class="grades-table" style="width:100%;text-align:left;">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Total Amount</th>
                  <th>Paid</th>
                  <th>Remaining</th>
                  <th>Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Tuition Fee</strong></td>
                  <td>$8,000</td>
                  <td>$5,000</td>
                  <td>$3,000</td>
                  <td>Quarterly</td>
                  <td><span class="grade-badge b" style="background:rgba(245,158,11,0.1);color:var(--warning);">Partially Paid</span></td>
                </tr>
                <tr>
                  <td><strong>Admission Fee</strong></td>
                  <td>$1,000</td>
                  <td>$1,000</td>
                  <td>$0</td>
                  <td>Jan 15, 2026</td>
                  <td><span class="grade-badge a" style="background:rgba(34,197,94,0.1);color:var(--success);">Paid</span></td>
                </tr>
                <tr>
                  <td><strong>Library Fee</strong></td>
                  <td>$500</td>
                  <td>$500</td>
                  <td>$0</td>
                  <td>Mar 01, 2026</td>
                  <td><span class="grade-badge a" style="background:rgba(34,197,94,0.1);color:var(--success);">Paid</span></td>
                </tr>
                <tr>
                  <td><strong>Laboratory Fee</strong></td>
                  <td>$800</td>
                  <td>$800</td>
                  <td>$0</td>
                  <td>Mar 01, 2026</td>
                  <td><span class="grade-badge a" style="background:rgba(34,197,94,0.1);color:var(--success);">Paid</span></td>
                </tr>
                <tr>
                  <td><strong>Transport / Bus Fee</strong></td>
                  <td>$1,200</td>
                  <td>$400</td>
                  <td>$800</td>
                  <td>Monthly</td>
                  <td><span class="grade-badge b" style="background:rgba(245,158,11,0.1);color:var(--warning);">Partially Paid</span></td>
                </tr>
                <tr>
                  <td><strong>Sports Fee</strong></td>
                  <td>$300</td>
                  <td>$300</td>
                  <td>$0</td>
                  <td>Feb 15, 2026</td>
                  <td><span class="grade-badge a" style="background:rgba(34,197,94,0.1);color:var(--success);">Paid</span></td>
                </tr>
                <tr>
                  <td><strong>Activity & Digital Fee</strong></td>
                  <td>$700</td>
                  <td>$0</td>
                  <td>$700</td>
                  <td>Oct 10, 2026</td>
                  <td><span class="grade-badge c" style="background:rgba(239,68,68,0.1);color:var(--danger);">Pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Upcoming Dues / Timeline -->
        <div class="card" style="display:flex;flex-direction:column;gap:15px;">
          <h3 class="section-title" style="margin:0;">📅 Upcoming Dues</h3>
          
          <div style="padding:15px; border-radius:var(--radius-md); border:1px solid rgba(239,68,68,0.2); background:rgba(239,68,68,0.03); border-left:4px solid var(--danger);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-weight:700;font-size:0.95rem;">Tuition Fee (Q3)</span>
              <span style="font-size:1.1rem;font-weight:800;color:var(--danger);">$1,500</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-secondary);display:flex;justify-content:space-between;">
              <span>Due: Sep 15, 2026</span>
              <span style="color:var(--danger);font-weight:700;">14 Days Remaining</span>
            </div>
            <div style="margin-top:10px;">
              <button class="btn btn-login" style="padding:6px 12px;font-size:0.8rem;width:100%;" onclick="showToast('info','Opening secure gateway...')">Pay Now</button>
            </div>
          </div>

          <div style="padding:15px; border-radius:var(--radius-md); border:1px solid rgba(245,158,11,0.2); background:rgba(245,158,11,0.03); border-left:4px solid var(--warning);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-weight:700;font-size:0.95rem;">Transport Fee (Sep)</span>
              <span style="font-size:1.1rem;font-weight:800;color:var(--warning);">$100</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-secondary);display:flex;justify-content:space-between;">
              <span>Due: Sep 30, 2026</span>
              <span>29 Days Remaining</span>
            </div>
          </div>

          <h3 class="section-title" style="margin-top:10px;margin-bottom:0;">📌 Penalty & Late Fees</h3>
          <div style="padding:12px; background:rgba(34,197,94,0.05); border-radius:var(--radius-sm); border:1px solid rgba(34,197,94,0.15); display:flex; align-items:center; gap:10px;">
            <div style="font-size:1.5rem;">🎉</div>
            <div>
              <div style="font-weight:700;font-size:0.9rem;color:var(--success);">No Active Penalties</div>
              <div style="font-size:0.8rem;color:var(--text-secondary);">You have consistently paid on time.</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Payment History & Receipts -->
      <div class="card" style="margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <h3 class="section-title" style="margin:0;">🧾 Payment History & Digital Receipts</h3>
          <input type="text" placeholder="Search Transaction ID or Category..." style="padding:8px 12px;border:1px solid var(--border-light);border-radius:var(--radius-sm);width:250px;background:var(--bg-main);">
        </div>
        
        <table class="grades-table" style="width:100%;text-align:left;">
          <thead>
            <tr>
              <th>Date</th>
              <th>Transaction ID</th>
              <th>Category</th>
              <th>Method</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Aug 01, 2026</td>
              <td style="font-family:monospace;color:var(--text-secondary);">TXN-20260801-992</td>
              <td>Transport Fee (Aug)</td>
              <td>UPI</td>
              <td><strong>$100</strong></td>
              <td><span class="grade-badge a" style="background:rgba(34,197,94,0.1);color:var(--success);">Successful</span></td>
              <td><button style="padding:4px 8px;background:transparent;border:1px solid var(--border-light);border-radius:4px;cursor:pointer;font-size:0.8rem;" onclick="showToast('success','Downloading PDF receipt...')">📄 Receipt</button></td>
            </tr>
            <tr>
              <td>Jun 15, 2026</td>
              <td style="font-family:monospace;color:var(--text-secondary);">TXN-20260615-441</td>
              <td>Tuition Fee (Q2)</td>
              <td>Credit Card</td>
              <td><strong>$1,500</strong></td>
              <td><span class="grade-badge a" style="background:rgba(34,197,94,0.1);color:var(--success);">Successful</span></td>
              <td><button style="padding:4px 8px;background:transparent;border:1px solid var(--border-light);border-radius:4px;cursor:pointer;font-size:0.8rem;" onclick="showToast('success','Downloading PDF receipt...')">📄 Receipt</button></td>
            </tr>
            <tr>
              <td>Mar 10, 2026</td>
              <td style="font-family:monospace;color:var(--text-secondary);">TXN-20260310-882</td>
              <td>Tuition Fee (Q1) & Lab</td>
              <td>Net Banking</td>
              <td><strong>$2,300</strong></td>
              <td><span class="grade-badge a" style="background:rgba(34,197,94,0.1);color:var(--success);">Successful</span></td>
              <td><button style="padding:4px 8px;background:transparent;border:1px solid var(--border-light);border-radius:4px;cursor:pointer;font-size:0.8rem;" onclick="showToast('success','Downloading PDF receipt...')">📄 Receipt</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="display:grid;grid-template-columns: 1fr 1fr 1fr; gap:20px; margin-bottom:24px;">
        <!-- Scholarship & Concession -->
        <div class="card">
          <h3 class="section-title">🎓 Scholarship & Concession</h3>
          <div style="background:rgba(59,130,246,0.05);padding:15px;border-radius:var(--radius-md);border:1px solid rgba(59,130,246,0.2);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span style="font-weight:700;color:var(--primary);">Merit Scholarship 2026</span>
              <span style="background:var(--primary);color:white;padding:2px 8px;border-radius:99px;font-size:0.7rem;">Active</span>
            </div>
            <div style="font-size:2rem;font-weight:800;color:var(--text-primary);font-family:'Outfit',sans-serif;">$2,000</div>
            <div style="font-size:0.8rem;color:var(--text-secondary);margin-top:5px;">Approved amount for the current academic year based on previous term excellence.</div>
          </div>
        </div>

        <!-- Transport Fee Tracking -->
        <div class="card">
          <h3 class="section-title">🚌 Transport Details</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border-light);padding-bottom:5px;">
              <span style="color:var(--text-secondary);font-size:0.85rem;">Route Name</span>
              <span style="font-weight:600;font-size:0.85rem;">Route 4A (City Center)</span>
            </div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border-light);padding-bottom:5px;">
              <span style="color:var(--text-secondary);font-size:0.85rem;">Bus Number</span>
              <span style="font-weight:600;font-size:0.85rem;">DL-01-AB-1234</span>
            </div>
            <div style="display:flex;justify-content:space-between;border-bottom:1px solid var(--border-light);padding-bottom:5px;">
              <span style="color:var(--text-secondary);font-size:0.85rem;">Driver Details</span>
              <span style="font-weight:600;font-size:0.85rem;">John Doe (+1 234 567)</span>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <span style="color:var(--text-secondary);font-size:0.85rem;">Monthly Fee</span>
              <span style="font-weight:600;font-size:0.85rem;color:var(--primary);">$100 / month</span>
            </div>
          </div>
        </div>

        <!-- Payment Methods & Help -->
        <div class="card">
          <h3 class="section-title">💳 Supported Methods</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:15px;">
            <span style="padding:6px 12px;background:var(--bg-main);border:1px solid var(--border-light);border-radius:4px;font-size:0.8rem;font-weight:600;">UPI</span>
            <span style="padding:6px 12px;background:var(--bg-main);border:1px solid var(--border-light);border-radius:4px;font-size:0.8rem;font-weight:600;">Credit Card</span>
            <span style="padding:6px 12px;background:var(--bg-main);border:1px solid var(--border-light);border-radius:4px;font-size:0.8rem;font-weight:600;">Net Banking</span>
            <span style="padding:6px 12px;background:var(--bg-main);border:1px solid var(--border-light);border-radius:4px;font-size:0.8rem;font-weight:600;">Wallet</span>
          </div>
          <div style="background:rgba(245,158,11,0.05);border:1px solid rgba(245,158,11,0.2);padding:10px;border-radius:var(--radius-sm);font-size:0.8rem;color:var(--text-secondary);">
            <strong style="color:var(--warning);">Note:</strong> Bank transfer clearances may take up to 48 hours to reflect in the dashboard. For immediate clearance, use UPI or Cards.
          </div>
        </div>
      </div>
      
      <!-- Administration Notes -->
      <div class="card" style="background:var(--bg-main);">
        <h3 class="section-title">📢 Administration Notices</h3>
        <ul style="padding-left:20px;margin:0;font-size:0.85rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:8px;">
          <li><strong style="color:var(--text-primary);">Transport Fee Update:</strong> Due to fluctuating fuel costs, transport fees will undergo a 5% revision starting next academic year.</li>
          <li><strong style="color:var(--text-primary);">Q3 Dues:</strong> The deadline for Q3 Tuition fees is Sep 15th. Auto-reminders have been enabled.</li>
          <li><strong style="color:var(--text-primary);">Scholarship Applications:</strong> Forms for the next academic year will open on Nov 1st. Check the scholarship center for updates.</li>
        </ul>
      </div>

    </div>
  `;
}

function bindFeesEvents() {
  // Can add specific charting JS or animations here if needed in the future
  console.log("Fees module events bound.");
}

// =========================================================================
// 25. IIT FOUNDATION ACADEMY CONTROLLER & TEMPLATES
// =========================================================================

// Global trackers for IIT Academy state
window.selectedIITSubject = null;
window.activeIITTopic = null;
window.activeIITQuiz = null;
window.activeIITMock = null;

// Rich topic details database with real curriculum content
const IITTopicDB = {
  maths: {
    "Number Systems": {
      overview: "Classification of numbers, prime/composite properties, divisibility rules, HCF/LCM, and Fermat's Little Theorem.",
      difficulty: "Medium",
      time: "45 mins",
      notes: "Real numbers consist of Rational and Irrational numbers. A key concept is Euclid's Division Lemma: a = bq + r, where 0 <= r < b. Fermat's Little Theorem states: a^(p-1) ≡ 1 (mod p) where p is a prime.",
      formula: "a = bq + r \\quad (0 \\le r < b) \\\\ a^{p-1} \\equiv 1 \\pmod{p}",
      examples: [
        { q: "Find the remainder when 2^100 is divided by 101.", a: "By Fermat's Little Theorem, 2^100 ≡ 1 (mod 101) because 101 is prime. Thus, the remainder is 1." },
        { q: "Find the greatest 4-digit number divisible by 15, 25, and 35.", a: "LCM(15, 25, 35) = 525. Greatest 4-digit number = 9999. 9999 / 525 = 19 remainder 24. Required number = 9999 - 24 = 9975." }
      ],
      tricks: "Use digital root sums to check divisibility by 3 and 9 instantly. Divisibility by 11: difference of sums of alternate digits.",
      mistakes: "Confusing composite numbers with prime numbers (e.g. 91 = 13 * 7 is composite!). Confusing 1 as a prime (1 is neither prime nor composite).",
      questions: [
        { q: "What is the remainder when 3^202 is divided by 101?", options: ["1", "3", "9", "81"], ans: 2, exp: "By Fermat's Little Theorem, 3^100 ≡ 1 (mod 101). So 3^200 ≡ 1. Therefore, 3^202 = 3^200 * 3^2 = 1 * 9 = 9." },
        { q: "Which of the following is a prime number?", options: ["117", "119", "121", "127"], ans: 3, exp: "117 = 9 * 13; 119 = 7 * 17; 121 = 11 * 11. 127 is prime." }
      ]
    },
    "Algebra Basics": {
      overview: "Polynomial identities, factor theorem, roots of equations, expansion, and mathematical simplifications.",
      difficulty: "Hard",
      time: "60 mins",
      notes: "Key identities include (a+b)³ = a³ + b³ + 3ab(a+b) and a³ + b³ + c³ - 3abc = (a+b+c)(a² + b² + c² - ab - bc - ca). If a+b+c = 0, then a³ + b³ + c³ = 3abc.",
      formula: "a^3 + b^3 + c^3 - 3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)",
      examples: [
        { q: "If x + 1/x = 5, find x² + 1/x².", a: "Square both sides: (x + 1/x)² = 25 => x² + 2 + 1/x² = 25 => x² + 1/x² = 23." }
      ],
      tricks: "If x + 1/x = k, then x² + 1/x² = k² - 2 and x³ + 1/x³ = k³ - 3k.",
      mistakes: "Incorrectly writing (a+b)² = a² + b². Don't forget the middle term 2ab!",
      questions: [
        { q: "If x + 1/x = 4, find the value of x^3 + 1/x^3.", options: ["52", "64", "76", "58"], ans: 0, exp: "If x + 1/x = k, then x^3 + 1/x^3 = k^3 - 3k = 4^3 - 3(4) = 64 - 12 = 52." }
      ]
    }
  },
  physics: {
    "Motion": {
      overview: "Kinematics in one and two dimensions, equations of motion under constant acceleration, and graph interpretation.",
      difficulty: "Medium",
      time: "50 mins",
      notes: "Three equations of motion are v = u + at, s = ut + 0.5*a*t², and v² - u² = 2as. For variable acceleration, use integration.",
      formula: "v = u + at \\quad s = ut + \\frac{1}{2}at^2 \\quad v^2 - u^2 = 2as",
      examples: [
        { q: "A body starting from rest accelerates uniformly at 4 m/s² for 5 seconds. Find distance travelled.", a: "u = 0, a = 4, t = 5. s = ut + 0.5*a*t² = 0 + 0.5 * 4 * 25 = 50 meters." }
      ],
      tricks: "Distance in nth second: Sn = u + a/2 * (2n - 1). Check units matching (km/h to m/s: multiply by 5/18).",
      mistakes: "Using equations of motion when acceleration is not constant. Always check if a is constant.",
      questions: [
        { q: "An object is dropped from a height of 80m. How long does it take to reach the ground? (g = 10 m/s²)", options: ["2 seconds", "4 seconds", "6 seconds", "8 seconds"], ans: 1, exp: "s = ut + 0.5*g*t² => 80 = 0 + 0.5 * 10 * t² => 80 = 5t² => t² = 16 => t = 4s." }
      ]
    }
  },
  chemistry: {
    "Atoms": {
      overview: "Atomic structure, subatomic particles, Dalton's atomic theory, Rutherford scattering, and Bohr's model.",
      difficulty: "Medium",
      time: "45 mins",
      notes: "Atoms consist of protons, neutrons, and electrons. Mass number A = Protons + Neutrons. Atomic number Z = Protons. Bohr's shell energy En = -13.6 * Z²/n² eV.",
      formula: "E_n = -13.6 \\times \\frac{Z^2}{n^2} \\text{ eV}",
      examples: [
        { q: "Find the mass number of an atom with 6 protons and 8 neutrons.", a: "Mass number = Protons + Neutrons = 6 + 8 = 14 (Carbon-14)." }
      ],
      tricks: "Number of electrons in shell n is 2n². Valence shell contains maximum 8 electrons (octet rule).",
      mistakes: "Confusing atomic number with mass number. Protons define the element, neutrons define isotopes.",
      questions: [
        { q: "What is the maximum number of electrons that can be accommodated in the M-shell (n = 3)?", options: ["8", "18", "32", "50"], ans: 1, exp: "Max electrons in shell n is 2n². For M-shell, n = 3, so 2 * 3² = 2 * 9 = 18 electrons." }
      ]
    }
  },
  logic: {
    "Coding-Decoding": {
      overview: "Decrypt secret coded words by identifying pattern shifts, alphabet index cycles, or reverse ordering.",
      difficulty: "Easy",
      time: "30 mins",
      notes: "Map letters to numerical positions: A=1, B=2, ..., Z=26. Use EJOTY (5, 10, 15, 20, 25) for quick mapping.",
      formula: "Letter \\to Position \\pmod{26}",
      examples: [
        { q: "If PAPER is coded as QBQFS, code SHEET.", a: "Each letter is shifted by +1. SHEET becomes TIFFU." }
      ],
      tricks: "Write EJOTY on scratch paper: E=5, J=10, O=15, T=20, Y=25. Opposite letter sum is always 27 (e.g., A+Z = 1+26=27).",
      mistakes: "Mixing up left-to-right shifts with right-to-left. Always double check with EJOTY.",
      questions: [
        { q: "If TRUTH is coded as SUVTS, how is FALSE coded?", options: ["GZMTE", "EZKRD", "EAMTD", "GBMTE"], ans: 1, exp: "Each letter is shifted backward by 1 position (shift of -1). F->E, A->Z, L->K, S->R, E->D. So it is EZKRD." }
      ]
    }
  }
};

// Dynamic topic metadata fallback generator to support 100% of topics seamlessly
function getTopicDetails(subjectId, topicName) {
  if (IITTopicDB[subjectId] && IITTopicDB[subjectId][topicName]) {
    return IITTopicDB[subjectId][topicName];
  }
  
  const difficultyLevels = ["Medium", "Hard", "Olympiad"];
  const diff = difficultyLevels[Math.abs(topicName.length) % 3];
  const time = (20 + (topicName.length * 2) % 40) + " mins";
  
  return {
    overview: `Deep dive into advanced concepts of ${topicName} designed specifically for NTSE, Olympiads, and early IIT-JEE foundation preparation.`,
    difficulty: diff,
    time: time,
    notes: `The topic of **${topicName}** involves understanding fundamental concepts and analytical derivations. In competitive examinations, direct formulas are often combined with logical constraints. Always draw clean diagrams and establish algebraic conditions before resolving values.`,
    formula: `\\text{General Equation of } ${topicName} \\implies \\sum_{i=1}^n x_i^2 = \\Gamma_{max} \\\\ \\text{Efficiency } (\\eta) = \\frac{\\text{Actual Output}}{\\text{Theoretical Input}} \\times 100\\%`,
    examples: [
      { q: `Calculate the maximum variations in a standard ${topicName} setup under standard competitive conditions.`, a: "Using boundary conditions, analyze constraints at maximum extremes. Set derivatives of structural equations to zero, resulting in local optimizations." },
      { q: `A student registers a 5% measurement deviation in ${topicName} coordinates. Find percentage error in output index.`, a: "Output index varies quadratically with variables. Resultant error = 2 * Coordinate Error = 2 * 5% = 10%." }
    ],
    tricks: "Substitute boundary limits (e.g., 0 or 1) in complex equations to eliminate variables. In ratio scenarios, assume a base multiplier of 1 to solve faster.",
    mistakes: "Converting values without aligning to SI standards. Watch out for positive and negative vector signs when setting up coordinate equations.",
    questions: [
      { q: `If parameters of a ${topicName} setup are scaled double, how does the resulting output change?`, options: ["Remains identical", "Doubles", "Triples", "Quadruples"], ans: 3, exp: "The output varies quadratically with coordinates. Doubling coordinates scales output by 2² = 4 times (Quadruples)." },
      { q: `Identify the main governing law behind ${topicName} physical modeling?`, options: ["Principle of Conservation", "Law of Equipartition", "Superposition Principle", "Fermat's Optimization"], ans: 0, exp: "All foundational STEM systems are governed primarily by the physical Principle of Conservation of Energy and Mass." }
    ]
  };
}

// Router switcher HTML generator
function getIITAcademyHTML() {
  const activeTab = AppState.iitAcademy.activeSubTab;

  let tabHTML = "";
  switch (activeTab) {
    case "dashboard":
      tabHTML = getIITDashboardTabHTML();
      break;
    case "syllabus":
      tabHTML = getIITSyllabusTabHTML();
      break;
    case "practice":
      tabHTML = getIITPracticeTabHTML();
      break;
    case "mocktest":
      tabHTML = getIITMockTestTabHTML();
      break;
    case "analytics":
      tabHTML = getIITAnalyticsTabHTML();
      break;
    case "leaderboard":
      tabHTML = getIITLeaderboardTabHTML();
      break;
    case "parent":
      tabHTML = getIITParentTabHTML();
      break;
    case "teacher":
      tabHTML = getIITTeacherTabHTML();
      break;
    default:
      tabHTML = getIITDashboardTabHTML();
  }

  return `
    <div class="iit-container animate-fade">
      <!-- Premium Hero Header -->
      <div class="iit-header-card">
        <div class="iit-header-content">
          <h1 class="iit-header-title">IIT Foundation Academy</h1>
          <p class="iit-header-subtitle">Build strong concepts today for tomorrow's competitive success. Integrated coaching system for advanced competitive exams.</p>
        </div>
        <div class="iit-header-illustration">
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="iitHeroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#818CF8" />
                <stop offset="100%" stop-color="#C084FC" />
              </linearGradient>
              <linearGradient id="iitHeroGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#F59E0B" />
                <stop offset="100%" stop-color="#EF4444" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="70" stroke="url(#iitHeroGrad1)" stroke-width="2" stroke-dasharray="10 6" class="spinning" style="transform-origin:center; animation: rotation 15s linear infinite;"/>
            <circle cx="100" cy="100" r="45" stroke="url(#iitHeroGrad2)" stroke-width="1.5" stroke-dasharray="4 4"/>
            <path d="M100 45 L118 78 L155 78 L125 100 L135 135 L100 115 L65 135 L75 100 L45 78 L82 78 Z" fill="url(#iitHeroGrad1)" opacity="0.15"/>
            <circle cx="100" cy="100" r="12" fill="#7C3AED"/>
            <circle cx="50" cy="65" r="8" fill="#10B981"/>
            <circle cx="150" cy="135" r="6" fill="#3B82F6"/>
            <circle cx="150" cy="65" r="8" fill="#F59E0B"/>
            <ellipse cx="100" cy="100" rx="90" ry="30" stroke="#c084fc" stroke-width="1" transform="rotate(30 100 100)" opacity="0.5"/>
            <ellipse cx="100" cy="100" rx="90" ry="30" stroke="#f59e0b" stroke-width="1" transform="rotate(-30 100 100)" opacity="0.5"/>
          </svg>
        </div>
      </div>

      <!-- IIT Module Tabs -->
      <div class="iit-nav-tabs">
        <button class="iit-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}" data-subtab="dashboard">Dashboard</button>
        <button class="iit-tab-btn ${activeTab === 'syllabus' ? 'active' : ''}" data-subtab="syllabus">Learning Path</button>
        <button class="iit-tab-btn ${activeTab === 'practice' ? 'active' : ''}" data-subtab="practice">Practice Modules</button>
        <button class="iit-tab-btn ${activeTab === 'mocktest' ? 'active' : ''}" data-subtab="mocktest">Mock Test Center</button>
        <button class="iit-tab-btn ${activeTab === 'analytics' ? 'active' : ''}" data-subtab="analytics">Analytics</button>
        <button class="iit-tab-btn ${activeTab === 'leaderboard' ? 'active' : ''}" data-subtab="leaderboard">Leaderboard & Badges</button>
        <button class="iit-tab-btn ${activeTab === 'parent' ? 'active' : ''}" data-subtab="parent">Parent Insights</button>
        <button class="iit-tab-btn ${activeTab === 'teacher' ? 'active' : ''}" data-subtab="teacher">Teacher Panel</button>
      </div>

      <!-- Tab Content Area -->
      <div id="iit-tab-content-panel">
        ${tabHTML}
      </div>

      <!-- Shared Dynamic Modal -->
      <div id="iit-modal-overlay" class="modal-overlay hide">
        <div class="modal-content-card" style="max-width: 1000px; width: 95%; padding: 32px;">
          <button class="modal-close-btn" id="iit-modal-close" onclick="window.closeIITModal()">
            <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" fill="none" style="width:18px;height:18px;"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          <div id="iit-modal-body">
            <!-- Populated dynamically -->
          </div>
        </div>
      </div>

      <!-- Achievement Unlock Celebration Overlay -->
      <div id="achievement-unlock-overlay" class="badge-unlock-modal hide">
        <div class="badge-unlock-card">
          <div class="unlock-congrats">🎉 Achievement Unlocked!</div>
          <div class="unlock-badge-large" id="unlock-badge-icon">🏆</div>
          <div class="unlock-badge-name" id="unlock-badge-title">Olympiad Achiever</div>
          <div class="unlock-badge-desc" id="unlock-badge-desc">Clear the Olympiad-level test with >90% score</div>
          <button class="btn btn-login" style="width: auto; padding: 10px 30px; margin-top: 10px;" onclick="window.closeAchievementOverlay()">Claim Rewards (+200 XP)</button>
        </div>
      </div>
    </div>
  `;
}

// TAB 1: DASHBOARD
function getIITDashboardTabHTML() {
  const state = AppState.iitAcademy;

  // Recommendations mapping
  let recsHTML = "";
  state.recommendations.forEach((rec, idx) => {
    const icons = ["📐", "⚛️", "🧪", "🧩", "📅"];
    const icon = icons[idx % icons.length];
    recsHTML += `
      <div class="card card-hover-lift" style="padding:14px; border:1px solid var(--border-light); display:flex; align-items:center; gap:12px; margin-bottom:10px;">
        <span style="font-size:1.3rem;">${icon}</span>
        <div style="flex:1;">
          <h4 style="font-size:0.85rem; font-weight:700; color:var(--text-primary);">${rec}</h4>
          <p style="font-size:0.7rem; color:var(--text-secondary); margin-top:2px;">Personalized for Alexander based on performance gaps.</p>
        </div>
        <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px;" onclick="window.startRecommendationAction('${rec}')">Start ➜</button>
      </div>
    `;
  });

  return `
    <div class="iit-dashboard-tab animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <!-- Stats Overview Grid -->
      <div class="iit-overview-grid">
        <div class="iit-stat-card">
          <div class="iit-stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.conceptsCompleted} / 45</div>
            <div class="iit-stat-label">Concepts Completed</div>
          </div>
        </div>
        <div class="iit-stat-card">
          <div class="iit-stat-icon gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.questionsSolved}</div>
            <div class="iit-stat-label">Questions Solved</div>
          </div>
        </div>
        <div class="iit-stat-card">
          <div class="iit-stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.mockTestsCompleted}</div>
            <div class="iit-stat-label">Mocks Completed</div>
          </div>
        </div>
        <div class="iit-stat-card">
          <div class="iit-stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">#3 / #18</div>
            <div class="iit-stat-label">Class / School Rank</div>
          </div>
        </div>
        <div class="iit-stat-card">
          <div class="iit-stat-icon red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.streak} Days 🔥</div>
            <div class="iit-stat-label">Study Streak</div>
          </div>
        </div>
        <div class="iit-stat-card">
          <div class="iit-stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.studyHours} hrs</div>
            <div class="iit-stat-label">Weekly Study Hours</div>
          </div>
        </div>
        <div class="iit-stat-card" style="grid-column: span 2; display: flex; flex-direction: column; align-items: stretch; gap: 8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.8rem; font-weight:700; color:var(--text-secondary);">IIT Readiness Score</span>
            <strong style="font-size:1.1rem; color:#7C3AED;">${state.readinessScore}%</strong>
          </div>
          <div class="progress-bar-bg" style="height:8px;">
            <div class="progress-bar-fill" style="width:${state.readinessScore}%; background:linear-gradient(90deg, #7c3aed, #06b6d4); box-shadow:0 0 8px rgba(6,182,212,0.4);"></div>
          </div>
          <p style="font-size:0.65rem; color:var(--text-secondary); margin:0;">Based on accuracy, speed index, and test frequencies.</p>
        </div>
      </div>

      <!-- Main Columns: Daily Challenge + Recommendation Engine -->
      <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:24px;">
        <!-- Left: Daily Challenge -->
        <div class="daily-challenge-box">
          <div class="daily-challenge-details">
            <h3 class="daily-challenge-title">Daily IIT Challenge <span>+50 XP</span></h3>
            <p class="daily-challenge-desc">Complete daily conceptual problems in Mathematics, Physics, Chemistry, and Logic to earn badges and rewards.</p>
            
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px; color:#ffffff; border-color:rgba(255,255,255,0.2);" onclick="window.startDailyChallenge('math')">📐 Mathematics</button>
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px; color:#ffffff; border-color:rgba(255,255,255,0.2);" onclick="window.startDailyChallenge('physics')">⚛️ Physics</button>
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px; color:#ffffff; border-color:rgba(255,255,255,0.2);" onclick="window.startDailyChallenge('chemistry')">🧪 Chemistry</button>
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px; color:#ffffff; border-color:rgba(255,255,255,0.2);" onclick="window.startDailyChallenge('reasoning')">🧩 Logic</button>
            </div>
          </div>
          <div class="daily-challenge-action">
            <div class="unlock-badge-large" style="margin:0; font-size:2.5rem; background:rgba(255,255,255,0.1); border-color:rgba(255,255,255,0.2);">🔥</div>
          </div>
        </div>

        <!-- Right: AI Recommendation Engine -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="margin-bottom:14px; font-size:1.05rem; display:flex; align-items:center; gap:8px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2" style="width:20px;height:20px;"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"></path></svg>
            Personalized Action Plan
          </h3>
          <div class="recommendations-list">
            ${recsHTML}
          </div>
        </div>
      </div>
    </div>
  `;
}

// TAB 2: LEARNING PATH (ROADMAP + SUBJECTS GRID)
function getIITSyllabusTabHTML() {
  const state = AppState.iitAcademy;

  if (window.selectedIITSubject) {
    return getIITSubjectTopicsHTML(window.selectedIITSubject);
  }

  // Define subject card specifications
  const subjects = [
    { id: "maths", name: "Mathematics Foundation", class: "math", comp: 72, diff: "Hard", solved: "120/150", score: "88%", teacher: "Mrs. Rose Vance", last: "Solved Quadratic equations quiz 2 hours ago" },
    { id: "physics", name: "Physics Foundation", class: "physics", comp: 65, diff: "Hard", solved: "95/130", score: "84%", teacher: "Dr. Catherine Halsey", last: "Read Kinematics worked examples yesterday" },
    { id: "chemistry", name: "Chemistry Foundation", class: "chemistry", comp: 52, diff: "Medium", solved: "72/120", score: "81%", teacher: "Dr. Bruce Banner", last: "Failed Atoms test - study recommended" },
    { id: "logic", name: "Logical Reasoning", class: "logic", comp: 85, diff: "Easy", solved: "98/110", score: "92%", teacher: "Prof. Charles Xavier", last: "Solved Coding puzzle 1 day ago" },
    { id: "mental", name: "Mental Ability", class: "mental", comp: 60, diff: "Medium", solved: "54/90", score: "85%", teacher: "Mrs. Rose Vance", last: "Attempted numerical series drills" },
    { id: "problem", name: "Problem Solving Skills", class: "problem", comp: 45, diff: "Hard", solved: "42/90", score: "78%", teacher: "Mr. Alan Turing", last: "Studied backtracking shortcuts" },
    { id: "thinking", name: "Scientific Thinking", class: "thinking", comp: 38, diff: "Hard", solved: "32/80", score: "75%", teacher: "Dr. Sarah Connor", last: "Analyzed experimental verification graphs" }
  ];

  let subjectCardsHTML = "";
  subjects.forEach(s => {
    subjectCardsHTML += `
      <div class="subject-card-premium ${s.class}" onclick="window.selectIITSubject('${s.id}')">
        <div class="subject-card-title-row">
          <h3>${s.name}</h3>
          <span class="subject-card-badge ${s.diff.toLowerCase()}">${s.diff}</span>
        </div>
        
        <div style="margin-top:4px;">
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-secondary); margin-bottom:4px;">
            <span>Syllabus Completion</span>
            <strong>${s.comp}%</strong>
          </div>
          <div class="progress-bar-bg" style="height:6px;">
            <div class="progress-bar-fill" style="width: ${s.comp}%;"></div>
          </div>
        </div>

        <div class="subject-card-metrics">
          <div class="subject-metric-item">
            <span class="subject-metric-lbl">Solved</span>
            <span class="subject-metric-val">${s.solved}</span>
          </div>
          <div class="subject-metric-item">
            <span class="subject-metric-lbl">Practice Score</span>
            <span class="subject-metric-val">${s.score}</span>
          </div>
        </div>

        <div class="subject-card-footer">
          <span>Teacher: ${s.teacher}</span>
          <span style="color:#7C3AED; font-weight:700;">Explore ➜</span>
        </div>
        <div style="font-size:0.65rem; color:var(--text-secondary); border-top:1px solid var(--border-light); padding-top:8px; margin-top:-6px;">
          ⏱ Last: ${s.last}
        </div>
      </div>
    `;
  });

  // Roadmap node rendering (Beginner, Intermediate, Advanced, Competitive, Olympiad)
  const lv = state.unlockedLevel;
  const nodes = [
    { num: 1, label: "Beginner Level", status: lv >= 1 ? (lv > 1 ? "completed" : "active") : "locked" },
    { num: 2, label: "Intermediate Level", status: lv >= 2 ? (lv > 2 ? "completed" : "active") : "locked" },
    { num: 3, label: "Advanced Level", status: lv >= 3 ? (lv > 3 ? "completed" : "active") : "locked" },
    { num: 4, label: "Competitive Level", status: lv >= 4 ? (lv > 4 ? "completed" : "active") : "locked" },
    { num: 5, label: "Olympiad Level", status: lv >= 5 ? (lv > 5 ? "completed" : "active") : "locked" }
  ];

  let nodesHTML = "";
  nodes.forEach(n => {
    let icon = "○";
    if (n.status === "completed") icon = "✓";
    else if (n.status === "active") icon = "⚡";
    else if (n.status === "locked") icon = "🔒";

    nodesHTML += `
      <div class="roadmap-node ${n.status}">
        <div class="roadmap-node-dot">${icon}</div>
        <div class="roadmap-node-label">${n.label}</div>
      </div>
    `;
  });

  // Line fill width
  const fillWidths = [10, 32, 55, 78, 100];
  const fillPercent = fillWidths[Math.min(lv - 1, 4)];

  return `
    <div class="iit-syllabus-tab animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <!-- Structured Roadmap wrapper -->
      <div class="learning-path-wrapper">
        <h3 class="section-title" style="font-size:1.05rem; margin-bottom:8px;">Foundation Learning Journey</h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">Unlock higher academic levels by scoring >75% in topic quizzes and subject mock tests.</p>
        
        <div class="learning-path-timeline">
          <div class="learning-path-line-bg"></div>
          <div class="learning-path-line-fill" style="width: ${fillPercent}%;"></div>
          ${nodesHTML}
        </div>
      </div>

      <!-- Subject Modules Grid -->
      <div>
        <h3 class="section-title" style="font-size:1.05rem; margin-bottom:14px;">Subject Modules</h3>
        <div class="subjects-grid-premium">
          ${subjectCardsHTML}
        </div>
      </div>
    </div>
  `;
}

// Subject topics list sub-view
function getIITSubjectTopicsHTML(subjectId) {
  let subjectName = "";
  let topics = [];

  switch (subjectId) {
    case "maths":
      subjectName = "Mathematics Foundation";
      topics = ["Number Systems", "Fractions", "Decimals", "Percentages", "Ratio and Proportion", "Profit and Loss", "Simple Interest", "Algebra Basics", "Linear Equations", "Geometry", "Mensuration", "Probability", "Data Interpretation", "Speed Time Distance", "Work and Time", "Logical Mathematics"];
      break;
    case "physics":
      subjectName = "Physics Foundation";
      topics = ["Motion", "Force", "Energy", "Work and Power", "Heat", "Light", "Sound", "Electricity", "Magnetism", "Pressure", "Machines", "Waves", "Basic Mechanics"];
      break;
    case "chemistry":
      subjectName = "Chemistry Foundation";
      topics = ["Matter", "Atoms", "Molecules", "Elements", "Compounds", "Chemical Reactions", "Acids", "Bases", "Salts", "Metals", "Non-Metals", "Periodic Table Basics", "Environmental Chemistry"];
      break;
    case "logic":
      subjectName = "Logical Reasoning";
      topics = ["Series", "Patterns", "Coding-Decoding", "Blood Relations", "Directions", "Ranking", "Puzzle Solving", "Analytical Thinking", "Critical Thinking", "Visual Reasoning"];
      break;
    case "mental":
      subjectName = "Mental Ability";
      topics = ["Number Series", "Venn Diagrams", "Syllogisms", "Logical Deductions", "Mathematical Operations"];
      break;
    case "problem":
      subjectName = "Problem Solving Skills";
      topics = ["Optimization Puzzles", "Game Theory Basics", "Backtracking Drills", "Dynamic Thinking Cards", "Constraint Problems"];
      break;
    case "thinking":
      subjectName = "Scientific Thinking";
      topics = ["Scientific Method", "Hypothesis Formulation", "Experimental Analysis", "Deductive Science", "Observation Drills"];
      break;
    default:
      topics = [];
  }

  let topicsHTML = "";
  topics.forEach((t, idx) => {
    const details = getTopicDetails(subjectId, t);
    const difficultyClass = details.difficulty.toLowerCase();
    
    // Add completion checkmark
    const completed = idx < 3;
    const progress = completed ? 100 : (idx === 3 ? 35 : 0);

    topicsHTML += `
      <div class="card card-hover-lift" style="padding:18px; border:1px solid var(--border-light); cursor:pointer; display:flex; justify-content:space-between; align-items:center;" onclick="window.openTopicLearningCenter('${subjectId}', '${t}')">
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            ${completed ? '<span style="color:#22C55E; font-weight:800;">✓</span>' : '<span style="color:var(--text-secondary);">○</span>'}
            <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-primary);">${t}</h4>
            <span class="subject-card-badge ${difficultyClass}" style="padding: 1px 5px; font-size:0.6rem;">${details.difficulty}</span>
          </div>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px; max-width: 500px;">${details.overview}</p>
        </div>
        
        <div style="display:flex; align-items:center; gap:20px; text-align:right;">
          <div style="font-size:0.75rem; color:var(--text-secondary);">
            <span>Quiz: ${progress}%</span>
            <div class="progress-bar-bg" style="width:80px; height:4px; margin-top:2px;">
              <div class="progress-bar-fill" style="width: ${progress}%; background: ${completed ? '#22C55E' : '#7C3AED'}"></div>
            </div>
          </div>
          <span style="color:#7C3AED; font-weight:800; font-size:1.1rem;">➜</span>
        </div>
      </div>
    `;
  });

  return `
    <div class="iit-topics-view animate-fade" style="display:flex; flex-direction:column; gap:20px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.8rem; border-radius:6px; margin-bottom:8px;" onclick="window.backToSubjectsGrid()">◀ Back to Subjects</button>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--text-primary);">${subjectName} Topics</h2>
        </div>
        <span style="font-size:0.8rem; color:var(--text-secondary);">Syllabus Roadmap Tracker</span>
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
        ${topicsHTML}
      </div>
    </div>
  `;
}

// TAB 3: PRACTICE MODULES
function getIITPracticeTabHTML() {
  if (window.activeIITQuiz) {
    return getIITQuizSessionHTML();
  }

  return `
    <div class="iit-practice-tab animate-fade" style="display:flex; flex-direction:column; gap:20px; max-width:650px; margin: 0 auto; text-align:center; padding:30px 0;">
      <div class="unlock-badge-large" style="margin: 0 auto 16px auto; font-size:3rem; background:rgba(124, 58, 237, 0.08); border-color:#c084fc;">📐</div>
      <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary);">Interactive Practice Center</h2>
      <p style="color:var(--text-secondary); font-size:0.9rem;">Select a subject and topic from the **Learning Path** to trigger dedicated timed practice sheets, or try a random challenge question below.</p>
      
      <div class="card" style="padding:24px; margin-top:20px; text-align:left;">
        <h3 class="section-title" style="font-size:1.05rem;">Quick Practice Diagnostic</h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:18px;">Start a random 5-question evaluation quiz in Mathematics & Physics.</p>
        <button class="btn btn-login" onclick="window.startRandomPracticeQuiz()">Start Random Diagnostic Quiz</button>
      </div>
    </div>
  `;
}

// Active Quiz Session HTML
function getIITQuizSessionHTML() {
  const quiz = window.activeIITQuiz;
  const q = quiz.questions[quiz.currentQuestionIdx];
  const total = quiz.questions.length;
  
  let optionsHTML = "";
  q.options.forEach((opt, idx) => {
    let classes = "quiz-option-btn";
    let statusChar = String.fromCharCode(65 + idx); // A, B, C, D
    
    if (quiz.selectedOptionIdx === idx) {
      classes += " selected";
    }
    if (quiz.answerChecked) {
      if (idx === q.ans) {
        classes += " correct";
      } else if (quiz.selectedOptionIdx === idx) {
        classes += " wrong";
      }
    }

    optionsHTML += `
      <button class="${classes}" onclick="window.selectQuizOption(${idx})" ${quiz.answerChecked ? 'disabled' : ''}>
        <span class="option-indicator">${statusChar}</span>
        <span>${opt}</span>
      </button>
    `;
  });

  return `
    <div class="iit-quiz-session animate-fade">
      <div class="iit-quiz-card">
        <!-- Progress bar -->
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--text-secondary); margin-bottom:8px;">
          <span>Topic Quiz: ${quiz.topicName}</span>
          <span>Question ${quiz.currentQuestionIdx + 1} of ${total}</span>
        </div>
        <div class="progress-bar-bg" style="height:6px; margin-bottom:24px;">
          <div class="progress-bar-fill" style="width: ${((quiz.currentQuestionIdx + 1) / total) * 100}%; background:#7C3AED;"></div>
        </div>

        <!-- Question Box -->
        <div class="quiz-question-box">
          <p class="quiz-q-text">${q.q}</p>
        </div>

        <!-- Options -->
        <div class="quiz-options-list">
          ${optionsHTML}
        </div>

        <!-- Explanation box -->
        ${quiz.answerChecked ? `
          <div class="quiz-explanation-box">
            <strong>Detailed Solution:</strong><br>
            ${q.exp}
          </div>
        ` : ''}

        <!-- Footer buttons -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-light); padding-top:18px;">
          <button class="btn btn-secondary" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px;" onclick="window.quitQuizSession()">Quit Session</button>
          
          ${!quiz.answerChecked ? `
            <button class="btn btn-login" style="width:auto; padding:10px 24px; border-radius:8px;" onclick="window.checkQuizAnswer()" ${quiz.selectedOptionIdx === null ? 'disabled' : ''}>Check Answer</button>
          ` : (quiz.currentQuestionIdx + 1 < total ? `
            <button class="btn btn-login" style="width:auto; padding:10px 24px; border-radius:8px; background:linear-gradient(135deg, #10B981, #22C55E);" onclick="window.nextQuizQuestion()">Next Question ➜</button>
          ` : `
            <button class="btn btn-login" style="width:auto; padding:10px 24px; border-radius:8px; background:linear-gradient(135deg, #F59E0B, #EF4444);" onclick="window.finishQuizSession()">Finish Quiz</button>
          `)}
        </div>
      </div>
    </div>
  `;
}

// TAB 4: MOCK TEST CENTER
function getIITMockTestTabHTML() {
  if (window.activeIITMock) {
    return getIITMockSessionHTML();
  }

  // Define Mock Tests catalog
  const mocks = [
    { id: "mock-1", name: "Mathematics Topic Test: Number Systems", duration: "10 mins", marks: "30 Marks", questions: 5, score: "24/30 (80%)", status: "Retake Mock" },
    { id: "mock-2", name: "Physics Subject Test: Motion & Kinematics", duration: "12 mins", marks: "40 Marks", questions: 5, score: "Pending", status: "Start Test" },
    { id: "mock-3", name: "Logical Reasoning Olympiad Mock Exam", duration: "15 mins", marks: "50 Marks", questions: 5, score: "Pending", status: "Start Test" },
    { id: "mock-4", name: "All India Foundation Scholarship Test", duration: "20 mins", marks: "100 Marks", questions: 5, score: "Pending", status: "Start Test" }
  ];

  let mocksHTML = "";
  mocks.forEach(m => {
    mocksHTML += `
      <div class="card card-hover-lift" style="padding:20px; border:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <div>
          <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-primary);">${m.name}</h4>
          <div style="display:flex; gap:16px; margin-top:6px; font-size:0.75rem; color:var(--text-secondary);">
            <span>⏱ Duration: ${m.duration}</span>
            <span>📝 Questions: ${m.questions}</span>
            <span>🏆 Total: ${m.marks}</span>
          </div>
        </div>
        
        <div style="display:flex; align-items:center; gap:20px; text-align:right;">
          <div style="font-size:0.75rem; color:var(--text-secondary);">
            <span>Last Score</span>
            <strong style="display:block; font-size:0.85rem; color:${m.score === 'Pending' ? 'var(--text-secondary)' : '#10B981'};">${m.score}</strong>
          </div>
          <button class="btn btn-login" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px;" onclick="window.startMockTest('${m.id}')">${m.status}</button>
        </div>
      </div>
    `;
  });

  return `
    <div class="iit-mock-tab animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
        <h3 class="section-title" style="font-size:1.05rem; margin:0;">Mock Test Catalog</h3>
        <span style="font-size:0.75rem; color:var(--text-secondary);">Test Readiness Evaluation</span>
      </div>

      <div style="display:flex; flex-direction:column;">
        ${mocksHTML}
      </div>
    </div>
  `;
}

// Active Mock Test Session HTML
function getIITMockSessionHTML() {
  const mock = window.activeIITMock;
  const q = mock.questions[mock.currentQuestionIdx];
  const total = mock.questions.length;

  let optionsHTML = "";
  q.options.forEach((opt, idx) => {
    let classes = "quiz-option-btn";
    let statusChar = String.fromCharCode(65 + idx);

    if (mock.answers[mock.currentQuestionIdx] === idx) {
      classes += " selected";
    }

    optionsHTML += `
      <button class="${classes}" onclick="window.selectMockOption(${idx})">
        <span class="option-indicator">${statusChar}</span>
        <span>${opt}</span>
      </button>
    `;
  });

  // Question navigation list
  let navHTML = "";
  for (let i = 0; i < total; i++) {
    let classes = "sub-tab-btn";
    if (mock.currentQuestionIdx === i) {
      classes += " active";
    } else if (mock.answers[i] !== null) {
      classes += " completed"; // styled green or filled
    }
    navHTML += `
      <button class="${classes}" style="padding:6px 12px; font-size:0.75rem; border: 1px solid var(--border-light); border-radius:4px; font-weight:600; cursor:pointer;" onclick="window.navigateMockQuestion(${i})">${i + 1}</button>
    `;
  }

  return `
    <div class="iit-mock-session animate-fade" style="display:grid; grid-template-columns: 1fr 240px; gap:24px;">
      <!-- Left: Question Panel -->
      <div class="iit-quiz-card" style="max-width:100%; margin:0;">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--text-secondary); margin-bottom:8px;">
          <span>${mock.name}</span>
          <span style="color:#ef4444; font-weight:700;">⏱ Timer: <span id="mock-countdown-timer">10:00</span></span>
        </div>
        <div class="progress-bar-bg" style="height:6px; margin-bottom:24px;">
          <div class="progress-bar-fill" style="width: ${((mock.currentQuestionIdx + 1) / total) * 100}%; background:#7C3AED;"></div>
        </div>

        <div class="quiz-question-box">
          <p class="quiz-q-text">${q.q}</p>
        </div>

        <div class="quiz-options-list">
          ${optionsHTML}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-light); padding-top:18px; margin-top:20px;">
          <button class="btn btn-secondary" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px;" onclick="window.quitMockTest()">Submit & Close</button>
          <div style="display:flex; gap:10px;">
            <button class="btn btn-secondary" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px;" onclick="window.navigateMockQuestion(${mock.currentQuestionIdx - 1})" ${mock.currentQuestionIdx === 0 ? 'disabled' : ''}>Previous</button>
            <button class="btn btn-login" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px;" onclick="window.navigateMockQuestion(${mock.currentQuestionIdx + 1})" ${mock.currentQuestionIdx + 1 === total ? 'disabled' : ''}>Next</button>
          </div>
        </div>
      </div>

      <!-- Right: Navigator & Actions -->
      <div class="card" style="padding:20px; display:flex; flex-direction:column; justify-content:space-between; height:fit-content;">
        <div>
          <h4 style="font-size:0.85rem; font-weight:700; margin-bottom:12px; color:var(--text-primary);">Question Navigator</h4>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:20px;">
            ${navHTML}
          </div>
        </div>
        <button class="btn btn-login" style="background:linear-gradient(135deg, #EF4444, #EF4444); box-shadow:none; margin-top:20px;" onclick="window.submitMockTestAnswers()">Finish Assessment</button>
      </div>
    </div>
  `;
}

// TAB 5: ANALYTICS & GROWTH
function getIITAnalyticsTabHTML() {
  const state = AppState.iitAcademy;

  return `
    <div class="iit-analytics-tab animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      
      <!-- Top Gauges / Cards -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:24px;">
        <!-- Accuracy Circular Gauge -->
        <div class="card" style="padding:24px; text-align:center; display:flex; flex-direction:column; justify-content:space-between; align-items:center;">
          <h3 class="section-title" style="font-size:1rem; margin-bottom:10px;">Subject Accuracy Profile</h3>
          
          <div class="chart-center-wrapper" style="position:relative; width:120px; height:120px; margin:20px 0;">
            <svg class="donut-svg" viewBox="0 0 100 100" style="transform:rotate(-90deg); width:100px; height:100px;">
              <circle cx="50" cy="50" r="40" stroke="var(--border-light)" stroke-width="10" fill="none"/>
              <circle cx="50" cy="50" r="40" stroke="#7C3AED" stroke-width="10" fill="none" stroke-dasharray="251.2" stroke-dashoffset="${251.2 - (251.2 * 88) / 100}" class="svg-graph-lines"/>
            </svg>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); text-align:center;">
              <h4 style="font-size:1.4rem; font-weight:800; color:#7C3AED; margin:0;">88%</h4>
              <p style="font-size:0.55rem; color:var(--text-secondary); margin:0;">Average Accuracy</p>
            </div>
          </div>

          <div style="display:flex; justify-content:space-around; width:100%; font-size:0.75rem; color:var(--text-secondary); margin-top:10px;">
            <span>📐 Math: 90%</span>
            <span>⚛️ Physics: 84%</span>
            <span>🧪 Chem: 81%</span>
            <span>🧩 Logic: 92%</span>
          </div>
        </div>

        <!-- Weekly Growth Index Chart (SVG Line Chart) -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="font-size:1rem;">Weekly XP Performance</h3>
          <div style="height:150px; margin-top:10px;">
            <svg viewBox="0 0 300 150" style="width:100%; height:100%;">
              <line x1="30" y1="20" x2="280" y2="20" stroke="var(--border-light)" stroke-dasharray="3 3"/>
              <line x1="30" y1="70" x2="280" y2="70" stroke="var(--border-light)" stroke-dasharray="3 3"/>
              <line x1="30" y1="120" x2="280" y2="120" stroke="var(--border-light)"/>

              <!-- Path coordinates based on AppState weekly XP -->
              <path d="M45 100 L80 80 L115 120 L150 50 L185 90 L220 70 L255 90" fill="none" stroke="#7C3AED" stroke-width="3" class="svg-graph-lines" stroke-linecap="round"/>
              <circle cx="45" cy="100" r="4" fill="#7C3AED"/>
              <circle cx="80" cy="80" r="4" fill="#7C3AED"/>
              <circle cx="115" cy="120" r="4" fill="#7C3AED"/>
              <circle cx="150" cy="50" r="4" fill="#7C3AED"/>
              <circle cx="185" cy="90" r="4" fill="#7C3AED"/>
              <circle cx="220" cy="70" r="4" fill="#7C3AED"/>
              <circle cx="255" cy="90" r="4" fill="#7C3AED"/>

              <text x="38" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Mon</text>
              <text x="73" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Tue</text>
              <text x="108" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Wed</text>
              <text x="143" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Thu</text>
              <text x="178" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Fri</text>
              <text x="213" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Sat</text>
              <text x="248" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Sun</text>
            </svg>
          </div>
        </div>
      </div>

      <!-- Strengths and Weak Areas -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:24px;">
        <!-- Left: Strengths -->
        <div class="card" style="padding:24px; border-top:4px solid #10b981;">
          <h3 class="section-title" style="color:#10b981; font-size:1rem; margin-bottom:12px;">Top Conceptual Strengths</h3>
          <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:10px; font-size:0.8rem; color:var(--text-secondary);">
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>📐 Number Systems (Mathematics)</span>
              <strong style="color:#10b981;">92% Perfect score</strong>
            </li>
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>⚛️ Kinematics Motion (Physics)</span>
              <strong style="color:#10b981;">88% Accuracy</strong>
            </li>
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>🧩 Coding-Decoding (Reasoning)</span>
              <strong style="color:#10b981;">94% Solved Rate</strong>
            </li>
          </ul>
        </div>

        <!-- Right: Weak Areas -->
        <div class="card" style="padding:24px; border-top:4px solid #ef4444;">
          <h3 class="section-title" style="color:#ef4444; font-size:1rem; margin-bottom:12px;">Urgent Growth Areas</h3>
          <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:10px; font-size:0.8rem; color:var(--text-secondary);">
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>🧪 Compound Reactions (Chemistry)</span>
              <strong style="color:#ef4444;">68% Struggles flagged</strong>
            </li>
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>📐 Simple Interest Formulas (Mathematics)</span>
              <strong style="color:#ef4444;">72% Accuracy</strong>
            </li>
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>⚛️ Electromagnetic Flux (Physics)</span>
              <strong style="color:#ef4444;">65% Prep progress</strong>
            </li>
          </ul>
        </div>
      </div>
      
      <!-- Growth Index -->
      <div class="card" style="padding:20px;">
         <h4 style="font-size:0.9rem; font-weight:700; margin-bottom:8px; color:var(--text-primary);">Growth potential indicator</h4>
         <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.45;">"Alexander Vance exhibits strong analytical capabilities, showing 95% potential in Mathematics analysis and reasoning structures. Suggested focus: transition to advanced competitive level mock tests."</p>
      </div>
    </div>
  `;
}

// TAB 6: LEADERBOARD & ACHIEVEMENTS
function getIITLeaderboardTabHTML() {
  const state = AppState.iitAcademy;

  // Podium rendering
  const podiumList = [
    { name: "Siddharth Roy", xp: "4,200", rank: 1, init: "SR", class: "first" },
    { name: "Ananya Sharma", xp: "4,000", rank: 2, init: "AS", class: "second" },
    { name: "Alexander Vance", xp: "3,800", rank: 3, init: "AV", class: "third" }
  ];

  let podiumHTML = "";
  podiumList.forEach(p => {
    podiumHTML += `
      <div class="podium-item ${p.class}">
        <div class="podium-avatar-ring">
          <span>${p.init}</span>
          <div class="podium-rank-badge">${p.rank}</div>
        </div>
        <div class="podium-name">${p.name}</div>
        <div class="podium-xp">${p.xp} XP</div>
      </div>
    `;
  });

  // Table rows mapping
  let tableRows = "";
  state.leaderboard.class.forEach(user => {
    const isSelf = user.name === AppState.user.name;
    tableRows += `
      <tr class="leaderboard-row ${isSelf ? 'highlight' : ''}">
        <td class="leaderboard-cell rank">${user.rank}</td>
        <td class="leaderboard-cell">
          <div class="leaderboard-user-group">
            <div class="leaderboard-user-avatar" style="${isSelf ? 'background:#c084fc; color:#ffffff;' : ''}">${user.name.split(" ").map(n=>n[0]).join("")}</div>
            <strong style="${isSelf ? 'color:#7C3AED;' : ''}">${user.name}</strong>
          </div>
        </td>
        <td class="leaderboard-cell" style="color:var(--text-secondary);">Class 12-A</td>
        <td class="leaderboard-cell score">${user.xp.toLocaleString()} XP</td>
      </tr>
    `;
  });

  // Achievements mapping
  let badgesHTML = "";
  state.achievements.forEach(ach => {
    badgesHTML += `
      <div class="achievement-badge-card ${ach.unlocked ? 'unlocked' : ''}" onclick="window.claimAchievementInfo('${ach.id}')">
        <div class="badge-circle-icon">${ach.icon}</div>
        <div class="achievement-badge-name">${ach.name}</div>
      </div>
    `;
  });

  return `
    <div class="iit-leaderboard-tab animate-fade" style="display:grid; grid-template-columns: 1.2fr 1fr; gap:24px;">
      <!-- Left: Podium & Leaderboard Table -->
      <div class="card" style="padding:24px;">
        <h3 class="section-title" style="font-size:1.05rem;">Class Leaderboard</h3>
        
        ${podiumHTML ? `<div class="leaderboard-podium">${podiumHTML}</div>` : ''}

        <table class="leaderboard-list-table">
          <thead>
            <tr style="border-bottom: 2px solid var(--border-light); font-size:0.75rem; text-transform:uppercase; color:var(--text-secondary); text-align:left;">
              <th style="padding:10px; text-align:center;">Rank</th>
              <th style="padding:10px;">Student</th>
              <th style="padding:10px;">Batch</th>
              <th style="padding:10px; text-align:right;">Score</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>

      <!-- Right: Achievements -->
      <div class="card" style="padding:24px;">
        <h3 class="section-title" style="font-size:1.05rem; margin-bottom:8px;">IIT Badges & Achievements</h3>
        <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:20px;">Earn badges by completing competitive benchmarks.</p>
        
        <div class="achievements-grid-premium">
          ${badgesHTML}
        </div>
      </div>
    </div>
  `;
}

// TAB 7: PARENT INSIGHTS
function getIITParentTabHTML() {
  const state = AppState.iitAcademy;

  let recsHTML = "";
  state.parentRecommendations.forEach(rec => {
    recsHTML += `<li style="margin-bottom:8px;">📌 ${rec}</li>`;
  });

  return `
    <div class="iit-parent-tab animate-fade parent-insights-grid">
      <!-- Left column: Metrics & Recommendations -->
      <div class="card" style="padding:24px; border-left:4px solid #7c3aed;">
        <h3 class="section-title" style="font-size:1.1rem; color:#7c3aed; margin-bottom:14px;">Parent Diagnostics Center</h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:20px;">Review school competitive prep statistics and tutor insights.</p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px;">
          <div class="parent-metric-box">
            <span style="font-size:0.65rem; text-transform:uppercase; color:var(--text-secondary); font-weight:700;">Consistency Rating</span>
            <strong style="display:block; font-size:1.3rem; color:#22C55E; margin-top:4px;">92.5% Consistent</strong>
          </div>
          <div class="parent-metric-box">
            <span style="font-size:0.65rem; text-transform:uppercase; color:var(--text-secondary); font-weight:700;">Growth Potential</span>
            <strong style="display:block; font-size:1.3rem; color:#7C3AED; margin-top:4px;">Very High (Grade A+)</strong>
          </div>
        </div>

        <h4 style="font-size:0.85rem; font-weight:700; margin-bottom:8px; color:var(--text-primary);">Tutor Recommendations for Parents</h4>
        <ul style="list-style:none; padding:0; font-size:0.8rem; color:var(--text-secondary); line-height:1.4;">
          ${recsHTML}
        </ul>
      </div>

      <!-- Right column: Readiness scorecard -->
      <div class="card" style="padding:24px;">
        <h3 class="section-title" style="font-size:1.05rem;">Competitive Readiness Scorecard</h3>
        
        <div style="margin: 20px 0; text-align:center;">
          <div style="font-size:3rem; font-weight:800; color:#7C3AED; line-height:1;">${state.readinessScore}%</div>
          <span style="font-size:0.7rem; color:var(--text-secondary); font-weight:700; text-transform:uppercase;">Overall Readiness Score</span>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px; border-top:1px solid var(--border-light); padding-top:16px; font-size:0.8rem;">
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-secondary);">Mathematics Readiness:</span>
            <strong>90% (Outstanding)</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-secondary);">Physics Readiness:</span>
            <strong>84% (Very Good)</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-secondary);">Chemistry Readiness:</span>
            <strong>81% (Good)</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-secondary);">Logical Reasoning Readiness:</span>
            <strong>92% (Outstanding)</strong>
          </div>
        </div>
      </div>
    </div>
  `;
}

// TAB 8: TEACHER PANEL
function getIITTeacherTabHTML() {
  const state = AppState.iitAcademy;

  let uploadedHTML = "";
  if (state.teacherQuestions.length === 0) {
    uploadedHTML = `<div style="text-align:center; font-size:0.8rem; color:var(--text-secondary); padding:20px 0;">No custom questions uploaded yet. Use the form on the left.</div>`;
  } else {
    state.teacherQuestions.forEach((q, idx) => {
      uploadedHTML += `
        <div style="padding:10px; border-bottom:1px solid var(--border-light); font-size:0.78rem;">
          <strong>Q${idx + 1}: ${q.q}</strong>
          <div style="color:var(--text-secondary); margin-top:2px;">Subject: ${q.subject} | Ans: Option ${String.fromCharCode(65 + q.ans)}</div>
        </div>
      `;
    });
  }

  return `
    <div class="iit-teacher-tab animate-fade teacher-grid">
      <!-- Left: Create Question Form -->
      <div class="teacher-form-card">
        <h3 class="section-title" style="font-size:1.05rem; margin-bottom:8px;">Upload Practice Questions</h3>
        <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:12px;">Add competitive questions to the active practice sheet database.</p>

        <form id="iit-teacher-question-form" onsubmit="window.submitTeacherQuestion(event)">
          <div class="form-group" style="margin-bottom:12px;">
            <label class="form-label" style="font-size:0.75rem;">Select Subject</label>
            <select class="form-input" id="teacher-q-subject" style="padding:10px 12px; font-size:0.85rem; border-radius:6px;" required>
              <option value="maths">Mathematics Foundation</option>
              <option value="physics">Physics Foundation</option>
              <option value="chemistry">Chemistry Foundation</option>
              <option value="logic">Logical Reasoning</option>
            </select>
          </div>
          
          <div class="form-group" style="margin-bottom:12px;">
            <label class="form-label" style="font-size:0.75rem;">Question Content</label>
            <textarea class="form-input" id="teacher-q-text" style="padding:10px; font-size:0.85rem; border-radius:6px; min-height:60px;" placeholder="e.g. Find x if..." required></textarea>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px;">
            <input type="text" class="form-input" id="teacher-q-opt0" style="padding:8px 10px; font-size:0.8rem; border-radius:6px;" placeholder="Option A" required>
            <input type="text" class="form-input" id="teacher-q-opt1" style="padding:8px 10px; font-size:0.8rem; border-radius:6px;" placeholder="Option B" required>
            <input type="text" class="form-input" id="teacher-q-opt2" style="padding:8px 10px; font-size:0.8rem; border-radius:6px;" placeholder="Option C" required>
            <input type="text" class="form-input" id="teacher-q-opt3" style="padding:8px 10px; font-size:0.8rem; border-radius:6px;" placeholder="Option D" required>
          </div>

          <div class="form-group" style="margin-bottom:12px;">
            <label class="form-label" style="font-size:0.75rem;">Correct Option</label>
            <select class="form-input" id="teacher-q-ans" style="padding:10px 12px; font-size:0.85rem; border-radius:6px;" required>
              <option value="0">Option A</option>
              <option value="1">Option B</option>
              <option value="2">Option C</option>
              <option value="3">Option D</option>
            </select>
          </div>

          <div class="form-group" style="margin-bottom:18px;">
            <label class="form-label" style="font-size:0.75rem;">Worked Solution Explanation</label>
            <textarea class="form-input" id="teacher-q-exp" style="padding:10px; font-size:0.85rem; border-radius:6px; min-height:50px;" placeholder="Show calculations step by step..." required></textarea>
          </div>

          <button type="submit" class="btn btn-login" style="padding:10px;">Transmit Question</button>
        </form>
      </div>

      <!-- Right: Track Students progress & Uploaded logs -->
      <div style="display:flex; flex-direction:column; gap:20px;">
        <div class="card" style="padding:20px;">
          <h3 class="section-title" style="font-size:1rem; margin-bottom:10px;">Uploaded Questions Logs</h3>
          <div style="max-height:180px; overflow-y:auto; border:1px solid var(--border-light); border-radius:6px;">
            ${uploadedHTML}
          </div>
        </div>

        <div class="card" style="padding:20px;">
          <h3 class="section-title" style="font-size:1rem; margin-bottom:12px;">Class Weakness Monitoring</h3>
          <ul style="list-style:none; padding:0; font-size:0.8rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:8px;">
            <li style="display:flex; justify-content:space-between;">
              <span>🧪 Chemistry: Salts & compound reactions</span>
              <strong style="color:#ef4444;">60% of class struggling</strong>
            </li>
            <li style="display:flex; justify-content:space-between;">
              <span>📐 Mathematics: Linear equations mensuration</span>
              <strong style="color:#f59e0b;">35% of class struggling</strong>
            </li>
            <li style="display:flex; justify-content:space-between;">
              <span>🧩 Logic: Puzzle solving & visual reasoning</span>
              <strong style="color:#22c55e;">12% of class struggling</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

// =========================================================================
// 26. IIT FOUNDATION EVENT HANDLERS & ROUTING INTERACTIVE LOGIC
// =========================================================================

function bindIITAcademyEvents() {
  // 1. Sub Tabs Navigation binding
  const tabs = document.querySelectorAll(".iit-nav-tabs .iit-tab-btn");
  tabs.forEach(btn => {
    btn.addEventListener("click", () => {
      const subtab = btn.getAttribute("data-subtab");
      AppState.iitAcademy.activeSubTab = subtab;
      
      // Reset view variables
      window.selectedIITSubject = null;
      window.activeIITTopic = null;
      window.activeIITQuiz = null;
      window.activeIITMock = null;
      
      switchView("iit-academy");
    });
  });
}

// Claim information for locked/unlocked achievements
window.claimAchievementInfo = function(achId) {
  const ach = AppState.iitAcademy.achievements.find(a => a.id === achId);
  if (!ach) return;

  const title = ach.name;
  const status = ach.unlocked ? "🟢 Unlocked" : "🔒 Locked";
  
  const modalBody = document.getElementById("iit-modal-body");
  modalBody.innerHTML = `
    <div style="text-align:center; padding:20px 0;">
      <div style="font-size:3.5rem; margin-bottom:12px;">${ach.icon}</div>
      <h3 style="font-size:1.3rem; font-weight:800; color:var(--text-primary); margin-bottom:4px;">${title}</h3>
      <span style="font-size:0.75rem; font-weight:700; color:${ach.unlocked ? '#22C55E' : 'var(--text-secondary)'}; background:${ach.unlocked ? 'rgba(34,197,94,0.08)' : 'var(--bg-main)'}; padding:4px 10px; border-radius:20px; text-transform:uppercase;">${status}</span>
      <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:16px; line-height:1.4;">${ach.desc}</p>
      ${ach.unlocked ? `
        <div style="background:rgba(34,197,94,0.05); border:1px solid rgba(34,197,94,0.15); padding:10px; border-radius:6px; margin-top:20px; font-size:0.75rem; color:#15803d;">
          Achievement unlocked! +200 XP has been credited to your foundation scores.
        </div>
      ` : `
        <div style="background:rgba(245,158,11,0.05); border:1px solid rgba(245,158,11,0.15); padding:10px; border-radius:6px; margin-top:20px; font-size:0.75rem; color:#b45309;">
          Solve custom topic quizzes and mock tests inside the syllabus center to unlock this badge.
        </div>
      `}
    </div>
  `;

  document.getElementById("iit-modal-overlay").classList.remove("hide");
};

// Claim modal close
window.closeIITModal = function() {
  document.getElementById("iit-modal-overlay").classList.add("hide");
};

// Select subject card in Learning Path
window.selectIITSubject = function(subjId) {
  window.selectedIITSubject = subjId;
  switchView("iit-academy");
};

// Back to subject grid
window.backToSubjectsGrid = function() {
  window.selectedIITSubject = null;
  switchView("iit-academy");
};

// Topic Learning Center detail modal
window.openTopicLearningCenter = function(subjectId, topicName) {
  window.activeIITTopic = { subjectId, topicName };
  const details = getTopicDetails(subjectId, topicName);
  
  let examplesHTML = "";
  details.examples.forEach((ex, idx) => {
    examplesHTML += `
      <div class="example-card-item">
        <div class="example-card-title">Worked Example ${idx + 1}</div>
        <p class="example-card-text"><strong>Q:</strong> ${ex.q}</p>
        <p class="example-card-text" style="color:var(--text-primary); margin-top:4px;"><strong>Sol:</strong> ${ex.a}</p>
      </div>
    `;
  });

  const modalBody = document.getElementById("iit-modal-body");
  modalBody.innerHTML = `
    <div class="topic-drawer-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px;">
        <div>
          <span style="font-size:0.7rem; font-weight:700; color:var(--text-secondary); text-transform:uppercase;">Topic Learning Center</span>
          <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); margin-top:2px;">${topicName}</h2>
        </div>
        <span class="subject-card-badge ${details.difficulty.toLowerCase()}" style="padding: 3px 8px; font-size:0.7rem;">${details.difficulty} Level</span>
      </div>

      <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:20px; font-size:0.85rem; line-height:1.5;">
        <!-- Left: Notes, Formulas, Examples -->
        <div>
          <h4 style="font-weight:700; margin-bottom:6px; color:#7C3AED;">Concept Notes</h4>
          <div class="concept-note-box">${details.notes}</div>

          <h4 style="font-weight:700; margin-bottom:6px; color:#7C3AED;">Core Formula / Theorem</h4>
          <div class="visual-formula-box">${details.formula}</div>

          <h4 style="font-weight:700; margin-bottom:8px; color:#7C3AED;">Worked Examples</h4>
          ${examplesHTML}
        </div>

        <!-- Right: Tricks, Mistakes, Actions -->
        <div style="display:flex; flex-direction:column; justify-content:space-between;">
          <div class="tricks-warnings-grid" style="grid-template-columns:1fr; margin-top:0;">
            <div class="trick-box">
              <strong style="display:block; margin-bottom:4px; font-weight:700;">💡 Important Tricks & Shortcuts</strong>
              ${details.tricks}
            </div>
            <div class="mistake-box" style="margin-top:12px;">
              <strong style="display:block; margin-bottom:4px; font-weight:700;">⚠️ Common Student Mistakes</strong>
              ${details.mistakes}
            </div>
          </div>

          <div style="background:#f1f5f9; padding:12px; border-radius:8px; border:1px solid var(--border-light); margin-top:20px; font-size:0.75rem; color:var(--text-secondary);">
            <strong>Completion requirements:</strong> Pass the 2-question quiz under the Practice panel to earn XP and claim achievement points.
          </div>

          <button class="btn btn-login" style="margin-top:20px;" onclick="window.startPracticeSessionFromCenter('${subjectId}', '${topicName}')">Launch Practice Quiz</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("iit-modal-overlay").classList.remove("hide");
};

// Launch quiz directly from Topic Learning Center
window.startPracticeSessionFromCenter = function(subjectId, topicName) {
  window.closeIITModal();
  AppState.iitAcademy.activeSubTab = "practice";
  
  const details = getTopicDetails(subjectId, topicName);
  window.activeIITQuiz = {
    subjectId: subjectId,
    topicName: topicName,
    questions: details.questions,
    currentQuestionIdx: 0,
    selectedOptionIdx: null,
    answerChecked: false,
    score: 0
  };

  switchView("iit-academy");
};

// Start random practice quiz diagnostic
window.startRandomPracticeQuiz = function() {
  window.activeIITQuiz = {
    subjectId: "maths",
    topicName: "Random Diagnostics",
    questions: [
      { q: "Evaluate: 0.121212... written in rational fractional form?", options: ["4/33", "12/99", "12/100", "4/11"], ans: 0, exp: "Let x = 0.121212... => 100x = 12.121212... Subtracting both gives 99x = 12 => x = 12/99 = 4/33." },
      { q: "A force F is applied on a mass of 2kg resulting in acceleration 5 m/s². Calculate magnitude of F?", options: ["2.5 N", "7 N", "10 N", "20 N"], ans: 2, exp: "By Newton's Second Law: F = m * a = 2 kg * 5 m/s² = 10 Newtons." }
    ],
    currentQuestionIdx: 0,
    selectedOptionIdx: null,
    answerChecked: false,
    score: 0
  };
  switchView("iit-academy");
};

// Select quiz option
window.selectQuizOption = function(idx) {
  if (window.activeIITQuiz.answerChecked) return;
  window.activeIITQuiz.selectedOptionIdx = idx;
  switchView("iit-academy");
};

// Check quiz answer
window.checkQuizAnswer = function() {
  const quiz = window.activeIITQuiz;
  if (quiz.selectedOptionIdx === null) return;
  
  quiz.answerChecked = true;
  const q = quiz.questions[quiz.currentQuestionIdx];
  
  if (quiz.selectedOptionIdx === q.ans) {
    quiz.score++;
    AppState.iitAcademy.xp += 20;
    AppState.user.points += 20;
    showToast("success", "Correct Answer! +20 XP earned.");
  } else {
    showToast("danger", "Incorrect Answer. Review the worked solution.");
  }

  updateStudentUI();
  switchView("iit-academy");
};

// Next quiz question
window.nextQuizQuestion = function() {
  const quiz = window.activeIITQuiz;
  quiz.currentQuestionIdx++;
  quiz.selectedOptionIdx = null;
  quiz.answerChecked = false;
  switchView("iit-academy");
};

// Finish quiz session
window.finishQuizSession = function() {
  const quiz = window.activeIITQuiz;
  const total = quiz.questions.length;

  // Celebrate if perfect score
  if (quiz.score === total) {
    AppState.iitAcademy.conceptsCompleted = Math.min(AppState.iitAcademy.conceptsCompleted + 1, 45);
    AppState.iitAcademy.questionsSolved += total;
    AppState.iitAcademy.readinessScore = Math.min(AppState.iitAcademy.readinessScore + 2, 100);
    
    // Unlock Chemistry achievement as demo if they complete quiz
    if (!AppState.iitAcademy.achievements[2].unlocked) {
      AppState.iitAcademy.achievements[2].unlocked = true;
      setTimeout(() => {
        window.triggerAchievementUnlock("chemistry");
      }, 500);
    }
  }

  window.activeIITQuiz = null;
  AppState.iitAcademy.activeSubTab = "syllabus";
  updateStudentUI();
  switchView("iit-academy");
};

// Quit quiz session
window.quitQuizSession = function() {
  window.activeIITQuiz = null;
  switchView("iit-academy");
};

// Start mock test
window.startMockTest = function(mockId) {
  const mockNames = {
    "mock-1": "Mathematics Topic Test: Number Systems",
    "mock-2": "Physics Subject Test: Motion & Kinematics",
    "mock-3": "Logical Reasoning Olympiad Mock Exam",
    "mock-4": "All India Foundation Scholarship Test"
  };

  const mockQuestions = [
    { q: "What is the unit digit of 7^105?", options: ["1", "3", "7", "9"], ans: 2, exp: "Unit digits of 7 repeat in cycles of 4: 7^1=7, 7^2=9, 7^3=3, 7^4=1. 105 divided by 4 leaves remainder 1. So unit digit of 7^105 is unit digit of 7^1 = 7." },
    { q: "A body travels 4m due north and then 3m due east. Find the magnitude of resultant displacement?", options: ["7m", "5m", "1m", "25m"], ans: 1, exp: "Displacement vectors form a right-angled triangle. R = sqrt(4² + 3²) = sqrt(16 + 9) = sqrt(25) = 5 meters." },
    { q: "If A is B's brother, C is A's mother, D is C's father. How is B related to D's wife?", options: ["Grandson", "Granddaughter", "Grandchild", "Son"], ans: 2, exp: "D is grandfather of A and B. Hence D's wife is grandmother of B. Therefore B is D's wife's grandchild." },
    { q: "Solve: log_2(32) + log_3(27) = ?", options: ["5", "8", "15", "6"], ans: 1, exp: "log_2(32) = 5 because 2^5 = 32. log_3(27) = 3 because 3^3 = 27. 5 + 3 = 8." },
    { q: "Find the missing term in the series: 3, 8, 15, 24, ?, 48.", options: ["35", "36", "32", "40"], ans: 0, exp: "Difference increases as consecutive odd numbers: +5, +7, +9, +11. So 24 + 11 = 35." }
  ];

  window.activeIITMock = {
    id: mockId,
    name: mockNames[mockId] || "Mock Test Assessment",
    questions: mockQuestions,
    answers: [null, null, null, null, null],
    currentQuestionIdx: 0,
    timeRemaining: 120 // 2 minutes in seconds
  };

  // Launch countdown timer
  window.activeIITMock.timerInterval = setInterval(() => {
    if (!window.activeIITMock) return;
    window.activeIITMock.timeRemaining--;
    
    const min = Math.floor(window.activeIITMock.timeRemaining / 60);
    const sec = String(window.activeIITMock.timeRemaining % 60).padStart(2, '0');
    
    const timerEl = document.getElementById("mock-countdown-timer");
    if (timerEl) {
      timerEl.textContent = `${min}:${sec}`;
    }

    if (window.activeIITMock.timeRemaining <= 0) {
      clearInterval(window.activeIITMock.timerInterval);
      window.submitMockTestAnswers();
    }
  }, 1000);

  switchView("iit-academy");
};

// Select mock option
window.selectMockOption = function(idx) {
  const mock = window.activeIITMock;
  mock.answers[mock.currentQuestionIdx] = idx;
  switchView("iit-academy");
};

// Navigate mock questions
window.navigateMockQuestion = function(idx) {
  const mock = window.activeIITMock;
  if (idx < 0 || idx >= mock.questions.length) return;
  mock.currentQuestionIdx = idx;
  switchView("iit-academy");
};

// Quit mock test
window.quitMockTest = function() {
  if (window.activeIITMock && window.activeIITMock.timerInterval) {
    clearInterval(window.activeIITMock.timerInterval);
  }
  window.activeIITMock = null;
  switchView("iit-academy");
};

// Submit mock test answers
window.submitMockTestAnswers = function() {
  const mock = window.activeIITMock;
  if (!mock) return;
  
  if (mock.timerInterval) {
    clearInterval(mock.timerInterval);
  }

  let correctCount = 0;
  mock.questions.forEach((q, idx) => {
    if (mock.answers[idx] === q.ans) {
      correctCount++;
    }
  });

  const percentage = Math.round((correctCount / mock.questions.length) * 100);
  const score = correctCount * 8; // e.g. 8 marks per question
  
  AppState.iitAcademy.mockTestsCompleted++;
  AppState.iitAcademy.xp += 150;
  AppState.user.points += 100;
  AppState.iitAcademy.readinessScore = Math.min(AppState.iitAcademy.readinessScore + 3, 100);

  // Show detailed scorecard results
  const modalBody = document.getElementById("iit-modal-body");
  modalBody.innerHTML = `
    <div style="text-align:center; padding:20px 0; line-height:1.6;">
      <div style="font-size:3rem; margin-bottom:12px;">📊</div>
      <h3 style="font-size:1.3rem; font-weight:800; color:var(--text-primary); margin-bottom:4px;">Assessment Complete!</h3>
      <p style="color:var(--text-secondary); font-size:0.85rem; margin-bottom:20px;">Your scorecard for ${mock.name}</p>

      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; font-size:0.85rem; text-align:left; max-width:400px; margin: 0 auto 24px auto;">
        <div style="background:#f8fafc; padding:10px; border-radius:6px; border:1px solid var(--border-light);">
          <span style="font-size:0.65rem; color:var(--text-secondary); display:block;">Questions Attempted</span>
          <strong>${mock.answers.filter(a => a !== null).length} / ${mock.questions.length}</strong>
        </div>
        <div style="background:#f8fafc; padding:10px; border-radius:6px; border:1px solid var(--border-light);">
          <span style="font-size:0.65rem; color:var(--text-secondary); display:block;">Accuracy Rate</span>
          <strong style="color:${percentage >= 80 ? '#22c55e' : '#f59e0b'};">${percentage}%</strong>
        </div>
        <div style="background:#f8fafc; padding:10px; border-radius:6px; border:1px solid var(--border-light);">
          <span style="font-size:0.65rem; color:var(--text-secondary); display:block;">All India Rank</span>
          <strong>#14 / 850 Candidates</strong>
        </div>
        <div style="background:#f8fafc; padding:10px; border-radius:6px; border:1px solid var(--border-light);">
          <span style="font-size:0.65rem; color:var(--text-secondary); display:block;">Points Awarded</span>
          <strong style="color:#7c3aed;">+150 XP (+100 Points)</strong>
        </div>
      </div>

      <div style="background:rgba(34,197,94,0.03); border-left:4px solid #22c55e; border-radius: 0 var(--radius-md) var(--radius-md) 0; padding:14px; text-align:left; max-width:400px; margin:0 auto; font-size:0.8rem; color:#15803d; margin-bottom:20px;">
        <strong>Tutor Suggestions:</strong> Excellent analytical reasoning accuracy! Direct focus to chemistry compounds and periodic table parameters to increase overall readiness indicator.
      </div>

      <button class="btn btn-login" style="width:auto; padding:10px 30px;" onclick="window.closeIITModal()">Claim Scorecard</button>
    </div>
  `;

  window.activeIITMock = null;
  AppState.iitAcademy.activeSubTab = "mocktest";
  updateStudentUI();
  
  // Show modal report
  document.getElementById("iit-modal-overlay").classList.remove("hide");
  switchView("iit-academy");
};

// Start Daily IIT Challenge
window.startDailyChallenge = function(subjId) {
  const challenge = AppState.iitAcademy.dailyChallenges[subjId];
  if (!challenge) return;

  const names = {
    math: "Mathematics Challenge",
    physics: "Physics Challenge",
    chemistry: "Chemistry Challenge",
    reasoning: "Logic Challenge"
  };

  let optionsHTML = "";
  challenge.options.forEach((opt, idx) => {
    let classes = "quiz-option-btn";
    let statusChar = String.fromCharCode(65 + idx);
    
    if (challenge.solved && idx === challenge.ans) {
      classes += " correct";
    }

    optionsHTML += `
      <button class="${classes}" onclick="window.submitDailyChallengeAnswer('${subjId}', ${idx})" ${challenge.solved ? 'disabled' : ''}>
        <span class="option-indicator">${statusChar}</span>
        <span>${opt}</span>
      </button>
    `;
  });

  const modalBody = document.getElementById("iit-modal-body");
  modalBody.innerHTML = `
    <div style="padding:10px 0;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <h3 style="font-size:1.15rem; font-weight:800; color:var(--text-primary); margin:0;">Daily Challenge: ${names[subjId]}</h3>
        <span style="font-size:0.75rem; font-weight:700; color:#F59E0B;">Reward: +50 XP</span>
      </div>

      <div style="background:#f8fafc; border:1px solid var(--border-light); padding:16px; border-radius:6px; font-weight:600; margin-bottom:18px; font-size:0.92rem; line-height:1.4;">
        ${challenge.q}
      </div>

      <div class="quiz-options-list">
        ${optionsHTML}
      </div>

      ${challenge.solved ? `
        <div class="quiz-explanation-box">
          <strong>Daily Solution Explanations:</strong><br>
          ${challenge.exp}
        </div>
      ` : ''}

      <div style="display:flex; justify-content:flex-end; margin-top:20px; border-top:1px solid var(--border-light); padding-top:12px;">
        <button class="btn btn-secondary" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px;" onclick="window.closeIITModal()">Close</button>
      </div>
    </div>
  `;

  document.getElementById("iit-modal-overlay").classList.remove("hide");
};

// Submit Daily Challenge Answer
window.submitDailyChallengeAnswer = function(subjId, idx) {
  const challenge = AppState.iitAcademy.dailyChallenges[subjId];
  if (!challenge || challenge.solved) return;

  challenge.solved = true;
  if (idx === challenge.ans) {
    AppState.iitAcademy.xp += 50;
    AppState.user.points += 50;
    AppState.iitAcademy.streak++;
    showToast("success", "Correct! +50 XP awarded. Daily streak incremented.");
  } else {
    showToast("danger", "Incorrect answer. Review solution details.");
  }

  updateStudentUI();
  window.closeIITModal();
  switchView("iit-academy");
  
  // Re-open daily challenge in solved state
  setTimeout(() => {
    window.startDailyChallenge(subjId);
  }, 100);
};

// Start Action on AI recommendation
window.startRecommendationAction = function(recName) {
  if (recName.includes("Algebra")) {
    window.openTopicLearningCenter("maths", "Algebra Basics");
  } else if (recName.includes("Motion")) {
    window.openTopicLearningCenter("physics", "Motion");
  } else if (recName.includes("Reactions")) {
    window.openTopicLearningCenter("chemistry", "Chemical Reactions");
  } else if (recName.includes("Coding")) {
    window.openTopicLearningCenter("logic", "Coding-Decoding");
  } else {
    // default mock test
    AppState.iitAcademy.activeSubTab = "mocktest";
    switchView("iit-academy");
  }
};

// Trigger Celebratory modal overlay
window.triggerAchievementUnlock = function(achId) {
  const ach = AppState.iitAcademy.achievements.find(a => a.id === achId);
  if (!ach) return;

  document.getElementById("unlock-badge-icon").textContent = ach.icon;
  document.getElementById("unlock-badge-title").textContent = ach.name;
  document.getElementById("unlock-badge-desc").textContent = ach.desc;
  
  AppState.iitAcademy.xp += 200;
  updateStudentUI();

  document.getElementById("achievement-unlock-overlay").classList.remove("hide");
};

// Close Achievement Overlay
window.closeAchievementOverlay = function() {
  document.getElementById("achievement-unlock-overlay").classList.add("hide");
};

// Submit Teacher custom question form
window.submitTeacherQuestion = function(e) {
  e.preventDefault();

  const subj = document.getElementById("teacher-q-subject").value;
  const text = document.getElementById("teacher-q-text").value.trim();
  const opt0 = document.getElementById("teacher-q-opt0").value.trim();
  const opt1 = document.getElementById("teacher-q-opt1").value.trim();
  const opt2 = document.getElementById("teacher-q-opt2").value.trim();
  const opt3 = document.getElementById("teacher-q-opt3").value.trim();
  const ans = parseInt(document.getElementById("teacher-q-ans").value);
  const exp = document.getElementById("teacher-q-exp").value.trim();

  if (!text || !opt0 || !opt1 || !opt2 || !opt3 || !exp) return;

  const newQ = {
    subject: subj,
    q: text,
    options: [opt0, opt1, opt2, opt3],
    ans: ans,
    exp: exp
  };

  AppState.iitAcademy.teacherQuestions.push(newQ);
  showToast("success", "Custom practice question successfully loaded into virtual databases.");
  
  // Clear inputs
  document.getElementById("teacher-q-text").value = "";
  document.getElementById("teacher-q-opt0").value = "";
  document.getElementById("teacher-q-opt1").value = "";
  document.getElementById("teacher-q-opt2").value = "";
  document.getElementById("teacher-q-opt3").value = "";
  document.getElementById("teacher-q-exp").value = "";
  
  switchView("iit-academy");
};

// =========================================================================
// 27. NEET FOUNDATION ACADEMY CONTROLLER & TEMPLATES
// =========================================================================

// Global trackers for NEET Academy state
window.selectedNEETSubject = null;
window.activeNEETTopic = null;
window.activeNEETQuiz = null;
window.activeNEETMock = null;
window.activeOrganName = null;
window.vocabIndex = 0;
window.healthIndexScore = null;

// Rich topic details database with biology and medical curriculum content
const NEETTopicDB = {
  biology: {
    "Cell Structure": {
      overview: "Introduction to cells, cell theory, eukaryotic vs prokaryotic cells, organelle structures, and membrane transport.",
      difficulty: "Medium",
      time: "45 mins",
      notes: "The cell is the basic structural and functional unit of life. Cell theory states that all living organisms are made of cells. Eukaryotes have membrane-bound nuclei and organelles, while prokaryotes lack them. Key organelles include the nucleus (directs activities), mitochondria (ATP synthesis), and ribosomes (protein synthesis).",
      diagram: `<svg viewBox="0 0 100 100" style="width:120px; height:120px; margin: 10px auto; display:block;">
        <circle cx="50" cy="50" r="45" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <circle cx="50" cy="50" r="15" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
        <circle cx="50" cy="50" r="6" fill="#f97316"/>
        <ellipse cx="40" cy="30" rx="12" ry="6" fill="#a7f3d0" stroke="#059669" stroke-width="1" transform="rotate(15 40 30)"/>
        <ellipse cx="65" cy="65" rx="12" ry="6" fill="#a7f3d0" stroke="#059669" stroke-width="1" transform="rotate(-30 65 65)"/>
        <line x1="30" y1="27" x2="36" y2="33" stroke="#047857" stroke-width="1"/>
        <line x1="60" y1="62" x2="66" y2="68" stroke="#047857" stroke-width="1"/>
        <circle cx="70" cy="30" r="2" fill="#334155"/>
        <circle cx="75" cy="35" r="2" fill="#334155"/>
        <circle cx="30" cy="70" r="2" fill="#334155"/>
      </svg>`,
      formula: "\\text{Cell Size Ratio} = \\frac{\\text{Surface Area}}{\\text{Volume}}",
      examples: [
        { q: "Explain why a high surface-area-to-volume ratio is beneficial to cells.", a: "It maximizes diffusion efficiency, allowing nutrients to enter and metabolic wastes to exit the cell membrane at rates sufficient to sustain cellular metabolism." },
        { q: "Differentiate between ribosomes found in prokaryotes vs eukaryotes.", a: "Prokaryotes contain 70S ribosomes (comprising 50S and 30S subunits), whereas eukaryotes contain larger 80S ribosomes (comprising 60S and 40S subunits) in their cytoplasm." }
      ],
      tricks: "Remember mitochondria as the cell's battery pack (synthesizes ATP), and lysosomes as the cellular garbage disposal (contains digestive enzymes).",
      mistakes: "Confusing plant and animal cells: plant cells have rigid cell walls and chloroplasts; animal cells lack them but have centrioles.",
      questions: [
        { q: "Which of the following organelles contains digestive enzymes responsible for intracellular hydrolysis?", options: ["Ribosome", "Lysosome", "Mitochondria", "Endoplasmic Reticulum"], ans: 1, exp: "Lysosomes contain acid hydrolase enzymes that break down cellular debris, worn-out organelles, and engulfed pathogens." },
        { q: "What is the primary lipid component forming the core bilayer of cell membranes?", options: ["Triglycerides", "Cholesterol", "Phospholipids", "Glycoproteins"], ans: 2, exp: "Phospholipids form the stable fluid bilayer with hydrophilic phosphate heads facing outward and hydrophobic fatty acid tails facing inward." }
      ]
    }
  },
  anatomy: {
    "Circulatory System": {
      overview: "Human cardiovascular anatomy, double circulation pathways, cardiac cycle, and electrical conduction of the heart.",
      difficulty: "Hard",
      time: "60 mins",
      notes: "The human circulatory system is closed and exhibits double circulation: pulmonary circuit (to lungs) and systemic circuit (to body). The heart has four chambers. Electrical impulses originate at the Sinoatrial (SA) node, travel to the Atrioventricular (AV) node, Bundle of His, and Purkinje fibers to trigger coordinated cardiac contraction.",
      diagram: `<svg viewBox="0 0 100 100" style="width:120px; height:120px; margin: 10px auto; display:block;">
        <path d="M50 85 C15 55 20 20 50 40 C80 20 85 55 50 85 Z" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
        <path d="M50 40 V85" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 3"/>
        <path d="M35 55 H65" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3 3"/>
        <circle cx="70" cy="35" r="5" fill="#3b82f6" opacity="0.8"/>
        <circle cx="30" cy="35" r="5" fill="#ef4444" opacity="0.8"/>
        <text x="50" y="55" font-size="6" text-anchor="middle" fill="#991b1b" font-weight="700">Heart Chambers</text>
      </svg>`,
      formula: "\\text{Cardiac Output } (CO) = \\text{Heart Rate } (HR) \\times \\text{Stroke Volume } (SV)",
      examples: [
        { q: "Trace the path of oxygenated blood entering the heart from the lungs.", a: "Oxygenated blood flows from pulmonary veins -> Left Atrium -> Bicuspid/Mitral Valve -> Left Ventricle -> Aortic Valve -> Aorta to systemic circulation." },
        { q: "Why is the muscular wall of the left ventricle significantly thicker than that of the right ventricle?", a: "The left ventricle must pump blood throughout the entire systemic body loop, which presents high vascular resistance, requiring high force generation." }
      ],
      tricks: "Arteries carry blood Away from the heart (A for Away). Veins bring blood back to the heart. Exception: Pulmonary artery carries deoxygenated blood.",
      mistakes: "Confusing the SA node with the AV node. The SA node is the primary pacemaker that sets the default contracting rhythm.",
      questions: [
        { q: "Which heart valve prevents the backflow of blood from the left ventricle into the left atrium?", options: ["Tricuspid Valve", "Bicuspid (Mitral) Valve", "Pulmonary Valve", "Aortic Valve"], ans: 1, exp: "The bicuspid/mitral valve sits between the left atrium and left ventricle, closing during ventricular systole to prevent backflow." },
        { q: "In an ECG graph reading, what does the QRS complex wave represent?", options: ["Atrial Depolarization", "Ventricular Depolarization", "Atrial Repolarization", "Ventricular Repolarization"], ans: 1, exp: "The QRS complex corresponds to the electrical depolarization of ventricles, leading to ventricular contraction." }
      ]
    }
  }
};

// Anatomy Organ Explorer Database
const NEETOrganDB = {
  brain: {
    title: "The Human Brain",
    specialty: "Neurology",
    system: "Nervous System",
    description: "The primary control center of the central nervous system, coordinating sensory inputs, muscle contractions, reasoning, and memory retrieval.",
    stats: "Weight: ~1.4kg | Neurons: ~86 Billion | Energy Consumption: 20% of Body Total",
    fields: "Neurosurgeon, Neurologist, Cognitive Scientist",
    svg: `<svg viewBox="0 0 100 100" class="spinning-dna">
      <path d="M50 20 C30 20 20 30 20 45 C20 60 35 65 45 75 C47 77 50 80 50 80 C50 80 53 77 55 75 C65 65 80 60 80 45 C80 30 70 20 50 20 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="2"/>
      <path d="M50 20 Q40 35 50 45 T50 75" fill="none" stroke="#db2777" stroke-width="1.5"/>
      <path d="M30 40 C35 45 45 45 50 45" fill="none" stroke="#db2777" stroke-width="1"/>
      <path d="M70 40 C65 45 55 45 50 45" fill="none" stroke="#db2777" stroke-width="1"/>
      <circle cx="50" cy="45" r="4" fill="#be185d"/>
    </svg>`
  },
  heart: {
    title: "The Human Heart",
    specialty: "Cardiology",
    system: "Circulatory System",
    description: "A muscular pumping organ responsible for circulating oxygenated and nutrient-rich blood throughout arterial networks to maintain life.",
    stats: "Avg Beats/Min: 72 | Daily Pumps: ~7,500 Liters | Size: Closed Fist Size",
    fields: "Cardiologist, Cardiothoracic Surgeon, Perfusionist",
    svg: `<svg viewBox="0 0 100 100" class="spinning-dna">
      <path d="M12 35 C12 15 35 10 50 30 C65 10 88 15 88 35 C88 60 55 80 50 85 C45 80 12 60 12 35 Z" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
      <path d="M50 30 V85" stroke="#dc2626" stroke-width="1" stroke-dasharray="2 2"/>
      <circle cx="35" cy="45" r="4" fill="#dc2626"/>
      <circle cx="65" cy="45" r="4" fill="#3b82f6"/>
    </svg>`
  },
  lungs: {
    title: "The Lungs",
    specialty: "Pulmonology",
    system: "Respiratory System",
    description: "Paired organs facilitating oxygen absorption from inhaled air into capillaries, and excreting carbon dioxide waste via alveoli clusters.",
    stats: "Alveoli Count: ~480 Million | Surface Area: ~70 sq meters | Daily Breaths: ~20,000",
    fields: "Pulmonologist, Thoracic Surgeon, Respiratory Therapist",
    svg: `<svg viewBox="0 0 100 100" class="spinning-dna">
      <path d="M48 20 C35 20 25 35 25 55 C25 75 35 80 48 80 Z" fill="#ffe4e6" stroke="#f43f5e" stroke-width="2"/>
      <path d="M52 20 C65 20 75 35 75 55 C75 75 65 80 52 80 Z" fill="#ffe4e6" stroke="#f43f5e" stroke-width="2"/>
      <path d="M50 15 V45" stroke="#94a3b8" stroke-width="2"/>
      <path d="M50 45 L38 55" stroke="#94a3b8" stroke-width="1.5"/>
      <path d="M50 45 L62 55" stroke="#94a3b8" stroke-width="1.5"/>
    </svg>`
  },
  stomach: {
    title: "The Stomach",
    specialty: "Gastroenterology",
    system: "Digestive System",
    description: "A J-shaped organ that initiates protein digestion through mechanical churning and enzymatic action of Pepsin under highly acidic HCl environments.",
    stats: "Acid pH: 1.5 - 3.5 | Volume Capacity: ~1.5 Liters | Chyme Duration: 2-4 Hours",
    fields: "Gastroenterologist, Bariatric Surgeon, Clinical Nutritionist",
    svg: `<svg viewBox="0 0 100 100" class="spinning-dna">
      <path d="M30 30 C30 30 45 20 60 30 C75 40 70 70 50 80 C30 90 20 60 30 30 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
      <path d="M35 20 L32 30" stroke="#ea580c" stroke-width="2"/>
      <path d="M45 78 L52 88" stroke="#ea580c" stroke-width="2"/>
    </svg>`
  },
  kidneys: {
    title: "The Kidneys",
    specialty: "Nephrology",
    system: "Excretory System",
    description: "Bean-shaped organs consisting of nephrons that filter nitrogenous wastes from the bloodstream, regulate osmotic water balances, and control pH.",
    stats: "Nephrons/Kidney: ~1 Million | Daily Blood Filtered: 180 Liters | Daily Urine Output: 1.5L",
    fields: "Nephrologist, Transplant Surgeon, Dialysis Specialist",
    svg: `<svg viewBox="0 0 100 100" class="spinning-dna">
      <path d="M35 30 C20 40 25 70 35 75 C40 70 40 40 35 30 Z" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
      <path d="M65 30 C80 40 75 70 65 75 C60 70 60 40 65 30 Z" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
      <path d="M36 50 H64" stroke="#3b82f6" stroke-width="1.5" opacity="0.6"/>
    </svg>`
  }
};

// Medical terms dictionary
const NEETVocabList = [
  { term: "Myocardial Infarction", definition: "A clinical term for a heart attack; occurs when oxygenated blood flow to a coronary heart muscle segment is blocked, causing cell necrosis." },
  { term: "Homeostasis", definition: "The self-regulating physiological process by which biological systems maintain steady, stable internal environments despite external changes." },
  { term: "Mitosis", definition: "Somatic cell division wherein a single parent cell duplicates its DNA chromosomes to yield two genetically identical daughter cells." },
  { term: "Erythrocyte", definition: "Red blood cell containing hemoglobin molecules specialized for carrying oxygen from respiratory alveoli to all tissues." },
  { term: "Pathogen", definition: "Any infectious micro-organism (virus, bacterium, fungus, protozoan, or parasite) capable of causing disease in its host organism." }
];

// Specialization catalog
const NEETSpecialtyList = [
  { name: "Cardiology", role: "Specializes in heart disorders, coronary circulation, and blood pressure anomalies.", residency: "3 Years Fellowship", gear: "Stethoscope, ECG, Angiography" },
  { name: "Neurology", role: "Treats diseases of the central nervous system, brain, spinal cord, and motor nerves.", residency: "4 Years Residency", gear: "Reflex Hammer, EEG, MRI Scanners" },
  { name: "Pediatrics", role: "Manages healthcare, clinical growth, immunizations, and developmental stages in infants and children.", residency: "3 Years Residency", gear: "Pediatric Stethoscope, Growth Charts" },
  { name: "Orthopedics", role: "Focuses on skeletal system corrections, bone fractures, ligament tears, and joint replacements.", residency: "5 Years Residency", gear: "Surgical Drills, X-Rays, Casts & Braces" },
  { name: "Oncology", role: "Specializes in tumor diagnostics, cancer mutations, biopsy analysis, and chemotherapeutics.", residency: "3 Years Fellowship", gear: "Biopsy Needles, PET-CT scans, Infusers" }
];

// NEET Topic detail logic fallback getter
function getNEETTopicDetails(subjectId, topicName) {
  if (NEETTopicDB[subjectId] && NEETTopicDB[subjectId][topicName]) {
    return NEETTopicDB[subjectId][topicName];
  }
  
  const difficultyLevels = ["Easy", "Medium", "Hard", "Olympiad"];
  const diff = difficultyLevels[Math.abs(topicName.length) % 4];
  const time = (25 + (topicName.length * 2) % 35) + " mins";
  
  return {
    overview: `Deep dive into advanced concepts of ${topicName} designed specifically for NTSE, Olympiads, and early competitive NEET foundation preparation.`,
    difficulty: diff,
    time: time,
    notes: `The topic of **${topicName}** involves understanding biological structures, chemical layouts, and physiological integrations in living organisms. In competitive examinations, direct diagram identification is frequently paired with cell metabolic coordinates. Always sketch clean biological structures and list pathway inputs before resolving MCQs.`,
    diagram: `<svg viewBox="0 0 100 100" class="spinning-dna" style="width:90px; height:90px; margin: 10px auto; display:block;"><path d="M20,50 Q50,20 80,50 T20,50" fill="none" stroke="#10b981" stroke-width="3"/><path d="M20,50 Q50,80 80,50 T20,50" fill="none" stroke="#06b6d4" stroke-width="3"/><circle cx="50" cy="50" r="10" fill="#059669"/></svg>`,
    formula: `\\text{Glucose } (C_6H_{12}O_6) + 6O_2 \\xrightarrow{\\text{Enzymes}} 6CO_2 + 6H_2O + 36 \\text{ ATP}`,
    examples: [
      { q: `Explain the physiological adaptation of ${topicName} in human homeostasis.`, a: `Adaptations are governed by negative feedback loops. Under stress, coordinate sensors trigger hormonal signals to adjust metabolic inputs, returning the body parameter to baseline.` },
      { q: `What is the cellular rate-limiting reaction in ${topicName} transport?`, a: `Driven by membrane carrier proteins. Transport rates saturate at high substrate concentrations when all protein binding channels are occupied (Vmax reached).` }
    ],
    tricks: "Use mnemonics to memorize kingdom classifications and anatomy pathways. Remember: King Philip Came Over For Good Soup (Kingdom, Phylum, Class, Order, Family, Genus, Species).",
    mistakes: "Confusing active transport (requires ATP energy) with passive diffusion (driven by gradient). Misspelling anatomical terminology which changes clinical meaning.",
    questions: [
      { q: `Which biological system represents the highest degree of structural integration in ${topicName}?`, options: ["Tissues", "Organs", "Organ Systems", "Organisms"], ans: 3, exp: "Organisms integrate multiple organ systems, forming the highest level of physiological coordination and independent life." },
      { q: `What is the chemical solvent baseline supporting all biochemical reactions in ${topicName}?`, options: ["Lipids", "Glucose", "Water", "Salts"], ans: 2, exp: "Water is the universal solvent, providing the aqueous medium necessary for enzyme actions, cellular transport, and structural integrity." }
    ]
  };
}

// Router switcher HTML generator
function getNEETAcademyHTML() {
  const activeTab = AppState.neetAcademy.activeSubTab;

  let tabHTML = "";
  switch (activeTab) {
    case "dashboard":
      tabHTML = getNEETDashboardTabHTML();
      break;
    case "syllabus":
      tabHTML = getNEETSyllabusTabHTML();
      break;
    case "practice":
      tabHTML = getNEETPracticeTabHTML();
      break;
    case "mocktest":
      tabHTML = getNEETMockTestTabHTML();
      break;
    case "analytics":
      tabHTML = getNEETAnalyticsTabHTML();
      break;
    case "leaderboard":
      tabHTML = getNEETLeaderboardTabHTML();
      break;
    case "parent":
      tabHTML = getNEETParentTabHTML();
      break;
    case "teacher":
      tabHTML = getNEETTeacherTabHTML();
      break;
    default:
      tabHTML = getNEETDashboardTabHTML();
  }

  return `
    <div class="iit-container animate-fade" style="border-left: 4px solid #10b981;">
      <!-- Premium Medical Hero Header -->
      <div class="neet-header-card">
        <div class="neet-header-content">
          <h1 class="neet-header-title">NEET Foundation Academy</h1>
          <p class="neet-header-subtitle">Build strong medical science foundations from an early stage. Specialized training in Biology, Human Physiology, Organic Chemistry & Physics for future doctors.</p>
        </div>
        <div class="neet-header-illustration">
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="neetHeroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#34D399" />
                <stop offset="100%" stop-color="#10B981" />
              </linearGradient>
              <linearGradient id="neetHeroGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#06B6D4" />
                <stop offset="100%" stop-color="#0891B2" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="70" stroke="url(#neetHeroGrad1)" stroke-width="2" stroke-dasharray="10 6" class="spinning" style="transform-origin:center; animation: rotation 15s linear infinite;"/>
            <path d="M100 40 L100 160 M70 60 L130 60 M60 100 L140 100 M70 140 L130 140" stroke="url(#neetHeroGrad1)" stroke-width="2"/>
            <path d="M100 30 Q120 70 100 110 T100 190" fill="none" stroke="url(#neetHeroGrad2)" stroke-width="3" opacity="0.6"/>
            <path d="M100 30 Q80 70 100 110 T100 190" fill="none" stroke="url(#neetHeroGrad1)" stroke-width="3" opacity="0.6"/>
            <circle cx="100" cy="100" r="14" fill="#059669"/>
            <path d="M95 100 H105 M100 95 V105" stroke="#ffffff" stroke-width="2"/>
          </svg>
        </div>
      </div>

      <!-- NEET Module Tabs -->
      <div class="iit-nav-tabs">
        <button class="iit-tab-btn neet-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}" data-neet-subtab="dashboard">Dashboard</button>
        <button class="iit-tab-btn neet-tab-btn ${activeTab === 'syllabus' ? 'active' : ''}" data-neet-subtab="syllabus">Medical Roadmap</button>
        <button class="iit-tab-btn neet-tab-btn ${activeTab === 'practice' ? 'active' : ''}" data-neet-subtab="practice">Practice Center</button>
        <button class="iit-tab-btn neet-tab-btn ${activeTab === 'mocktest' ? 'active' : ''}" data-neet-subtab="mocktest">Medical Mock Tests</button>
        <button class="iit-tab-btn neet-tab-btn ${activeTab === 'analytics' ? 'active' : ''}" data-neet-subtab="analytics">Analytics</button>
        <button class="iit-tab-btn neet-tab-btn ${activeTab === 'leaderboard' ? 'active' : ''}" data-neet-subtab="leaderboard">Leaderboard & Badges</button>
        <button class="iit-tab-btn neet-tab-btn ${activeTab === 'parent' ? 'active' : ''}" data-neet-subtab="parent">Parent Insights</button>
        <button class="iit-tab-btn neet-tab-btn ${activeTab === 'teacher' ? 'active' : ''}" data-neet-subtab="teacher">Teacher Portal</button>
      </div>

      <!-- Tab Content Area -->
      <div id="neet-tab-content-panel">
        ${tabHTML}
      </div>
    </div>
  `;
}

// TAB 1: DASHBOARD
function getNEETDashboardTabHTML() {
  const state = AppState.neetAcademy;

  let recsHTML = "";
  state.recommendations.forEach((rec, idx) => {
    const icons = ["🧬", "🫁", "🌱", "🔬", "💊"];
    const icon = icons[idx % icons.length];
    recsHTML += `
      <div class="card card-hover-lift" style="padding:14px; border:1px solid var(--border-light); display:flex; align-items:center; gap:12px; margin-bottom:10px;">
        <span style="font-size:1.3rem;">${icon}</span>
        <div style="flex:1;">
          <h4 style="font-size:0.85rem; font-weight:700; color:var(--text-primary);">${rec}</h4>
          <p style="font-size:0.7rem; color:var(--text-secondary); margin-top:2px;">Personalized for Alexander based on weak diagram scores.</p>
        </div>
        <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px; border-color:#10b981; color:#10b981; background:rgba(16,185,129,0.05);" onclick="window.startNEETRec('${rec}')">Start ➜</button>
      </div>
    `;
  });

  // Organ cards
  let organHTML = "";
  Object.keys(NEETOrganDB).forEach(key => {
    const org = NEETOrganDB[key];
    organHTML += `
      <div class="card card-hover-lift" style="padding:16px; text-align:center; cursor:pointer; border:1px solid ${window.activeOrganName === key ? '#10b981' : 'var(--border-light)'};" onclick="window.selectOrgan('${key}')">
        <div class="organ-card-3d-visual">
          ${org.svg}
        </div>
        <h4 style="font-size:0.85rem; font-weight:800; color:var(--text-primary);">${org.title}</h4>
        <span style="font-size:0.65rem; color:#059669; font-weight:700; background:rgba(16,185,129,0.06); padding:2px 6px; border-radius:10px; display:inline-block; margin-top:4px;">${org.system}</span>
      </div>
    `;
  });

  // Current vocab term
  const term = NEETVocabList[window.vocabIndex];

  return `
    <div class="neet-dashboard-tab animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <!-- Stats Overview Grid -->
      <div class="iit-overview-grid">
        <!-- NEET Readiness Score (Double Wide) -->
        <div class="iit-stat-card" style="grid-column: span 2; display: flex; flex-direction: column; align-items: stretch; gap: 8px; border-bottom: 2px solid #10b981;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="iit-stat-icon" style="background: rgba(16, 185, 129, 0.08); color: #10b981; width: 36px; height: 36px;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:18px;height:18px;"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              </div>
              <span style="font-size:0.8rem; font-weight:700; color:var(--text-secondary);">NEET Readiness Score</span>
            </div>
            <strong style="font-size:1.3rem; color:#10b981;">${state.readinessScore}%</strong>
          </div>
          <div class="progress-bar-bg" style="height:8px;">
            <div class="progress-bar-fill" style="width:${state.readinessScore}%; background:linear-gradient(90deg, #10b981, #06b6d4); box-shadow:0 0 8px rgba(16,185,129,0.4);"></div>
          </div>
          <p style="font-size:0.65rem; color:var(--text-secondary); margin:0;">Calculated from physiological anatomy identification accuracy & biochemistry quiz scores.</p>
        </div>

        <!-- Concept Mastery -->
        <div class="iit-stat-card" style="border-bottom: 2px solid #10b981;">
          <div class="iit-stat-icon" style="background: rgba(16, 185, 129, 0.08); color: #10b981;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.conceptsCompleted} / 72</div>
            <div class="iit-stat-label">Concept Mastery</div>
          </div>
        </div>

        <!-- Practice Questions Solved -->
        <div class="iit-stat-card" style="border-bottom: 2px solid #10b981;">
          <div class="iit-stat-icon" style="background: rgba(16, 185, 129, 0.08); color: #10b981;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.questionsSolved}</div>
            <div class="iit-stat-label">Questions Solved</div>
          </div>
        </div>

        <!-- Mock Tests Completed -->
        <div class="iit-stat-card" style="border-bottom: 2px solid #10b981;">
          <div class="iit-stat-icon" style="background: rgba(16, 185, 129, 0.08); color: #10b981;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.mockTestsCompleted}</div>
            <div class="iit-stat-label">Mocks Completed</div>
          </div>
        </div>

        <!-- Learning Streak -->
        <div class="iit-stat-card" style="border-bottom: 2px solid #ef4444;">
          <div class="iit-stat-icon" style="background: rgba(239, 68, 68, 0.08); color: #ef4444;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.streak} Days 🔥</div>
            <div class="iit-stat-label">Learning Streak</div>
          </div>
        </div>

        <!-- Weekly Study Hours -->
        <div class="iit-stat-card" style="border-bottom: 2px solid #10b981;">
          <div class="iit-stat-icon" style="background: rgba(16, 185, 129, 0.08); color: #10b981;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px;height:22px;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></div>
          <div class="iit-stat-info">
            <div class="iit-stat-num">${state.studyHours} hrs</div>
            <div class="iit-stat-label">Weekly Study Hours</div>
          </div>
        </div>

        <!-- Biology Progress -->
        <div class="iit-stat-card" style="border-bottom: 2px solid #10b981; display:flex; flex-direction:column; align-items:stretch; gap:6px; justify-content:center;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="font-size:1.1rem; filter:drop-shadow(0 0 2px rgba(16,185,129,0.3));">🧬</span>
              <span class="iit-stat-label" style="font-weight:700;">Biology Progress</span>
            </div>
            <strong style="font-size:0.95rem; color:#10b981;">64%</strong>
          </div>
          <div class="progress-bar-bg" style="height:4px; margin-top:2px;">
            <div class="progress-bar-fill" style="width:64%; background:#10b981;"></div>
          </div>
        </div>

        <!-- Physics Progress -->
        <div class="iit-stat-card" style="border-bottom: 2px solid #3b82f6; display:flex; flex-direction:column; align-items:stretch; gap:6px; justify-content:center;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="font-size:1.1rem; filter:drop-shadow(0 0 2px rgba(59,130,246,0.3));">⚛️</span>
              <span class="iit-stat-label" style="font-weight:700;">Physics Progress</span>
            </div>
            <strong style="font-size:0.95rem; color:#3b82f6;">30%</strong>
          </div>
          <div class="progress-bar-bg" style="height:4px; margin-top:2px;">
            <div class="progress-bar-fill" style="width:30%; background:#3b82f6;"></div>
          </div>
        </div>

        <!-- Chemistry Progress -->
        <div class="iit-stat-card" style="border-bottom: 2px solid #8b5cf6; display:flex; flex-direction:column; align-items:stretch; gap:6px; justify-content:center;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="font-size:1.1rem; filter:drop-shadow(0 0 2px rgba(139,92,246,0.3));">🧪</span>
              <span class="iit-stat-label" style="font-weight:700;">Chemistry Progress</span>
            </div>
            <strong style="font-size:0.95rem; color:#8b5cf6;">50%</strong>
          </div>
          <div class="progress-bar-bg" style="height:4px; margin-top:2px;">
            <div class="progress-bar-fill" style="width:50%; background:#8b5cf6;"></div>
          </div>
        </div>
      </div>

      <!-- Main Columns: Daily challenge + recommendations -->
      <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:24px;">
        <!-- Left: Daily challenge -->
        <div class="daily-medical-box">
          <div class="daily-medical-details">
            <h3 class="daily-medical-title">Daily Medical Challenge <span>+50 XP</span></h3>
            <p class="daily-medical-desc">Complete diagnostic identification questions in Physiology, Anatomy, Botany, and Biochemistry to earn badges.</p>
            
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px;" onclick="window.startMedicalChallenge('biology')">🧬 Biology Challenge</button>
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px;" onclick="window.startMedicalChallenge('anatomy')">🫁 Human Body Challenge</button>
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px;" onclick="window.startMedicalChallenge('medical')">🩺 Medical Science Quiz</button>
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px;" onclick="window.startMedicalChallenge('diagram')">🏷️ Diagram Identification</button>
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px;" onclick="window.startMedicalChallenge('disease')">🦠 Disease Awareness</button>
              <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.75rem; border-radius:6px;" onclick="window.startMedicalChallenge('health')">🍎 Health Knowledge</button>
            </div>
          </div>
          <div class="daily-challenge-action">
            <div class="unlock-badge-large" style="margin:0; font-size:2.5rem; background:rgba(255,255,255,0.1); border-color:rgba(255,255,255,0.2);">🩺</div>
          </div>
        </div>

        <!-- Right: Recommendations -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="margin-bottom:14px; font-size:1.05rem; display:flex; align-items:center; gap:8px; color:#10b981;">
            <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" style="width:20px;height:20px;"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"></path></svg>
            AI Study Prescription
          </h3>
          <div class="recommendations-list">
            ${recsHTML}
          </div>
        </div>
      </div>

      <!-- Human Anatomy Explorer -->
      <div class="card" style="padding:24px;">
        <h3 class="section-title" style="font-size:1.1rem; color:#059669; display:flex; align-items:center; gap:10px;">
          <span>🫁</span> Human Anatomy Explorer
        </h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:20px;">Interact with core organ card systems to inspect physiological functions and clinical career branches.</p>
        
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap:20px; margin-bottom:20px;">
          ${organHTML}
        </div>

        <div id="anatomy-selected-detail-panel" style="background:#f0fdf4; border:1px solid #a7f3d0; border-radius:12px; padding:20px; ${window.activeOrganName ? '' : 'display:none;'}">
          <!-- Populated dynamically -->
          ${window.activeOrganName ? getOrganDetailHTML(window.activeOrganName) : ''}
        </div>
      </div>

      <!-- Lower Widgets Row: Vocab Builder + Health tracker + Careers -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:24px;">
        <!-- Left: Medical Vocabulary Flashcards -->
        <div class="card" style="padding:24px; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <h3 class="section-title" style="font-size:1rem; color:#10b981; margin-bottom:6px;">Medical Terminology Builder</h3>
            <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:14px;">Tap card to flip and view the clinical definition.</p>
            
            <div class="vocab-flashcard" id="vocab-flashcard-box" onclick="window.flipVocabCard()">
              <div class="vocab-flashcard-inner" id="vocab-inner-box">
                <div class="vocab-front">
                  <span style="font-size:1.8rem; margin-bottom:6px;">🩺</span>
                  <h4 style="font-size:1.15rem; font-weight:800; margin:0;">${term.term}</h4>
                </div>
                <div class="vocab-back">
                  <p style="font-size:0.82rem; line-height:1.4; margin:0;">${term.definition}</p>
                </div>
              </div>
            </div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.7rem; color:var(--text-secondary);">Term ${window.vocabIndex + 1} of ${NEETVocabList.length}</span>
            <button class="btn btn-secondary" style="width:auto; padding:6px 16px; font-size:0.75rem; border-radius:6px;" onclick="window.nextVocabTerm(event)">Next Term ➔</button>
          </div>
        </div>

        <!-- Right: Health & Nutrition Tracker Calculator -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="font-size:1rem; color:#10b981; margin-bottom:4px;">Medical Nutrition Tracker</h3>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:14px;">Compute metabolic values to apply biology variables in action.</p>
          
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin-bottom:14px;">
            <div>
              <label style="font-size:0.68rem; font-weight:700; color:var(--text-secondary); display:block; margin-bottom:4px;">Water Intake (Liters)</label>
              <input type="number" id="health-water-input" class="form-input" style="padding:8px; font-size:0.8rem; border-radius:6px;" value="2" min="1" max="10">
            </div>
            <div>
              <label style="font-size:0.68rem; font-weight:700; color:var(--text-secondary); display:block; margin-bottom:4px;">Protein Intake (Grams)</label>
              <input type="number" id="health-protein-input" class="form-input" style="padding:8px; font-size:0.8rem; border-radius:6px;" value="50" min="10" max="150">
            </div>
            <div>
              <label style="font-size:0.68rem; font-weight:700; color:var(--text-secondary); display:block; margin-bottom:4px;">Daily Calories (Kcal)</label>
              <input type="number" id="health-kcal-input" class="form-input" style="padding:8px; font-size:0.8rem; border-radius:6px;" value="1800" min="500" max="4000">
            </div>
            <div>
              <label style="font-size:0.68rem; font-weight:700; color:var(--text-secondary); display:block; margin-bottom:4px;">Sleep Block (Hours)</label>
              <input type="number" id="health-sleep-input" class="form-input" style="padding:8px; font-size:0.8rem; border-radius:6px;" value="7" min="3" max="15">
            </div>
          </div>
          
          <div style="display:flex; gap:16px; align-items:center;">
            <button class="btn btn-login" style="padding:10px; flex:1; background:linear-gradient(135deg, #10b981 0%, #059669 100%); border-color:#10b981;" onclick="window.calculateHealthIndex()">Compute Health Index</button>
            <div id="health-computed-result-box" style="display:none; text-align:center; min-width:80px;">
              <span style="font-size:0.65rem; color:var(--text-secondary); display:block;">Health Score</span>
              <strong style="font-size:1.3rem; color:#10b981;" id="health-index-value-display">85%</strong>
            </div>
          </div>
          <div id="health-feedback-text" style="display:none; margin-top:10px; font-size:0.72rem; color:#047857; background:#e6fdf5; border-radius:6px; padding:8px; border-left:3px solid #10b981;"></div>
        </div>
      </div>

      <!-- Doctor Specialization Guide -->
      <div class="card" style="padding:24px;">
        <h3 class="section-title" style="font-size:1rem; color:#059669;">Doctor Specialization & Career Pathways</h3>
        <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:16px;">Map educational requirements, residency duration, and diagnostic tools used across medical fields.</p>
        
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap:16px;">
          ${NEETSpecialtyList.map(sp => `
            <div class="card" style="padding:16px; border: 1px solid var(--border-light); background:#fafafa;">
              <h4 style="font-size:0.9rem; font-weight:800; color:#059669; margin-bottom:6px;">${sp.name}</h4>
              <p style="font-size:0.72rem; color:var(--text-secondary); margin-bottom:8px; line-height:1.3;">${sp.role}</p>
              <div style="font-size:0.65rem; color:var(--text-primary);">
                <strong>Residency:</strong> ${sp.residency}<br>
                <strong>Gear:</strong> ${sp.gear}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

// Organ detail HTML content helper
function getOrganDetailHTML(key) {
  const org = NEETOrganDB[key];
  if (!org) return "";
  return `
    <div style="display:grid; grid-template-columns: 100px 1fr; gap:20px; align-items:center;">
      <div style="background:#ffffff; border-radius:50%; padding:14px; border:1px solid #a7f3d0; box-shadow:var(--shadow-sm); width:90px; height:90px; display:flex; align-items:center; justify-content:center;">
        ${org.svg}
      </div>
      <div>
        <h4 style="font-size:1.1rem; font-weight:800; color:#047857; margin-bottom:4px;">${org.title}</h4>
        <p style="font-size:0.8rem; color:#065f46; line-height:1.4; margin-bottom:8px;">${org.description}</p>
        <div style="display:flex; gap:16px; font-size:0.72rem; color:#065f46; font-weight:600;">
          <span>📋 ${org.stats}</span>
          <span>🩺 Specialty: ${org.specialty}</span>
          <span>🔬 Pathways: ${org.fields}</span>
        </div>
      </div>
    </div>
  `;
}

// Flip vocabulary flashcard box
window.flipVocabCard = function() {
  const flashcard = document.getElementById("vocab-flashcard-box");
  if (flashcard) {
    flashcard.classList.toggle("flipped");
  }
};

// Next vocabulary term
window.nextVocabTerm = function(e) {
  if (e) e.stopPropagation();
  window.vocabIndex = (window.vocabIndex + 1) % NEETVocabList.length;
  
  const flashcard = document.getElementById("vocab-flashcard-box");
  if (flashcard) {
    flashcard.classList.remove("flipped");
  }
  
  setTimeout(() => {
    const term = NEETVocabList[window.vocabIndex];
    const front = document.querySelector("#vocab-inner-box .vocab-front h4");
    const back = document.querySelector("#vocab-inner-box .vocab-back p");
    if (front && back) {
      front.textContent = term.term;
      back.textContent = term.definition;
    }
  }, 200);
};

// Select organ in anatomy explorer
window.selectOrgan = function(key) {
  window.activeOrganName = key;
  const panel = document.getElementById("anatomy-selected-detail-panel");
  if (panel) {
    panel.innerHTML = getOrganDetailHTML(key);
    panel.style.display = "block";
  }
  switchView("neet-academy");
};

// Compute health index calculator values
window.calculateHealthIndex = function() {
  const water = parseFloat(document.getElementById("health-water-input").value) || 0;
  const protein = parseFloat(document.getElementById("health-protein-input").value) || 0;
  const kcal = parseFloat(document.getElementById("health-kcal-input").value) || 0;
  const sleep = parseFloat(document.getElementById("health-sleep-input").value) || 0;

  let score = 50;
  if (water >= 2.5 && water <= 4.5) score += 15;
  else if (water >= 1.5) score += 8;
  
  if (protein >= 55 && protein <= 100) score += 15;
  else if (protein >= 35) score += 8;
  
  if (kcal >= 1800 && kcal <= 2500) score += 10;
  else if (kcal >= 1200) score += 5;
  
  if (sleep >= 7 && sleep <= 9) score += 10;
  else if (sleep >= 5) score += 5;

  score = Math.min(score, 100);

  let feedback = "";
  if (score >= 90) {
    feedback = "🟢 Excellent Health Index! Hydration, nutrition, and circadian rest levels align with outstanding metabolic performance metrics.";
  } else if (score >= 75) {
    feedback = "🟡 Good Health Index. Consider increasing hydration blocks or adjusting sleep patterns to fully optimize concentration metrics.";
  } else {
    feedback = "🔴 Deficit Warning. Hydration or sleep metrics fall below optimal metabolic coordinates. Prioritize water intake and 7+ hours rest.";
  }

  const resultBox = document.getElementById("health-computed-result-box");
  const valueDisplay = document.getElementById("health-index-value-display");
  const textFeedback = document.getElementById("health-feedback-text");

  if (resultBox && valueDisplay && textFeedback) {
    valueDisplay.textContent = `${score}%`;
    textFeedback.textContent = feedback;
    resultBox.style.display = "block";
    textFeedback.style.display = "block";
  }
};

// Launch medical recommendation actions
window.startNEETRec = function(recName) {
  if (recName.includes("Cell")) {
    window.openNEETTopicLearningCenter("biology", "Cell Structure");
  } else if (recName.includes("Skeletal") || recName.includes("Circulatory")) {
    window.openNEETTopicLearningCenter("anatomy", "Circulatory System");
  } else {
    AppState.neetAcademy.activeSubTab = "practice";
    switchView("neet-academy");
  }
};

// TAB 2: ROADMAP & CORE SUBJECTS
function getNEETSyllabusTabHTML() {
  const state = AppState.neetAcademy;

  if (window.selectedNEETSubject) {
    return getNEETSubjectTopicsHTML(window.selectedNEETSubject);
  }

  const subjects = [
    { id: "biology", name: "Biology Foundation", class: "biology", comp: 64, diff: "Medium", solved: "140/200", score: "86%", teacher: "Dr. Bruce Banner", last: "Completed Cell Functions quiz 2 hours ago" },
    { id: "anatomy", name: "Human Anatomy", class: "anatomy", comp: 48, diff: "Hard", solved: "85/150", score: "82%", teacher: "Dr. Catherine Halsey", last: "Read Circulatory system worked examples yesterday" },
    { id: "botany", name: "Botany Foundation", class: "botany", comp: 35, diff: "Medium", solved: "45/120", score: "78%", teacher: "Prof. Pamela Isley", last: "Attempted Plant tissues identification drill" },
    { id: "zoology", name: "Zoology Foundation", class: "zoology", comp: 40, diff: "Hard", solved: "54/130", score: "80%", teacher: "Dr. Curt Connors", last: "Studied animal phylum structural outlines" },
    { id: "physics", name: "Medical Physics", class: "physics", comp: 30, diff: "Hard", solved: "32/110", score: "72%", teacher: "Dr. Catherine Halsey", last: "Analyzed auditory wave graphs in human ears" },
    { id: "chemistry", name: "Medical Chemistry", class: "chemistry", comp: 50, diff: "Medium", solved: "78/140", score: "84%", teacher: "Dr. Bruce Banner", last: "Solved Biomolecules amino acid bonds puzzle" },
    { id: "reasoning", name: "Scientific Reasoning", class: "reasoning", comp: 55, diff: "Medium", solved: "60/100", score: "88%", teacher: "Prof. Charles Xavier", last: "Completed deductive hypothesis models" },
    { id: "aptitude", name: "Medical Aptitude", class: "aptitude", comp: 42, diff: "Hard", solved: "38/90", score: "85%", teacher: "Mr. Alan Turing", last: "Analyzed case-based diagnosis scenarios" }
  ];

  let subjectCardsHTML = "";
  subjects.forEach(s => {
    subjectCardsHTML += `
      <div class="subject-card-premium-neet ${s.class}" onclick="window.selectNEETSubject('${s.id}')">
        <div class="subject-card-title-row">
          <h3>${s.name}</h3>
          <span class="subject-card-badge ${s.diff.toLowerCase()}" style="font-size:0.65rem;">${s.diff}</span>
        </div>
        
        <div style="margin-top:4px;">
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-secondary); margin-bottom:4px;">
            <span>Syllabus Completion</span>
            <strong>${s.comp}%</strong>
          </div>
          <div class="progress-bar-bg" style="height:6px;">
            <div class="progress-bar-fill" style="width: ${s.comp}%; background:linear-gradient(90deg, #10b981 0%, #34d399 100%);"></div>
          </div>
        </div>

        <div class="subject-card-metrics">
          <div class="subject-metric-item">
            <span class="subject-metric-lbl">Solved</span>
            <span class="subject-metric-val">${s.solved}</span>
          </div>
          <div class="subject-metric-item">
            <span class="subject-metric-lbl">Accuracy Score</span>
            <span class="subject-metric-val">${s.score}</span>
          </div>
        </div>

        <div class="subject-card-footer">
          <span>Tutor: ${s.teacher}</span>
          <span style="color:#059669; font-weight:700;">Explore ➜</span>
        </div>
        <div style="font-size:0.65rem; color:var(--text-secondary); border-top:1px solid var(--border-light); padding-top:8px; margin-top:-6px;">
          ⏱ Last: ${s.last}
        </div>
      </div>
    `;
  });

  // Roadmap node rendering (Medical Explorer -> NEET Foundation Star)
  const lv = state.unlockedLevel;
  const nodes = [
    { num: 1, label: "Medical Explorer", status: lv >= 1 ? (lv > 1 ? "completed" : "active") : "locked" },
    { num: 2, label: "Medical Scholar", status: lv >= 2 ? (lv > 2 ? "completed" : "active") : "locked" },
    { num: 3, label: "Medical Achiever", status: lv >= 3 ? (lv > 3 ? "completed" : "active") : "locked" },
    { num: 4, label: "Future Doctor", status: lv >= 4 ? (lv > 4 ? "completed" : "active") : "locked" },
    { num: 5, label: "Advanced Medical Learner", status: lv >= 5 ? (lv > 5 ? "completed" : "active") : "locked" },
    { num: 6, label: "NEET Foundation Star", status: lv >= 6 ? (lv > 6 ? "completed" : "active") : "locked" }
  ];

  let nodesHTML = "";
  nodes.forEach(n => {
    let icon = "○";
    if (n.status === "completed") icon = "✓";
    else if (n.status === "active") icon = "🩺";
    else if (n.status === "locked") icon = "🔒";

    nodesHTML += `
      <div class="roadmap-node ${n.status}">
        <div class="roadmap-node-dot" style="${n.status === 'active' ? 'border-color:#10b981; color:#10b981; box-shadow: 0 0 15px rgba(16,185,129,0.4);' : ''}">${icon}</div>
        <div class="roadmap-node-label" style="${n.status === 'active' ? 'color:#10b981;' : ''}">${n.label}</div>
      </div>
    `;
  });

  const fillWidths = [5, 22, 44, 66, 88, 100];
  const fillPercent = fillWidths[Math.min(lv - 1, 5)];

  return `
    <div class="iit-syllabus-tab animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <!-- Structured Roadmap wrapper -->
      <div class="learning-path-wrapper">
        <h3 class="section-title" style="font-size:1.05rem; margin-bottom:8px; color:#10b981;">Medical Learning Roadmap</h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">Unlock levels and doctor specialization charts by scoring >75% in anatomy diagram quizzes.</p>
        
        <div class="learning-path-timeline">
          <div class="learning-path-line-bg"></div>
          <div class="learning-path-line-fill" style="width: ${fillPercent}%; background:linear-gradient(90deg, #10b981, #06b6d4);"></div>
          ${nodesHTML}
        </div>
      </div>

      <!-- Subject Modules Grid -->
      <div>
        <h3 class="section-title" style="font-size:1.05rem; margin-bottom:14px; color:#10b981;">Subject Modules</h3>
        <div class="subjects-grid-premium">
          ${subjectCardsHTML}
        </div>
      </div>
    </div>
  `;
}

// Subject topics list sub-view - NEET
function getNEETSubjectTopicsHTML(subjectId) {
  let subjectName = "";
  let topics = [];

  switch (subjectId) {
    case "biology":
      subjectName = "Biology Foundation";
      topics = ["Living Organisms", "Cell Structure", "Cell Functions", "Plant Biology", "Animal Biology", "Human Body Systems", "Nutrition", "Health and Hygiene", "Genetics Basics", "Evolution Basics", "Ecology", "Biodiversity", "Microorganisms", "Diseases and Prevention"];
      break;
    case "anatomy":
      subjectName = "Human Anatomy";
      topics = ["Skeletal System", "Muscular System", "Digestive System", "Respiratory System", "Circulatory System", "Nervous System", "Endocrine System", "Reproductive System", "Sense Organs", "Immunity System"];
      break;
    case "botany":
      subjectName = "Botany Foundation";
      topics = ["Plant Cells", "Plant Tissues", "Photosynthesis", "Plant Reproduction", "Plant Kingdom", "Plant Nutrition", "Plant Growth", "Agriculture Basics"];
      break;
    case "zoology":
      subjectName = "Zoology Foundation";
      topics = ["Animal Classification", "Animal Kingdom", "Human Physiology", "Nutrition", "Respiration", "Excretion", "Reproduction", "Animal Behavior"];
      break;
    case "physics":
      subjectName = "Medical Physics";
      topics = ["Motion", "Force", "Work", "Energy", "Electricity", "Light", "Sound", "Applications in Human Body", "Medical Equipment Concepts"];
      break;
    case "chemistry":
      subjectName = "Medical Chemistry";
      topics = ["Atoms", "Molecules", "Biomolecules", "Chemical Reactions", "Acids and Bases", "Organic Chemistry Basics", "Biochemistry Basics", "Applications in Medicine"];
      break;
    case "reasoning":
      subjectName = "Scientific Reasoning";
      topics = ["Hypothesis Testing", "Variable Controls", "Observation Charts", "Data Interpretations"];
      break;
    case "aptitude":
      subjectName = "Medical Aptitude";
      topics = ["Clinical Diagnosis Scenarios", "Ethics Principles", "Medical Careers Guide", "Diagram Identifications"];
      break;
    default:
      topics = [];
  }

  let topicsHTML = "";
  topics.forEach((t, idx) => {
    const details = getNEETTopicDetails(subjectId, t);
    const difficultyClass = details.difficulty.toLowerCase();
    
    const completed = idx < 2;
    const progress = completed ? 100 : (idx === 2 ? 40 : 0);

    topicsHTML += `
      <div class="card card-hover-lift" style="padding:18px; border:1px solid var(--border-light); cursor:pointer; display:flex; justify-content:space-between; align-items:center;" onclick="window.openNEETTopicLearningCenter('${subjectId}', '${t}')">
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            ${completed ? '<span style="color:#10b981; font-weight:800;">✓</span>' : '<span style="color:var(--text-secondary);">○</span>'}
            <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-primary);">${t}</h4>
            <span class="subject-card-badge ${difficultyClass}" style="padding: 1px 5px; font-size:0.6rem; background:rgba(16,185,129,0.06); color:#10b981;">${details.difficulty}</span>
          </div>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px; max-width: 500px;">${details.overview}</p>
        </div>
        
        <div style="display:flex; align-items:center; gap:20px; text-align:right;">
          <div style="font-size:0.75rem; color:var(--text-secondary);">
            <span>Quiz: ${progress}%</span>
            <div class="progress-bar-bg" style="width:80px; height:4px; margin-top:2px;">
              <div class="progress-bar-fill" style="width: ${progress}%; background: ${completed ? '#10b981' : '#06b6d4'}"></div>
            </div>
          </div>
          <span style="color:#10b981; font-weight:800; font-size:1.1rem;">➜</span>
        </div>
      </div>
    `;
  });

  return `
    <div class="iit-topics-view animate-fade" style="display:flex; flex-direction:column; gap:20px;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.8rem; border-radius:6px; margin-bottom:8px; border-color:#10b981; color:#10b981;" onclick="window.backToNEETSubjectsGrid()">◀ Back to Subjects</button>
          <h2 style="font-size:1.3rem; font-weight:800; color:var(--text-primary);">${subjectName} Topics</h2>
        </div>
        <span style="font-size:0.8rem; color:var(--text-secondary);">NEET Curriculum Syllabus</span>
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
        ${topicsHTML}
      </div>
    </div>
  `;
}

// TAB 3: PRACTICE CENTER
function getNEETPracticeTabHTML() {
  if (window.activeNEETQuiz) {
    return getNEETQuizSessionHTML();
  }

  return `
    <div class="iit-practice-tab animate-fade" style="display:flex; flex-direction:column; gap:20px; max-width:650px; margin: 0 auto; text-align:center; padding:30px 0;">
      <div class="unlock-badge-large" style="margin: 0 auto 16px auto; font-size:3rem; background:rgba(16, 185, 129, 0.08); border-color:#10b981; color:#10b981;">🔬</div>
      <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary);">Interactive Medical Practice</h2>
      <p style="color:var(--text-secondary); font-size:0.9rem;">Select a subject and topic from the **Medical Roadmap** to trigger dedicated clinical timed practice sheets, or try a random challenge question below.</p>
      
      <div class="card" style="padding:24px; margin-top:20px; text-align:left;">
        <h3 class="section-title" style="font-size:1.05rem; color:#10b981;">Random Diagnostics</h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:18px;">Start a random 5-question evaluation quiz in Biology & Anatomy.</p>
        <button class="btn btn-login" style="background:linear-gradient(135deg, #10b981, #059669); border-color:#10b981;" onclick="window.startRandomNEETQuiz()">Start Random Diagnostic Quiz</button>
      </div>
    </div>
  `;
}

// NEET Quiz Session HTML
function getNEETQuizSessionHTML() {
  const quiz = window.activeNEETQuiz;
  const q = quiz.questions[quiz.currentQuestionIdx];
  const total = quiz.questions.length;
  
  let optionsHTML = "";
  q.options.forEach((opt, idx) => {
    let classes = "quiz-option-btn";
    let statusChar = String.fromCharCode(65 + idx);
    
    if (quiz.selectedOptionIdx === idx) {
      classes += " selected";
    }
    if (quiz.answerChecked) {
      if (idx === q.ans) {
        classes += " correct";
      } else if (quiz.selectedOptionIdx === idx) {
        classes += " wrong";
      }
    }

    optionsHTML += `
      <button class="${classes}" onclick="window.selectNEETQuizOption(${idx})" ${quiz.answerChecked ? 'disabled' : ''}>
        <span class="option-indicator" style="${quiz.selectedOptionIdx === idx && !quiz.answerChecked ? 'border-color:#10b981; background:#10b981;' : ''}">${statusChar}</span>
        <span>${opt}</span>
      </button>
    `;
  });

  return `
    <div class="iit-quiz-session animate-fade">
      <div class="iit-quiz-card" style="border-left: 4px solid #10b981;">
        <!-- Progress bar -->
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--text-secondary); margin-bottom:8px;">
          <span>NEET Foundation Quiz: ${quiz.topicName}</span>
          <span>Question ${quiz.currentQuestionIdx + 1} of ${total}</span>
        </div>
        <div class="progress-bar-bg" style="height:6px; margin-bottom:24px;">
          <div class="progress-bar-fill" style="width: ${((quiz.currentQuestionIdx + 1) / total) * 100}%; background:#10b981;"></div>
        </div>

        <!-- Question Box -->
        <div class="quiz-question-box">
          <p class="quiz-q-text">${q.q}</p>
        </div>

        <!-- Options -->
        <div class="quiz-options-list">
          ${optionsHTML}
        </div>

        <!-- Explanation box -->
        ${quiz.answerChecked ? `
          <div class="quiz-explanation-box" style="border-left-color:#10b981; color:#047857; background:#e6fdf5;">
            <strong>Detailed Clinical Solution:</strong><br>
            ${q.exp}
          </div>
        ` : ''}

        <!-- Footer buttons -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-light); padding-top:18px;">
          <button class="btn btn-secondary" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px; border-color:#10b981; color:#10b981;" onclick="window.quitNEETQuizSession()">Quit Session</button>
          
          ${!quiz.answerChecked ? `
            <button class="btn btn-login" style="width:auto; padding:10px 24px; border-radius:8px; background:#10b981; border-color:#10b981;" onclick="window.checkNEETQuizAnswer()" ${quiz.selectedOptionIdx === null ? 'disabled' : ''}>Check Answer</button>
          ` : (quiz.currentQuestionIdx + 1 < total ? `
            <button class="btn btn-login" style="width:auto; padding:10px 24px; border-radius:8px; background:linear-gradient(135deg, #10B981, #22C55E);" onclick="window.nextNEETQuizQuestion()">Next Question ➜</button>
          ` : `
            <button class="btn btn-login" style="width:auto; padding:10px 24px; border-radius:8px; background:linear-gradient(135deg, #059669, #10b981);" onclick="window.finishNEETQuizSession()">Finish Quiz</button>
          `)}
        </div>
      </div>
    </div>
  `;
}

// TAB 4: MOCK TEST CENTER
function getNEETMockTestTabHTML() {
  if (window.activeNEETMock) {
    return getNEETMockSessionHTML();
  }

  const mocks = [
    { id: "nmock-1", name: "Biology Topic Test: Cell Organelles", duration: "10 mins", marks: "30 Marks", questions: 5, score: "27/30 (90%)", status: "Retake Mock" },
    { id: "nmock-2", name: "Human Physiology Subject Mock Exam", duration: "12 mins", marks: "40 Marks", questions: 5, score: "Pending", status: "Start Test" },
    { id: "nmock-3", name: "Botany Kingdom Olympiad Mock Test", duration: "15 mins", marks: "50 Marks", questions: 5, score: "Pending", status: "Start Test" },
    { id: "nmock-4", name: "National Medical Foundation Scholarship Test", duration: "20 mins", marks: "100 Marks", questions: 5, score: "Pending", status: "Start Test" }
  ];

  let mocksHTML = "";
  mocks.forEach(m => {
    mocksHTML += `
      <div class="card card-hover-lift" style="padding:20px; border:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <div>
          <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-primary);">${m.name}</h4>
          <div style="display:flex; gap:16px; margin-top:6px; font-size:0.75rem; color:var(--text-secondary);">
            <span>⏱ Duration: ${m.duration}</span>
            <span>📝 Questions: ${m.questions}</span>
            <span>🏆 Total: ${m.marks}</span>
          </div>
        </div>
        
        <div style="display:flex; align-items:center; gap:20px; text-align:right;">
          <div style="font-size:0.75rem; color:var(--text-secondary);">
            <span>Last Score</span>
            <strong style="display:block; font-size:0.85rem; color:${m.score === 'Pending' ? 'var(--text-secondary)' : '#10B981'};">${m.score}</strong>
          </div>
          <button class="btn btn-login" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px; background:#10b981; border-color:#10b981;" onclick="window.startNEETMockTest('${m.id}')">${m.status}</button>
        </div>
      </div>
    `;
  });

  return `
    <div class="iit-mock-tab animate-fade">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
        <h3 class="section-title" style="font-size:1.05rem; margin:0; color:#10b981;">NEET Mock Catalog</h3>
        <span style="font-size:0.75rem; color:var(--text-secondary);">Diagnostic Practice Mocks</span>
      </div>

      <div style="display:flex; flex-direction:column;">
        ${mocksHTML}
      </div>
    </div>
  `;
}

// Active Mock Test Session HTML - NEET
function getNEETMockSessionHTML() {
  const mock = window.activeNEETMock;
  const q = mock.questions[mock.currentQuestionIdx];
  const total = mock.questions.length;

  let optionsHTML = "";
  q.options.forEach((opt, idx) => {
    let classes = "quiz-option-btn";
    let statusChar = String.fromCharCode(65 + idx);

    if (mock.answers[mock.currentQuestionIdx] === idx) {
      classes += " selected";
    }

    optionsHTML += `
      <button class="${classes}" onclick="window.selectNEETMockOption(${idx})">
        <span class="option-indicator" style="${mock.answers[mock.currentQuestionIdx] === idx ? 'border-color:#10b981; background:#10b981;' : ''}">${statusChar}</span>
        <span>${opt}</span>
      </button>
    `;
  });

  return `
    <div class="iit-mock-session animate-fade" style="display:grid; grid-template-columns: 1fr 240px; gap:24px;">
      <!-- Left: Question Panel -->
      <div class="iit-quiz-card" style="max-width:100%; margin:0; border-left:4px solid #10b981;">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--text-secondary); margin-bottom:8px;">
          <span>${mock.name}</span>
          <span style="color:#ef4444; font-weight:700;">⏱ Timer: <span id="neet-countdown-timer">02:00</span></span>
        </div>
        <div class="progress-bar-bg" style="height:6px; margin-bottom:24px;">
          <div class="progress-bar-fill" style="width: ${((mock.currentQuestionIdx + 1) / total) * 100}%; background:#10b981;"></div>
        </div>

        <div class="quiz-question-box">
          <p class="quiz-q-text">${q.q}</p>
        </div>

        <div class="quiz-options-list">
          ${optionsHTML}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-light); padding-top:18px; margin-top:20px;">
          <button class="btn btn-secondary" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px; border-color:#10b981; color:#10b981;" onclick="window.quitNEETMockTest()">Submit & Close</button>
          <div style="display:flex; gap:10px;">
            <button class="btn btn-secondary" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px; border-color:#10b981; color:#10b981;" onclick="window.navigateNEETMockQuestion(${mock.currentQuestionIdx - 1})" ${mock.currentQuestionIdx === 0 ? 'disabled' : ''}>Previous</button>
            <button class="btn btn-login" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px; background:#10b981; border-color:#10b981;" onclick="window.navigateNEETMockQuestion(${mock.currentQuestionIdx + 1})" ${mock.currentQuestionIdx + 1 === total ? 'disabled' : ''}>Next</button>
          </div>
        </div>
      </div>

      <!-- Right: Navigator -->
      <div class="card" style="padding:20px; display:flex; flex-direction:column; justify-content:space-between; height:fit-content; border-left:4px solid #10b981;">
        <div>
          <h4 style="font-size:0.85rem; font-weight:700; margin-bottom:12px; color:var(--text-primary);">Question Navigator</h4>
          <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:8px;">
            ${mock.answers.map((ans, idx) => `
              <button class="sub-tab-btn" style="padding:6px; font-size:0.75rem; border:1px solid ${mock.currentQuestionIdx === idx ? '#10b981' : 'var(--border-light)'}; background:${ans !== null ? 'rgba(16,185,129,0.1)' : 'none'}; font-weight:600; cursor:pointer;" onclick="window.navigateNEETMockQuestion(${idx})">${idx + 1}</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

// TAB 5: PERFORMANCE ANALYTICS
function getNEETAnalyticsTabHTML() {
  const state = AppState.neetAcademy;

  return `
    <div class="iit-analytics-tab animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:24px;">
        <!-- Accuracy circular gauge -->
        <div class="card" style="padding:24px; text-align:center; display:flex; flex-direction:column; justify-content:space-between; align-items:center; border-left:4px solid #10b981;">
          <h3 class="section-title" style="font-size:1rem; margin-bottom:10px; color:#10b981;">Subject Accuracy Profile</h3>
          
          <div class="chart-center-wrapper" style="position:relative; width:120px; height:120px; margin:20px 0;">
            <svg class="donut-svg" viewBox="0 0 100 100" style="transform:rotate(-90deg); width:100px; height:100px;">
              <circle cx="50" cy="50" r="40" stroke="var(--border-light)" stroke-width="10" fill="none"/>
              <circle cx="50" cy="50" r="40" stroke="#10b981" stroke-width="10" fill="none" stroke-dasharray="251.2" stroke-dashoffset="${251.2 - (251.2 * 82) / 100}" class="svg-graph-lines"/>
            </svg>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); text-align:center;">
              <h4 style="font-size:1.4rem; font-weight:800; color:#10b981; margin:0;">82%</h4>
              <p style="font-size:0.55rem; color:var(--text-secondary); margin:0;">Average Accuracy</p>
            </div>
          </div>

          <div style="display:flex; justify-content:space-around; width:100%; font-size:0.75rem; color:var(--text-secondary); margin-top:10px;">
            <span>🧬 Bio: 86%</span>
            <span>🫁 Anatomy: 82%</span>
            <span>🧪 Chem: 84%</span>
            <span>⚛️ Phys: 72%</span>
          </div>
        </div>

        <!-- Weekly Growth (SVG Line chart) -->
        <div class="card" style="padding:24px; border-left:4px solid #10b981;">
          <h3 class="section-title" style="font-size:1rem; color:#10b981;">Weekly Medical XP Performance</h3>
          <div style="height:150px; margin-top:10px;">
            <svg viewBox="0 0 300 150" style="width:100%; height:100%;">
              <line x1="30" y1="20" x2="280" y2="20" stroke="var(--border-light)" stroke-dasharray="3 3"/>
              <line x1="30" y1="70" x2="280" y2="70" stroke="var(--border-light)" stroke-dasharray="3 3"/>
              <line x1="30" y1="120" x2="280" y2="120" stroke="var(--border-light)"/>

              <path d="M45 120 L80 100 L115 110 L150 70 L185 80 L220 50 L255 110" fill="none" stroke="#10b981" stroke-width="3" class="svg-graph-lines" stroke-linecap="round"/>
              <circle cx="45" cy="120" r="4" fill="#10b981"/>
              <circle cx="80" cy="100" r="4" fill="#10b981"/>
              <circle cx="115" cy="110" r="4" fill="#10b981"/>
              <circle cx="150" cy="70" r="4" fill="#10b981"/>
              <circle cx="185" cy="80" r="4" fill="#10b981"/>
              <circle cx="220" cy="50" r="4" fill="#10b981"/>
              <circle cx="255" cy="110" r="4" fill="#10b981"/>

              <text x="38" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Mon</text>
              <text x="73" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Tue</text>
              <text x="108" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Wed</text>
              <text x="143" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Thu</text>
              <text x="178" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Fri</text>
              <text x="213" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Sat</text>
              <text x="248" y="136" font-size="8" fill="var(--text-secondary)" font-weight="600">Sun</text>
            </svg>
          </div>
        </div>
      </div>

      <!-- Strengths and Weak areas -->
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:24px;">
        <div class="card" style="padding:24px; border-top:4px solid #10b981;">
          <h3 class="section-title" style="color:#10b981; font-size:1rem; margin-bottom:12px;">Biology Strengths</h3>
          <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:10px; font-size:0.8rem; color:var(--text-secondary);">
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>🧬 Cell Structure (Biology)</span>
              <strong style="color:#10b981;">94% Perfect accuracy</strong>
            </li>
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>🫁 Circulatory System (Anatomy)</span>
              <strong style="color:#10b981;">88% Diagnosis rate</strong>
            </li>
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>🌱 Photosynthesis (Botany)</span>
              <strong style="color:#10b981;">90% Solved rate</strong>
            </li>
          </ul>
        </div>

        <div class="card" style="padding:24px; border-top:4px solid #ef4444;">
          <h3 class="section-title" style="color:#ef4444; font-size:1rem; margin-bottom:12px;">Growth Focus Areas</h3>
          <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:10px; font-size:0.8rem; color:var(--text-secondary);">
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>⚛️ Medical Physics wave refraction</span>
              <strong style="color:#ef4444;">62% Prep progress</strong>
            </li>
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>🧪 Organic chemistry biomolecule bonds</span>
              <strong style="color:#ef4444;">68% Struggles flagged</strong>
            </li>
            <li style="display:flex; justify-content:space-between; align-items:center;">
              <span>🐾 Animal taxonomy phylum lists</span>
              <strong style="color:#ef4444;">70% Accuracy</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

// TAB 6: LEADERBOARD & BADGES
function getNEETLeaderboardTabHTML() {
  const state = AppState.neetAcademy;

  const podiumList = [
    { name: "Anjali Mehta", xp: "3,500", rank: 1, init: "AM", class: "first" },
    { name: "Pooja Hegde", xp: "2,900", rank: 2, init: "PH", class: "second" },
    { name: "Alexander Vance", xp: "2,400", rank: 3, init: "AV", class: "third" }
  ];

  let podiumHTML = "";
  podiumList.forEach(p => {
    podiumHTML += `
      <div class="podium-item ${p.class}">
        <div class="podium-avatar-ring" style="background:${p.rank === 1 ? 'linear-gradient(135deg, #10b981, #06b6d4)' : ''}">
          <span style="color:#059669">${p.init}</span>
          <div class="podium-rank-badge" style="background:${p.rank === 1 ? '#10b981' : ''}">${p.rank}</div>
        </div>
        <div class="podium-name">${p.name}</div>
        <div class="podium-xp">${p.xp} XP</div>
      </div>
    `;
  });

  let tableRows = "";
  state.leaderboard.class.forEach(user => {
    const isSelf = user.name === AppState.user.name;
    tableRows += `
      <tr class="leaderboard-row ${isSelf ? 'highlight' : ''}">
        <td class="leaderboard-cell rank">${user.rank}</td>
        <td class="leaderboard-cell">
          <div class="leaderboard-user-group">
            <div class="leaderboard-user-avatar" style="${isSelf ? 'background:#10b981; color:#ffffff;' : ''}">${user.name.split(" ").map(n=>n[0]).join("")}</div>
            <strong style="${isSelf ? 'color:#059669;' : ''}">${user.name}</strong>
          </div>
        </td>
        <td class="leaderboard-cell" style="color:var(--text-secondary);">Class 12-A</td>
        <td class="leaderboard-cell score" style="color:#059669;">${user.xp.toLocaleString()} XP</td>
      </tr>
    `;
  });

  let badgesHTML = "";
  state.achievements.forEach(ach => {
    badgesHTML += `
      <div class="achievement-badge-card ${ach.unlocked ? 'unlocked' : ''}" style="${ach.unlocked ? 'border-color:#10b981; box-shadow: 0 0 10px rgba(16,185,129,0.15);' : ''}" onclick="window.claimNEETAchievementInfo('${ach.id}')">
        <div class="badge-circle-icon" style="${ach.unlocked ? 'background:rgba(16,185,129,0.08); border-color:#10b981; filter:none;' : ''}">${ach.icon}</div>
        <div class="achievement-badge-name">${ach.name}</div>
      </div>
    `;
  });

  return `
    <div class="iit-leaderboard-tab animate-fade" style="display:grid; grid-template-columns: 1.2fr 1fr; gap:24px;">
      <div class="card" style="padding:24px; border-left:4px solid #10b981;">
        <h3 class="section-title" style="font-size:1.05rem; color:#10b981;">NEET Stream Leaderboard</h3>
        
        <div class="leaderboard-podium">${podiumHTML}</div>

        <table class="leaderboard-list-table">
          <thead>
            <tr style="border-bottom: 2px solid var(--border-light); font-size:0.75rem; text-transform:uppercase; color:var(--text-secondary); text-align:left;">
              <th style="padding:10px; text-align:center;">Rank</th>
              <th style="padding:10px;">Student</th>
              <th style="padding:10px;">Batch</th>
              <th style="padding:10px; text-align:right;">Score</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>

      <div class="card" style="padding:24px; border-left:4px solid #10b981;">
        <h3 class="section-title" style="font-size:1.05rem; margin-bottom:8px; color:#10b981;">Unlockable Badges</h3>
        <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:20px;">Earn badges by completing clinical diagnostics and physiological assessments.</p>
        
        <div class="achievements-grid-premium">
          ${badgesHTML}
        </div>
      </div>
    </div>
  `;
}

// TAB 7: PARENT INSIGHTS
function getNEETParentTabHTML() {
  const state = AppState.neetAcademy;

  let recsHTML = "";
  state.parentRecommendations.forEach(rec => {
    recsHTML += `<li style="margin-bottom:8px;">📌 ${rec}</li>`;
  });

  return `
    <div class="iit-parent-tab animate-fade parent-insights-grid">
      <div class="card" style="padding:24px; border-left:4px solid #10b981;">
        <h3 class="section-title" style="font-size:1.1rem; color:#10b981; margin-bottom:14px;">Parent Diagnostic Center</h3>
        <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:20px;">Review medical stream prep metrics and scientific aptitude indexes.</p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px;">
          <div class="parent-metric-box" style="border-left: 3px solid #10b981;">
            <span style="font-size:0.65rem; text-transform:uppercase; color:var(--text-secondary); font-weight:700;">Scientific Aptitude</span>
            <strong style="display:block; font-size:1.3rem; color:#10b981; margin-top:4px;">High (Grade A)</strong>
          </div>
          <div class="parent-metric-box" style="border-left: 3px solid #10b981;">
            <span style="font-size:0.65rem; text-transform:uppercase; color:var(--text-secondary); font-weight:700;">Growth Potential</span>
            <strong style="display:block; font-size:1.3rem; color:#06b6d4; margin-top:4px;">Outstanding</strong>
          </div>
        </div>

        <h4 style="font-size:0.85rem; font-weight:700; margin-bottom:8px; color:var(--text-primary);">Parent Guidance Comments</h4>
        <ul style="list-style:none; padding:0; font-size:0.8rem; color:var(--text-secondary); line-height:1.4;">
          ${recsHTML}
        </ul>
      </div>

      <div class="card" style="padding:24px; border-left:4px solid #10b981;">
        <h3 class="section-title" style="font-size:1.05rem; color:#10b981;">Readiness Scorecard</h3>
        
        <div style="margin: 20px 0; text-align:center;">
          <div style="font-size:3rem; font-weight:800; color:#10b981; line-height:1;">${state.readinessScore}%</div>
          <span style="font-size:0.7rem; color:var(--text-secondary); font-weight:700; text-transform:uppercase;">Overall Readiness Score</span>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px; border-top:1px solid var(--border-light); padding-top:16px; font-size:0.8rem;">
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-secondary);">Biology & Physiology:</span>
            <strong>86% (Outstanding)</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-secondary);">Anatomy Identification:</span>
            <strong>82% (Very Good)</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-secondary);">Medical Chemistry:</span>
            <strong>84% (Outstanding)</strong>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:var(--text-secondary);">Medical Physics:</span>
            <strong>72% (Good)</strong>
          </div>
        </div>
      </div>
    </div>
  `;
}

// TAB 8: TEACHER PORTAL
function getNEETTeacherTabHTML() {
  const state = AppState.neetAcademy;

  let uploadedHTML = "";
  if (state.teacherQuestions.length === 0) {
    uploadedHTML = `<div style="text-align:center; font-size:0.8rem; color:var(--text-secondary); padding:20px 0;">No custom questions uploaded yet. Use the form on the left.</div>`;
  } else {
    state.teacherQuestions.forEach((q, idx) => {
      uploadedHTML += `
        <div style="padding:10px; border-bottom:1px solid var(--border-light); font-size:0.78rem;">
          <strong>Q${idx + 1}: ${q.q}</strong>
          <div style="color:var(--text-secondary); margin-top:2px;">Subject: ${q.subject} | Ans: Option ${String.fromCharCode(65 + q.ans)}</div>
        </div>
      `;
    });
  }

  return `
    <div class="iit-teacher-tab animate-fade teacher-grid">
      <div class="teacher-form-card" style="border-left:4px solid #10b981;">
        <h3 class="section-title" style="font-size:1.05rem; margin-bottom:8px; color:#10b981;">Upload Medical Questions</h3>
        <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:12px;">Add questions to active biology, botany, and zoology databases.</p>

        <form id="neet-teacher-question-form" onsubmit="window.submitNEETTeacherQuestion(event)">
          <div class="form-group" style="margin-bottom:12px;">
            <label class="form-label" style="font-size:0.75rem;">Select Subject</label>
            <select class="form-input" id="nteacher-q-subject" style="padding:10px 12px; font-size:0.85rem; border-radius:6px;" required>
              <option value="biology">Biology Foundation</option>
              <option value="anatomy">Human Anatomy</option>
              <option value="botany">Botany Foundation</option>
              <option value="zoology">Zoology Foundation</option>
            </select>
          </div>
          
          <div class="form-group" style="margin-bottom:12px;">
            <label class="form-label" style="font-size:0.75rem;">Question Content</label>
            <textarea class="form-input" id="nteacher-q-text" style="padding:10px; font-size:0.85rem; border-radius:6px; min-height:60px;" placeholder="e.g. Which membrane..." required></textarea>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:12px;">
            <input type="text" class="form-input" id="nteacher-q-opt0" style="padding:8px 10px; font-size:0.8rem; border-radius:6px;" placeholder="Option A" required>
            <input type="text" class="form-input" id="nteacher-q-opt1" style="padding:8px 10px; font-size:0.8rem; border-radius:6px;" placeholder="Option B" required>
            <input type="text" class="form-input" id="nteacher-q-opt2" style="padding:8px 10px; font-size:0.8rem; border-radius:6px;" placeholder="Option C" required>
            <input type="text" class="form-input" id="nteacher-q-opt3" style="padding:8px 10px; font-size:0.8rem; border-radius:6px;" placeholder="Option D" required>
          </div>

          <div class="form-group" style="margin-bottom:12px;">
            <label class="form-label" style="font-size:0.75rem;">Correct Option</label>
            <select class="form-input" id="nteacher-q-ans" style="padding:10px 12px; font-size:0.85rem; border-radius:6px;" required>
              <option value="0">Option A</option>
              <option value="1">Option B</option>
              <option value="2">Option C</option>
              <option value="3">Option D</option>
            </select>
          </div>

          <div class="form-group" style="margin-bottom:18px;">
            <label class="form-label" style="font-size:0.75rem;">Worked Solution Explanation</label>
            <textarea class="form-input" id="nteacher-q-exp" style="padding:10px; font-size:0.85rem; border-radius:6px; min-height:50px;" placeholder="Identify histological clues and cellular pathways..." required></textarea>
          </div>

          <button type="submit" class="btn btn-login" style="padding:10px; background:#10b981; border-color:#10b981;">Transmit Question</button>
        </form>
      </div>

      <div style="display:flex; flex-direction:column; gap:20px;">
        <div class="card" style="padding:20px; border-left:4px solid #10b981;">
          <h3 class="section-title" style="font-size:1rem; margin-bottom:10px; color:#10b981;">Uploaded Questions Logs</h3>
          <div style="max-height:180px; overflow-y:auto; border:1px solid var(--border-light); border-radius:6px;">
            ${uploadedHTML}
          </div>
        </div>

        <div class="card" style="padding:20px; border-left:4px solid #10b981;">
          <h3 class="section-title" style="font-size:1rem; margin-bottom:12px; color:#10b981;">Class Diagnosis Monitor</h3>
          <ul style="list-style:none; padding:0; font-size:0.8rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:8px;">
            <li style="display:flex; justify-content:space-between;">
              <span>⚛️ Physics: Refraction & wave optics</span>
              <strong style="color:#ef4444;">52% of class struggling</strong>
            </li>
            <li style="display:flex; justify-content:space-between;">
              <span>🧪 Chemistry: Biomolecules amino acids</span>
              <strong style="color:#f59e0b;">30% of class struggling</strong>
            </li>
            <li style="display:flex; justify-content:space-between;">
              <span>🧬 Biology: Cell membrane structures</span>
              <strong style="color:#22c55e;">8% of class struggling</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

// =========================================================================
// 28. NEET FOUNDATION EVENT HANDLERS & ROUTING INTERACTIVE LOGIC
// =========================================================================

function bindNEETAcademyEvents() {
  const tabs = document.querySelectorAll(".iit-nav-tabs .neet-tab-btn");
  tabs.forEach(btn => {
    btn.addEventListener("click", () => {
      const subtab = btn.getAttribute("data-neet-subtab");
      AppState.neetAcademy.activeSubTab = subtab;
      
      window.selectedNEETSubject = null;
      window.activeNEETTopic = null;
      window.activeNEETQuiz = null;
      window.activeNEETMock = null;
      
      switchView("neet-academy");
    });
  });
}

// Open locked/unlocked achievements for NEET
window.claimNEETAchievementInfo = function(achId) {
  const ach = AppState.neetAcademy.achievements.find(a => a.id === achId);
  if (!ach) return;

  const title = ach.name;
  const status = ach.unlocked ? "🟢 Unlocked" : "🔒 Locked";
  
  const modalBody = document.getElementById("iit-modal-body");
  modalBody.innerHTML = `
    <div style="text-align:center; padding:20px 0;">
      <div style="font-size:3.5rem; margin-bottom:12px;">${ach.icon}</div>
      <h3 style="font-size:1.3rem; font-weight:800; color:var(--text-primary); margin-bottom:4px;">${title}</h3>
      <span style="font-size:0.75rem; font-weight:700; color:${ach.unlocked ? '#10b981' : 'var(--text-secondary)'}; background:${ach.unlocked ? 'rgba(16,185,129,0.08)' : 'var(--bg-main)'}; padding:4px 10px; border-radius:20px; text-transform:uppercase;">${status}</span>
      <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:16px; line-height:1.4;">${ach.desc}</p>
      ${ach.unlocked ? `
        <div style="background:rgba(16,185,129,0.05); border:1px solid rgba(16,185,129,0.15); padding:10px; border-radius:6px; margin-top:20px; font-size:0.75rem; color:#047857;">
          Achievement unlocked! +200 XP has been credited to your medical foundation scores.
        </div>
      ` : `
        <div style="background:rgba(245,158,11,0.05); border:1px solid rgba(245,158,11,0.15); padding:10px; border-radius:6px; margin-top:20px; font-size:0.75rem; color:#b45309;">
          Solve custom biological diagram sheets and mock tests inside the syllabus center to unlock this badge.
        </div>
      `}
    </div>
  `;

  document.getElementById("iit-modal-overlay").classList.remove("hide");
};

// Select subject card in NEET roadmap
window.selectNEETSubject = function(subjId) {
  window.selectedNEETSubject = subjId;
  switchView("neet-academy");
};

// Back to subjects grid
window.backToNEETSubjectsGrid = function() {
  window.selectedNEETSubject = null;
  switchView("neet-academy");
};

// Topic Detail drawers
window.openNEETTopicLearningCenter = function(subjectId, topicName) {
  window.activeNEETTopic = { subjectId, topicName };
  const details = getNEETTopicDetails(subjectId, topicName);
  
  let examplesHTML = "";
  details.examples.forEach((ex, idx) => {
    examplesHTML += `
      <div class="example-card-item" style="border-left-color:#10b981; background:rgba(16,185,129,0.02)">
        <div class="example-card-title" style="color:#10b981;">Worked Example ${idx + 1}</div>
        <p class="example-card-text"><strong>Q:</strong> ${ex.q}</p>
        <p class="example-card-text" style="color:var(--text-primary); margin-top:4px;"><strong>Sol:</strong> ${ex.a}</p>
      </div>
    `;
  });

  const modalBody = document.getElementById("iit-modal-body");
  modalBody.innerHTML = `
    <div class="topic-drawer-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px;">
        <div>
          <span style="font-size:0.7rem; font-weight:700; color:var(--text-secondary); text-transform:uppercase;">Topic Learning Center</span>
          <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); margin-top:2px;">${topicName}</h2>
        </div>
        <span class="subject-card-badge" style="padding: 3px 8px; font-size:0.7rem; background:rgba(16,185,129,0.08); color:#10b981; font-weight:700;">${details.difficulty} Level</span>
      </div>

      <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:20px; font-size:0.85rem; line-height:1.5;">
        <!-- Left: Notes, Formulas, Examples -->
        <div>
          <h4 style="font-weight:700; margin-bottom:6px; color:#059669;">Concept Notes</h4>
          <div class="concept-note-box">${details.notes}</div>

          <h4 style="font-weight:700; margin-bottom:6px; color:#059669;">Visual Diagram / Key Formula</h4>
          <div style="text-align:center;">${details.diagram}</div>
          <div class="visual-formula-box" style="color:#059669; border-color:rgba(16,185,129,0.15); background:linear-gradient(135deg, rgba(16,185,129,0.03) 0%, rgba(6,182,212,0.03) 100%);">${details.formula}</div>

          <h4 style="font-weight:700; margin-bottom:8px; color:#059669;">Worked Examples</h4>
          ${examplesHTML}
        </div>

        <!-- Right: Tricks, Mistakes, Actions -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          <div class="tricks-warnings-grid" style="grid-template-columns:1fr; margin-top:0;">
            <div class="trick-box" style="border-color:#10b981; background:rgba(16,185,129,0.03); color:#047857; padding: 12px; border-radius: 8px; border-left: 3px solid #10b981; margin-bottom: 8px;">
              <strong style="display:block; margin-bottom:4px; font-weight:700; font-size:0.8rem;">💡 Important Mnemonics & Tricks</strong>
              <span style="font-size:0.75rem; line-height:1.3; display:block;">${details.tricks}</span>
            </div>
            <div class="mistake-box" style="border-color:#ef4444; background:rgba(239,68,68,0.03); color:#b91c1c; padding: 12px; border-radius: 8px; border-left: 3px solid #ef4444;">
              <strong style="display:block; margin-bottom:4px; font-weight:700; font-size:0.8rem;">⚠️ Common Pitfalls & Mistakes</strong>
              <span style="font-size:0.75rem; line-height:1.3; display:block;">${details.mistakes}</span>
            </div>
          </div>

          <!-- Curriculum Material Status Checklist -->
          <div class="card" style="padding:14px; background:#f0fdf4; border:1px solid #c6f6d5; border-radius:8px;">
            <strong style="font-size:0.8rem; color:#0f766e; display:block; margin-bottom:8px;">📚 Topic Resources & Activities</strong>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:0.72rem; color:#1e293b;">
              <div>🟢 <strong>Concept Notes</strong> (Study)</div>
              <div>🟢 <strong>Visual Diagrams</strong> (Review)</div>
              <div>🟢 <strong>Interactive Learning</strong> (Lab)</div>
              <div>🟢 <strong>Revision Notes</strong> (Recall)</div>
              <div>🟢 <strong>Interactive Activities</strong> (Active)</div>
              <div>🟢 <strong>Topic Tests</strong> (Timed)</div>
            </div>
          </div>

          <!-- Practice Sheet Question Distribution -->
          <div class="card" style="padding:14px; background:#f8fafc; border:1px solid var(--border-light); border-radius:8px;">
            <strong style="font-size:0.8rem; color:#334155; display:block; margin-bottom:8px;">📝 Practice Question Banks Loaded</strong>
            <div style="display:flex; flex-wrap:wrap; gap:4px;">
              <span style="font-size:0.62rem; font-weight:700; background:#e2e8f0; color:#475569; padding:2px 6px; border-radius:4px;">Easy</span>
              <span style="font-size:0.62rem; font-weight:700; background:#e2e8f0; color:#475569; padding:2px 6px; border-radius:4px;">Medium</span>
              <span style="font-size:0.62rem; font-weight:700; background:#e2e8f0; color:#475569; padding:2px 6px; border-radius:4px;">Advanced</span>
              <span style="font-size:0.62rem; font-weight:700; background:#fee2e2; color:#ef4444; padding:2px 6px; border-radius:4px;">Olympiad</span>
              <span style="font-size:0.62rem; font-weight:700; background:#dcfce7; color:#15803d; padding:2px 6px; border-radius:4px;">Medical Aptitude</span>
              <span style="font-size:0.62rem; font-weight:700; background:#e0f2fe; color:#0369a1; padding:2px 6px; border-radius:4px;">Case-Based</span>
              <span style="font-size:0.62rem; font-weight:700; background:#fef9c3; color:#a16207; padding:2px 6px; border-radius:4px;">Diagram-Based</span>
              <span style="font-size:0.62rem; font-weight:700; background:#f3e8ff; color:#7e22ce; padding:2px 6px; border-radius:4px;">MCQs</span>
            </div>
          </div>

          <button class="btn btn-login" style="margin-top:4px; background:linear-gradient(135deg, #10b981 0%, #059669 100%); border-color:#10b981;" onclick="window.startNEETPracticeSessionFromCenter('${subjectId}', '${topicName}')">Launch Practice Quiz</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("iit-modal-overlay").classList.remove("hide");
};

// Launch practice directly from drawer
window.startNEETPracticeSessionFromCenter = function(subjectId, topicName) {
  window.closeIITModal();
  AppState.neetAcademy.activeSubTab = "practice";
  
  const details = getNEETTopicDetails(subjectId, topicName);
  window.activeNEETQuiz = {
    subjectId: subjectId,
    topicName: topicName,
    questions: details.questions,
    currentQuestionIdx: 0,
    selectedOptionIdx: null,
    answerChecked: false,
    score: 0
  };

  switchView("neet-academy");
};

// Start random diagnostic quiz
window.startRandomNEETQuiz = function() {
  window.activeNEETQuiz = {
    subjectId: "biology",
    topicName: "Random Diagnostics",
    questions: [
      { q: "Which of the following blood vessels contains the highest concentration of oxygenated blood?", options: ["Pulmonary Artery", "Pulmonary Vein", "Superior Vena Cava", "Jugular Vein"], ans: 1, exp: "The Pulmonary Vein carries newly oxygenated blood directly from the respiratory lungs back to the Left Atrium of the heart." },
      { q: "What is the primary site of nutrient absorption inside the human digestive tract?", options: ["Stomach", "Duodenum", "Small Intestine (Jejunum/Ileum)", "Large Intestine"], ans: 2, exp: "The small intestine has millions of microscopic folds called villi and microvilli, which maximize surface area for final nutrient transport into bloodstream capillaries." }
    ],
    currentQuestionIdx: 0,
    selectedOptionIdx: null,
    answerChecked: false,
    score: 0
  };
  switchView("neet-academy");
};

// Select quiz option
window.selectNEETQuizOption = function(idx) {
  if (window.activeNEETQuiz.answerChecked) return;
  window.activeNEETQuiz.selectedOptionIdx = idx;
  switchView("neet-academy");
};

// Check answer
window.checkNEETQuizAnswer = function() {
  const quiz = window.activeNEETQuiz;
  if (quiz.selectedOptionIdx === null) return;
  
  quiz.answerChecked = true;
  const q = quiz.questions[quiz.currentQuestionIdx];
  
  if (quiz.selectedOptionIdx === q.ans) {
    quiz.score++;
    AppState.neetAcademy.xp += 20;
    AppState.user.points += 20;
    showToast("success", "Correct Answer! +20 XP earned.");
  } else {
    showToast("danger", "Incorrect Answer. Review clinical solution remarks.");
  }

  updateStudentUI();
  switchView("neet-academy");
};

// Next quiz question
window.nextNEETQuizQuestion = function() {
  const quiz = window.activeNEETQuiz;
  quiz.currentQuestionIdx++;
  quiz.selectedOptionIdx = null;
  quiz.answerChecked = false;
  switchView("neet-academy");
};

// Finish quiz
window.finishNEETQuizSession = function() {
  const quiz = window.activeNEETQuiz;
  const total = quiz.questions.length;

  if (quiz.score === total) {
    AppState.neetAcademy.conceptsCompleted = Math.min(AppState.neetAcademy.conceptsCompleted + 1, 72);
    AppState.neetAcademy.questionsSolved += total;
    AppState.neetAcademy.readinessScore = Math.min(AppState.neetAcademy.readinessScore + 2, 100);
    
    // Unlock Anatomy badge as demo if perfect score
    if (!AppState.neetAcademy.achievements[1].unlocked) {
      AppState.neetAcademy.achievements[1].unlocked = true;
      setTimeout(() => {
        window.triggerNEETAchievementUnlock("anatomy");
      }, 500);
    }
  }

  window.activeNEETQuiz = null;
  AppState.neetAcademy.activeSubTab = "syllabus";
  updateStudentUI();
  switchView("neet-academy");
};

// Quit quiz
window.quitNEETQuizSession = function() {
  window.activeNEETQuiz = null;
  switchView("neet-academy");
};

// Start mock test - NEET
window.startNEETMockTest = function(mockId) {
  const mockNames = {
    "nmock-1": "Biology Topic Test: Cell Organelles",
    "nmock-2": "Human Physiology Subject Mock Exam",
    "nmock-3": "Botany Kingdom Olympiad Mock Test",
    "nmock-4": "National Medical Foundation Scholarship Test"
  };

  const mockQuestions = [
    { q: "Which organelle is bounded by a double membrane and contains its own circular DNA?", options: ["Lysosome", "Mitochondria", "Ribosome", "Endoplasmic Reticulum"], ans: 1, exp: "Mitochondria (and Chloroplasts) have their own circular chromosomes and 70S ribosomes, supporting the endosymbiotic theory." },
    { q: "Identify the hormone responsible for decreasing water excretion in human urine outputs?", options: ["Aldosterone", "Thyroxine", "Antidiuretic Hormone (ADH)", "Insulin"], ans: 2, exp: "ADH (Vasopressin) acts on kidney collecting ducts to increase water reabsorption channels (aquaporins), reducing urine output volume." },
    { q: "Which pigment facilitates the initial step of light energy conversion during photosynthesis?", options: ["Carotenoid", "Xanthophyll", "Chlorophyll a", "Anthocyanin"], ans: 2, exp: "Chlorophyll a is the primary reaction center pigment that undergoes photo-oxidation, releasing electrons to electron transport chains." },
    { q: "What is the structural monomer forming proteins in living organisms?", options: ["Fatty Acid", "Nucleotide", "Amino Acid", "Glucose"], ans: 2, exp: "Amino acids are nitrogen-containing organic monomers that bind via peptide linkages to form protein folds." },
    { q: "In biological structures, which cell wall layer holds adjacent plant cell walls together?", options: ["Middle Lamella", "Primary Wall", "Secondary Wall", "Plasma Membrane"], ans: 0, exp: "The middle lamella, composed of calcium and magnesium pectate, acts as the intercellular glue binding cell walls." }
  ];

  window.activeNEETMock = {
    id: mockId,
    name: mockNames[mockId] || "Mock Test Assessment",
    questions: mockQuestions,
    answers: [null, null, null, null, null],
    currentQuestionIdx: 0,
    timeRemaining: 120
  };

  window.activeNEETMock.timerInterval = setInterval(() => {
    if (!window.activeNEETMock) return;
    window.activeNEETMock.timeRemaining--;
    
    const min = Math.floor(window.activeNEETMock.timeRemaining / 60);
    const sec = String(window.activeNEETMock.timeRemaining % 60).padStart(2, '0');
    
    const timerEl = document.getElementById("neet-countdown-timer");
    if (timerEl) {
      timerEl.textContent = `${min}:${sec}`;
    }

    if (window.activeNEETMock.timeRemaining <= 0) {
      clearInterval(window.activeNEETMock.timerInterval);
      window.submitNEETMockTestAnswers();
    }
  }, 1000);

  switchView("neet-academy");
};

// Select mock option
window.selectNEETMockOption = function(idx) {
  const mock = window.activeNEETMock;
  mock.answers[mock.currentQuestionIdx] = idx;
  switchView("neet-academy");
};

// Navigate mock questions
window.navigateNEETMockQuestion = function(idx) {
  const mock = window.activeNEETMock;
  if (idx < 0 || idx >= mock.questions.length) return;
  mock.currentQuestionIdx = idx;
  switchView("neet-academy");
};

// Quit mock test
window.quitNEETMockTest = function() {
  if (window.activeNEETMock && window.activeNEETMock.timerInterval) {
    clearInterval(window.activeNEETMock.timerInterval);
  }
  window.activeNEETMock = null;
  switchView("neet-academy");
};

// Submit NEET mock
window.submitNEETMockTestAnswers = function() {
  const mock = window.activeNEETMock;
  if (!mock) return;
  
  if (mock.timerInterval) {
    clearInterval(mock.timerInterval);
  }

  let correctCount = 0;
  mock.questions.forEach((q, idx) => {
    if (mock.answers[idx] === q.ans) {
      correctCount++;
    }
  });

  const percentage = Math.round((correctCount / mock.questions.length) * 100);
  
  AppState.neetAcademy.mockTestsCompleted++;
  AppState.neetAcademy.xp += 150;
  AppState.user.points += 100;
  AppState.neetAcademy.readinessScore = Math.min(AppState.neetAcademy.readinessScore + 3, 100);

  const modalBody = document.getElementById("iit-modal-body");
  modalBody.innerHTML = `
    <div style="text-align:center; padding:20px 0; line-height:1.6;">
      <div style="font-size:3rem; margin-bottom:12px;">📊</div>
      <h3 style="font-size:1.3rem; font-weight:800; color:var(--text-primary); margin-bottom:4px;">Assessment Complete!</h3>
      <p style="color:var(--text-secondary); font-size:0.85rem; margin-bottom:20px;">Your scorecard for ${mock.name}</p>

      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; font-size:0.85rem; text-align:left; max-width:400px; margin: 0 auto 24px auto;">
        <div style="background:#f8fafc; padding:10px; border-radius:6px; border:1px solid var(--border-light);">
          <span style="font-size:0.65rem; color:var(--text-secondary); display:block;">Questions Attempted</span>
          <strong>${mock.answers.filter(a => a !== null).length} / ${mock.questions.length}</strong>
        </div>
        <div style="background:#f8fafc; padding:10px; border-radius:6px; border:1px solid var(--border-light);">
          <span style="font-size:0.65rem; color:var(--text-secondary); display:block;">Accuracy Rate</span>
          <strong style="color:${percentage >= 80 ? '#22c55e' : '#f59e0b'};">${percentage}%</strong>
        </div>
        <div style="background:#f8fafc; padding:10px; border-radius:6px; border:1px solid var(--border-light);">
          <span style="font-size:0.65rem; color:var(--text-secondary); display:block;">State Rank Standing</span>
          <strong>#9 / 1200 Candidates</strong>
        </div>
        <div style="background:#f8fafc; padding:10px; border-radius:6px; border:1px solid var(--border-light);">
          <span style="font-size:0.65rem; color:var(--text-secondary); display:block;">Points Awarded</span>
          <strong style="color:#10b981;">+150 XP (+100 Points)</strong>
        </div>
      </div>

      <div style="background:rgba(16,185,129,0.03); border-left:4px solid #10b981; border-radius: 0 var(--radius-md) var(--radius-md) 0; padding:14px; text-align:left; max-width:400px; margin:0 auto; font-size:0.8rem; color:#047857; margin-bottom:20px;">
        <strong>Tutor Suggestions:</strong> Outstanding anatomy and cytology conceptual accuracies! Recommend reviews of wave parameters inside Medical Physics chapters to maintain full diagnostics index score.
      </div>

      <button class="btn btn-login" style="width:auto; padding:10px 30px; background:#10b981; border-color:#10b981;" onclick="window.closeIITModal()">Claim Scorecard</button>
    </div>
  `;

  window.activeNEETMock = null;
  AppState.neetAcademy.activeSubTab = "mocktest";
  updateStudentUI();
  
  document.getElementById("iit-modal-overlay").classList.remove("hide");
  switchView("neet-academy");
};

// Start Daily Medical challenge quiz modal
window.startMedicalChallenge = function(subjId) {
  const challenge = AppState.neetAcademy.dailyChallenges[subjId];
  if (!challenge) return;

  const names = {
    biology: "Biology Challenge",
    anatomy: "Human Body Challenge",
    medical: "Medical Science Quiz",
    diagram: "Diagram Identification",
    disease: "Disease Awareness Challenge",
    health: "Health Knowledge Challenge"
  };

  let optionsHTML = "";
  challenge.options.forEach((opt, idx) => {
    let classes = "quiz-option-btn";
    let statusChar = String.fromCharCode(65 + idx);
    
    if (challenge.solved && idx === challenge.ans) {
      classes += " correct";
    }

    optionsHTML += `
      <button class="${classes}" onclick="window.submitMedicalChallengeAnswer('${subjId}', ${idx})" ${challenge.solved ? 'disabled' : ''}>
        <span class="option-indicator">${statusChar}</span>
        <span>${opt}</span>
      </button>
    `;
  });

  const modalBody = document.getElementById("iit-modal-body");
  modalBody.innerHTML = `
    <div style="padding:10px 0;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <h3 style="font-size:1.15rem; font-weight:800; color:var(--text-primary); margin:0;">Daily Medical Challenge: ${names[subjId]}</h3>
        <span style="font-size:0.75rem; font-weight:700; color:#059669;">Reward: +50 XP</span>
      </div>

      <div style="background:#f8fafc; border:1px solid var(--border-light); padding:16px; border-radius:6px; font-weight:600; margin-bottom:18px; font-size:0.92rem; line-height:1.4;">
        ${challenge.q}
      </div>

      <div class="quiz-options-list">
        ${optionsHTML}
      </div>

      ${challenge.solved ? `
        <div class="quiz-explanation-box" style="border-left-color:#10b981; color:#047857; background:#e6fdf5;">
          <strong>Clinical Explanations:</strong><br>
          ${challenge.exp}
        </div>
      ` : ''}

      <div style="display:flex; justify-content:flex-end; margin-top:20px; border-top:1px solid var(--border-light); padding-top:12px;">
        <button class="btn btn-secondary" style="width:auto; padding:8px 16px; font-size:0.8rem; border-radius:6px; border-color:#10b981; color:#10b981;" onclick="window.closeIITModal()">Close</button>
      </div>
    </div>
  `;

  document.getElementById("iit-modal-overlay").classList.remove("hide");
};

// Submit Daily challenge
window.submitMedicalChallengeAnswer = function(subjId, idx) {
  const challenge = AppState.neetAcademy.dailyChallenges[subjId];
  if (!challenge || challenge.solved) return;

  challenge.solved = true;
  if (idx === challenge.ans) {
    AppState.neetAcademy.xp += 50;
    AppState.user.points += 50;
    AppState.neetAcademy.streak++;
    showToast("success", "Correct! +50 XP awarded. Daily streak updated.");
  } else {
    showToast("danger", "Incorrect answer. Review worked solution detail.");
  }

  updateStudentUI();
  window.closeIITModal();
  switchView("neet-academy");
  
  setTimeout(() => {
    window.startMedicalChallenge(subjId);
  }, 100);
};

// Trigger unlocked achievement congratulation overlay
window.triggerNEETAchievementUnlock = function(achId) {
  const ach = AppState.neetAcademy.achievements.find(a => a.id === achId);
  if (!ach) return;

  document.getElementById("unlock-badge-icon").textContent = ach.icon;
  document.getElementById("unlock-badge-title").textContent = ach.name;
  document.getElementById("unlock-badge-desc").textContent = ach.desc;
  
  AppState.neetAcademy.xp += 200;
  updateStudentUI();

  document.getElementById("achievement-unlock-overlay").classList.remove("hide");
};

// Submit Teacher Form
window.submitNEETTeacherQuestion = function(e) {
  e.preventDefault();

  const subj = document.getElementById("nteacher-q-subject").value;
  const text = document.getElementById("nteacher-q-text").value.trim();
  const opt0 = document.getElementById("nteacher-q-opt0").value.trim();
  const opt1 = document.getElementById("nteacher-q-opt1").value.trim();
  const opt2 = document.getElementById("nteacher-q-opt2").value.trim();
  const opt3 = document.getElementById("nteacher-q-opt3").value.trim();
  const ans = parseInt(document.getElementById("nteacher-q-ans").value);
  const exp = document.getElementById("nteacher-q-exp").value.trim();

  if (!text || !opt0 || !opt1 || !opt2 || !opt3 || !exp) return;

  const newQ = {
    subject: subj,
    q: text,
    options: [opt0, opt1, opt2, opt3],
    ans: ans,
    exp: exp
  };

  AppState.neetAcademy.teacherQuestions.push(newQ);
  showToast("success", "Medical practice question loaded into anatomy database.");
  
  document.getElementById("nteacher-q-text").value = "";
  document.getElementById("nteacher-q-opt0").value = "";
  document.getElementById("nteacher-q-opt1").value = "";
  document.getElementById("nteacher-q-opt2").value = "";
  document.getElementById("nteacher-q-opt3").value = "";
  document.getElementById("nteacher-q-exp").value = "";
  
  switchView("neet-academy");
};

// =========================================================================
// 10. NEW MODULES & ROLE PORTALS IMPLEMENTATION
// =========================================================================

// --- A. PARENT PORTAL HOME ---
function getParentHomeHTML() {
  const parentMsgStatus = AppState.whatsappSent ? "Sent via WhatsApp" : "Pending Dispatch";
  const parentMsgColor = AppState.whatsappSent ? "#22c55e" : "#f59e0b";

  return `
    <div class="parent-home-view animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <div class="page-header">
        <div class="page-title-group">
          <h1>👨‍👩‍👦 Parent Insights Portal</h1>
          <p>Welcome, ${AppState.user.name}. Track Alexander's school records and coordinate with teachers.</p>
        </div>
      </div>

      <!-- Fees Pending Alert (Page 2 Requirement) -->
      <div class="card" style="border-left: 5px solid #ef4444; background: rgba(239, 68, 68, 0.03); display: flex; justify-content: space-between; align-items: center; padding: 18px 24px; border-radius: var(--radius-md);">
        <div style="display:flex; align-items:center; gap:16px;">
          <span style="font-size:1.8rem;">⚠️</span>
          <div>
            <h3 style="margin:0; font-size:1.05rem; color:var(--text-primary);">Outstanding Tuition Fees: $4,500</h3>
            <p style="margin:4px 0 0 0; font-size:0.8rem; color:var(--text-secondary);">Term 2 balance is past due. Settle the balance to prevent service blockages.</p>
          </div>
        </div>
        <button class="btn btn-login" style="width:auto; padding:10px 20px; font-size:0.85rem; background:#ef4444; border-color:#ef4444; font-weight:700;" onclick="switchView('fees')">Pay Dues Now</button>
      </div>

      <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:24px;">
        <!-- Left Section: Student Profile & Analytics -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          <!-- Child Summary Card -->
          <div class="card" style="padding:24px;">
            <h3 class="section-title" style="margin-top:0;">👦 Student Profile Summary</h3>
            <div style="display:flex; align-items:center; gap:20px; margin-bottom:20px;">
              <div style="width:64px; height:64px; border-radius:50%; background:linear-gradient(135deg, var(--primary), var(--secondary)); display:flex; align-items:center; justify-content:center; color:white; font-size:1.8rem; font-weight:700;">AV</div>
              <div>
                <h4 style="margin:0; font-size:1.1rem; color:var(--text-primary);">Alexander Vance</h4>
                <p style="margin:4px 0 0 0; font-size:0.85rem; color:var(--text-secondary);">Class 12-A • Roll No: INX-2026-89</p>
              </div>
            </div>
            
            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:16px; margin-bottom:20px;">
              <div style="background:var(--bg-main); padding:12px; border-radius:8px; border:1px solid var(--border-light); text-align:center;">
                <div style="font-size:1.4rem; font-weight:800; color:var(--primary);">92.5%</div>
                <div style="font-size:0.75rem; color:var(--text-secondary);">Attendance</div>
              </div>
              <div style="background:var(--bg-main); padding:12px; border-radius:8px; border:1px solid var(--border-light); text-align:center;">
                <div style="font-size:1.4rem; font-weight:800; color:var(--success);">#4</div>
                <div style="font-size:0.75rem; color:var(--text-secondary);">Class Rank</div>
              </div>
              <div style="background:var(--bg-main); padding:12px; border-radius:8px; border:1px solid var(--border-light); text-align:center;">
                <div style="font-size:1.4rem; font-weight:800; color:var(--accent);">A+</div>
                <div style="font-size:0.75rem; color:var(--text-secondary);">Average Grade</div>
              </div>
              <div style="background:var(--bg-main); padding:12px; border-radius:8px; border:1px solid var(--border-light); text-align:center;">
                <div style="font-size:1.4rem; font-weight:800; color:var(--warning);">1,240</div>
                <div style="font-size:0.75rem; color:var(--text-secondary);">Learning Points</div>
              </div>
            </div>

            <button class="btn btn-secondary" onclick="switchView('results')">📊 View Detailed Report Card</button>
          </div>

          <!-- Academic Results Card & WhatsApp Sharing -->
          <div class="card" style="padding:24px;">
            <h3 class="section-title" style="margin-top:0;">📈 Recent Exam Scores</h3>
            <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:20px;">
              <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border-light);">
                <span>Mathematics</span><strong>90 / 100 (A+)</strong>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border-light);">
                <span>Physics</span><strong>78 / 100 (B+)</strong>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border-light);">
                <span>Chemistry</span><strong>92 / 100 (A+)</strong>
              </div>
            </div>

            <div style="background:#e6fdf5; border:1px solid rgba(37,211,102,0.3); border-radius:8px; padding:12px; display:flex; justify-content:space-between; align-items:center; font-size:0.8rem;">
              <span>WhatsApp Reports: <strong style="color:${parentMsgColor}">${parentMsgStatus}</strong></span>
              <button class="btn btn-login" style="background:#25d366; border-color:#25d366; color:white; width:auto; padding:6px 12px; font-size:0.75rem; font-weight:700;" onclick="window.dispatchResultsToWhatsApp()">Send via WhatsApp</button>
            </div>
          </div>
        </div>

        <!-- Right Section: Teacher Communications Hub -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          <!-- Class Teacher Card (Page 2 Requirement) -->
          <div class="card" style="padding:24px;">
            <h3 class="section-title" style="margin-top:0;">👩‍🏫 Assigned Class Teacher</h3>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:18px;">Direct link to connect with your child's supervisor.</p>
            
            <div style="display:flex; align-items:center; gap:16px; margin-bottom:20px; background:var(--bg-main); padding:16px; border-radius:12px; border:1px solid var(--border-light);">
              <div style="width:52px; height:52px; border-radius:50%; background:#7c3aed; display:flex; align-items:center; justify-content:center; color:white; font-size:1.5rem; font-weight:700;">RV</div>
              <div>
                <h4 style="margin:0; font-size:1rem; color:var(--text-primary);">Mrs. Rose Vance</h4>
                <p style="margin:2px 0 0 0; font-size:0.8rem; color:var(--text-secondary);">Mathematics Teacher • Class 12-A</p>
                <p style="margin:2px 0 0 0; font-size:0.75rem; color:#2563eb;">rose.vance@innoxel.edu</p>
              </div>
            </div>

            <!-- Communication Buttons -->
            <div style="display:flex; flex-direction:column; gap:10px;">
              <button class="btn btn-login" style="display:flex; align-items:center; justify-content:center; gap:8px;" onclick="window.callTeacherSimulate()">
                📞 Call Class Teacher
              </button>
              <button class="btn btn-secondary" style="display:flex; align-items:center; justify-content:center; gap:8px;" onclick="window.chatTeacherSimulate()">
                💬 Chat in Web App
              </button>
              <button class="btn btn-secondary" style="border-color:#25d366; color:#25d366; display:flex; align-items:center; justify-content:center; gap:8px;" onclick="window.chatWhatsAppTeacherSimulate()">
                💬 WhatsApp Chat
              </button>
            </div>
          </div>

          <!-- Principal Direct Message Card -->
          <div class="card" style="padding:24px;">
            <h3 class="section-title" style="margin-top:0;">🏛️ Principal Info & Desk</h3>
            <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
              <div style="width:40px; height:40px; border-radius:50%; background:#e11d48; display:flex; align-items:center; justify-content:center; color:white; font-weight:700;">SC</div>
              <div>
                <h5 style="margin:0; font-size:0.9rem; color:var(--text-primary);">Dr. Sarah Connor</h5>
                <span style="font-size:0.75rem; color:var(--text-secondary);">School Principal</span>
              </div>
            </div>
            <p style="font-size:0.78rem; color:var(--text-secondary); line-height:1.4; margin:0 0 14px 0;">Principal Office check-in lines are open daily from 02:00 PM to 04:00 PM for parenting consultations.</p>
            <button class="btn btn-secondary" style="font-size:0.78rem; padding:8px 14px;" onclick="showToast('info','Principal appointments are booked via the Help Center.')">Schedule Meeting</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- B. TEACHER PORTAL HOME ---
function getTeacherHomeHTML() {
  return `
    <div class="teacher-home-view animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <div class="page-header">
        <div class="page-title-group">
          <h1>👩‍🏫 Teacher Dashboard (Class 12-A)</h1>
          <p>Welcome back, Mrs. Rose Vance. Manage attendance, grade records, and syllabus parameters.</p>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:20px;">
        <div class="card stat-card" style="border-top: 4px solid var(--primary);">
          <div style="font-size:2rem; font-weight:800;">42</div>
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">Total Class Students</div>
        </div>
        <div class="card stat-card" style="border-top: 4px solid var(--success);">
          <div style="font-size:2rem; font-weight:800;">95.2%</div>
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">Today's Attendance (FRS)</div>
        </div>
        <div class="card stat-card" style="border-top: 4px solid var(--accent);">
          <div style="font-size:2rem; font-weight:800;">24 / 30</div>
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">Syllabus Chapters Completed</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:24px;">
        <!-- Quick Actions & Attendance Check-in -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          <!-- FRS Teacher Check-in Card (Page 1 Requirement) -->
          <div class="card" style="padding:24px;">
            <h3 class="section-title" style="margin-top:0;">📸 FRS Teacher Verification Check-in</h3>
            <p style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:16px;">Verify your presence daily via the Facial Recognition System (FRS) scanner.</p>
            
            <div style="background:var(--bg-main); border:1px solid var(--border-light); border-radius:12px; height:140px; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:8px;">
              <span style="font-size:2rem;">👩‍🏫</span>
              <span style="font-size:0.8rem; font-weight:700; color:var(--success);">Status: Verified Checked-in (08:15 AM)</span>
            </div>

            <button class="btn btn-login" style="margin-top:16px;" onclick="window.triggerTeacherFRSScan()">
              Run Face Scan Re-verification
            </button>
          </div>

          <!-- Class Attendance Navigation -->
          <div class="card" style="padding:24px;">
            <h3 class="section-title" style="margin-top:0;">📝 Student Attendance Records</h3>
            <p style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:16px;">Manage daily attendance, view FRS scanner logs, and submit registers.</p>
            <button class="btn btn-secondary" onclick="switchView('attendance')">Open FRS Attendance Sheets</button>
          </div>
        </div>

        <!-- Academic Inputs -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="margin-top:0;">📚 Academies Syllabus Path Builder</h3>
          <p style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:16px;">Select competitive stream and load new study resources (Class notes, MCQs, Descriptive solutions).</p>
          
          <form id="teacher-syllabus-upload-form" onsubmit="window.submitTeacherSyllabusUpload(event)" style="display:flex; flex-direction:column; gap:12px;">
            <div class="form-group">
              <label class="form-label" style="font-size:0.75rem;">Competitive Academy Stream</label>
              <select id="teacher-stream-select" class="form-input" style="padding:8px 12px; font-size:0.85rem;">
                <option value="iit">IIT Academy</option>
                <option value="neet">NEET Academy</option>
                <option value="poly">Polytechnic Academy</option>
                <option value="ipe">IPE Academy</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" style="font-size:0.75rem;">Upload Resource Type</label>
              <select id="teacher-resource-type" class="form-input" style="padding:8px 12px; font-size:0.85rem;">
                <option value="notes">Class Notes & Textbooks</option>
                <option value="q">Important Questions</option>
                <option value="practice">Practice MCQ Bits ("Bids")</option>
                <option value="tests">Descriptive Mock Tests</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" style="font-size:0.75rem;">Resource Title / Topic Name</label>
              <input type="text" id="teacher-resource-title" class="form-input" placeholder="e.g. Kinematics Formulas PDF" required style="padding:8px 12px; font-size:0.85rem;">
            </div>

            <button type="submit" class="btn btn-login" style="margin-top:8px;">Load Resource to Academy</button>
          </form>
        </div>
      </div>
    </div>
  `;
}

// --- C. PRINCIPAL PORTAL HOME ---
function getPrincipalHomeHTML() {
  return `
    <div class="principal-home-view animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <div class="page-header">
        <div class="page-title-group">
          <h1>🏛️ Principal Administrative Portal</h1>
          <p>Welcome, Dr. Sarah Connor. Direct access to school operations, attendance, and metrics.</p>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:16px;">
        <div class="card stat-card" style="border-top: 4px solid var(--primary);">
          <div style="font-size:1.8rem; font-weight:800;">1,240</div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">Total Enrolled Students</div>
        </div>
        <div class="card stat-card" style="border-top: 4px solid var(--success);">
          <div style="font-size:1.8rem; font-weight:800;">84</div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">Active Teachers</div>
        </div>
        <div class="card stat-card" style="border-top: 4px solid var(--accent);">
          <div style="font-size:1.8rem; font-weight:800;">94.8%</div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">Overall Daily Attendance</div>
        </div>
        <div class="card stat-card" style="border-top: 4px solid var(--warning);">
          <div style="font-size:1.8rem; font-weight:800;">$148,000</div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">Tuition Dues Collection</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1.2fr; gap:24px;">
        <!-- Left: Quick FRS Audits -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="margin-top:0;">📸 Facial Recognition System (FRS) Audit</h3>
          <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:16px;">System verification log of biometric attendance check-ins.</p>
          
          <div style="display:flex; flex-direction:column; gap:10px; font-size:0.8rem;">
            <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border-light);">
              <span>👩‍🏫 Teacher FRS Check-ins:</span><strong>82 / 84 Verified</strong>
            </div>
            <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border-light);">
              <span>👦 Student FRS Check-ins:</span><strong>1,175 / 1,240 Verified</strong>
            </div>
            <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border-light);">
              <span>⚠️ Scanner Warning Errors:</span><strong style="color:var(--danger);">2 camera misalignments</strong>
            </div>
          </div>
          <button class="btn btn-secondary" style="margin-top:16px;" onclick="showToast('success','FRS Camera recalibrating...')">Recalibrate FRS Cameras</button>
        </div>

        <!-- Right: Daily Attendance SVG Chart -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="margin-top:0;">📊 School-wide Daily Attendance Trends</h3>
          <div style="overflow-x:auto; margin-top:10px;">
            <svg viewBox="0 0 500 160" style="width:100%;">
              <polyline fill="none" stroke="#2563eb" stroke-width="3" points="40,120 120,105 200,90 280,100 360,70 440,65" />
              ${[
                {x:40, y:120, label:'Mon', val:'92%'},
                {x:120, y:105, label:'Tue', val:'93%'},
                {x:200, y:90, label:'Wed', val:'94%'},
                {x:280, y:100, label:'Thu', val:'93.5%'},
                {x:360, y:70, label:'Fri', val:'95%'},
                {x:440, y:65, label:'Sat', val:'95.2%'}
              ].map(p => `
                <circle cx="${p.x}" cy="${p.y}" r="4" fill="#1e40af" />
                <text x="${p.x}" y="${p.y - 8}" text-anchor="middle" font-size="9" fill="#1e40af" font-weight="700">${p.val}</text>
                <text x="${p.x}" y="145" text-anchor="middle" font-size="10" fill="#64748b">${p.label}</text>
              `).join('')}
              <line x1="30" y1="130" x2="470" y2="130" stroke="#e2e8f0" stroke-width="1" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- D. MANAGEMENT PORTAL HOME ---
function getManagementHomeHTML() {
  return `
    <div class="management-home-view animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <div class="page-header">
        <div class="page-title-group">
          <h1>💼 Management Audit Dashboard</h1>
          <p>Welcome, Director Tony Stark. Audits, balance sheets, and strategic metrics.</p>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:16px;">
        <div class="card stat-card" style="border-top: 4px solid var(--primary);">
          <div style="font-size:1.8rem; font-weight:800;">$485,000</div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">Gross Tuition Revenues</div>
        </div>
        <div class="card stat-card" style="border-top: 4px solid var(--success);">
          <div style="font-size:1.8rem; font-weight:800;">$120,000</div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">Teacher Salary Payouts</div>
        </div>
        <div class="card stat-card" style="border-top: 4px solid var(--warning);">
          <div style="font-size:1.8rem; font-weight:800;">$45,000</div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">School Operations Costs</div>
        </div>
        <div class="card stat-card" style="border-top: 4px solid var(--accent);">
          <div style="font-size:1.8rem; font-weight:800;">$320,000</div>
          <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">Net Reserves Balance</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:24px;">
        <!-- Left: School Financial Ledger -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="margin-top:0;">📊 Financial Audits & Salary Ledger</h3>
          
          <table class="grades-table" style="width:100%; text-align:left; font-size:0.8rem; margin-top:10px;">
            <thead>
              <tr>
                <th>Category</th>
                <th>Allocated Budget</th>
                <th>Paid out</th>
                <th>Dues Remaining</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Teacher Salary</strong></td>
                <td>$150,000</td>
                <td>$120,000</td>
                <td>$30,000</td>
                <td><span class="grade-badge b" style="background:rgba(245,158,11,0.1); color:#f59e0b;">Ongoing</span></td>
              </tr>
              <tr>
                <td><strong>Lab Infrastructure</strong></td>
                <td>$40,000</td>
                <td>$40,000</td>
                <td>$0</td>
                <td><span class="grade-badge a" style="background:rgba(34,197,94,0.1); color:#22c55e;">Completed</span></td>
              </tr>
              <tr>
                <td><strong>Virtual Terminals</strong></td>
                <td>$25,000</td>
                <td>$20,000</td>
                <td>$5,000</td>
                <td><span class="grade-badge b" style="background:rgba(245,158,11,0.1); color:#f59e0b;">Partially Paid</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Right: Parent Feedback Logs -->
        <div class="card" style="padding:24px;">
          <h3 class="section-title" style="margin-top:0;">📝 School Feedback Audits</h3>
          
          <div style="display:flex; flex-direction:column; gap:10px; font-size:0.78rem;">
            <div style="background:var(--bg-main); padding:10px; border-radius:8px; border:1px solid var(--border-light);">
              <span style="font-weight:700;">Parent David Vance:</span>
              <p style="margin:2px 0 0 0; color:var(--text-secondary);">"The direct chat link with Rose Vance is excellent. Instant updates on child notes."</p>
            </div>
            <div style="background:var(--bg-main); padding:10px; border-radius:8px; border:1px solid var(--border-light);">
              <span style="font-weight:700;">Parent Sarah Jenkins:</span>
              <p style="margin:2px 0 0 0; color:var(--text-secondary);">"Tuition fees payments gateway is very smooth, thank you for providing installments."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- E. TEACHER FRS ATTENDANCE VIEW ---
function getTeacherAttendanceHTML() {
  const teacherStatus = AppState.teacherCheckIn ? "Verified checked-in (08:15 AM)" : "Pending check-in";
  const teacherColor = AppState.teacherCheckIn ? "#22c55e" : "#f59e0b";

  // Render class list
  const students = [
    { name: "Alexander Vance", roll: "INX-2026-89", checked: true, manual: "Present" },
    { name: "Siddharth Roy", roll: "INX-2026-12", checked: true, manual: "Present" },
    { name: "Pooja Hegde", roll: "INX-2026-25", checked: false, manual: "Present" },
    { name: "Anjali Mehta", roll: "INX-2026-05", checked: true, manual: "Present" },
    { name: "Rahul Verma", roll: "INX-2026-44", checked: false, manual: "Absent" }
  ];

  let studentRowsHTML = "";
  students.forEach((s, idx) => {
    // Dynamic FRS Scan status
    const scanStatus = s.checked ? "<span style='color:#22c55e;font-weight:700;'>✓ Scan Verified</span>" : "<span style='color:#64748b;'>○ Pending Scan</span>";
    
    // Manual state
    const currentManualState = AppState.manualAttendance && AppState.manualAttendance[s.roll] ? AppState.manualAttendance[s.roll] : s.manual;
    
    studentRowsHTML += `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td>${s.roll}</td>
        <td>${scanStatus}</td>
        <td>
          <button class="btn" style="width:auto; padding:4px 8px; font-size:0.75rem; background:${currentManualState === 'Present' ? '#22c55e' : '#f1f5f9'}; border-color:${currentManualState === 'Present' ? '#22c55e' : '#cbd5e1'}; color:${currentManualState === 'Present' ? 'white' : 'var(--text-primary)'}; font-weight:700; margin-right:5px;" onclick="window.toggleManualAttendance('${s.roll}', 'Present')">Present</button>
          <button class="btn" style="width:auto; padding:4px 8px; font-size:0.75rem; background:${currentManualState === 'Absent' ? '#ef4444' : '#f1f5f9'}; border-color:${currentManualState === 'Absent' ? '#ef4444' : '#cbd5e1'}; color:${currentManualState === 'Absent' ? 'white' : 'var(--text-primary)'}; font-weight:700;" onclick="window.toggleManualAttendance('${s.roll}', 'Absent')">Absent</button>
        </td>
        <td>
          <button class="btn btn-secondary" style="width:auto; padding:4px 8px; font-size:0.75rem;" onclick="window.triggerStudentFRSScan('${s.name}')">📸 Scan</button>
        </td>
      </tr>
    `;
  });

  return `
    <div class="teacher-attendance-view animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <div class="page-header">
        <div class="page-title-group">
          <h1>📸 FRS Attendance Panel (Class 12-A)</h1>
          <p>Simulate Biometric Face Recognition System (FRS) scans for teacher and students.</p>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 2fr; gap:24px;">
        <!-- Teacher FRS Scanner -->
        <div class="card" style="padding:24px; text-align:center; height:fit-content;">
          <h3 style="margin-top:0; font-size:1.05rem;">👩‍🏫 Teacher Check-in Scan</h3>
          <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:20px;">Scan your face to verify your attendance registry credentials.</p>
          
          <div style="background:var(--bg-main); border:2px dashed var(--border-light); border-radius:12px; height:180px; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:12px; margin-bottom:20px; position:relative;">
            <span style="font-size:3rem;">👩‍🏫</span>
            <span style="font-size:0.85rem; font-weight:700; color:${teacherColor};" id="teacher-frs-status-lbl">${teacherStatus}</span>
          </div>

          <button class="btn btn-login" onclick="window.triggerTeacherFRSScan()">Scan Teacher Face</button>
        </div>

        <!-- Students Classwise FRS Spreadsheet -->
        <div class="card" style="padding:24px;">
          <h3 style="margin-top:0; font-size:1.05rem; margin-bottom:16px;">👦 Classwise FRS Attendance Register</h3>
          <div style="overflow-x:auto;">
            <table class="grades-table" style="width:100%; text-align:left; font-size:0.8rem;">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>FRS Status</th>
                  <th>Manual Verification</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${studentRowsHTML}
              </tbody>
            </table>
          </div>
          <button class="btn btn-login" style="margin-top:20px; width:auto; padding:10px 20px;" onclick="window.saveAttendanceTeacher()">Submit Attendance Registry</button>
        </div>
      </div>
    </div>
  `;
}

// --- F. GRADE-SPECIFIC EDUCATIONAL GAMES (APP-E) ---
function getGradeBasedGamesHTML() {
  const gs = AppState.gamingState;
  const activeTab = gs.selectedGradeTab;

  // Level selector buttons
  const selectBtn = (tabVal, label, emoji) => `
    <button class="btn ${activeTab === tabVal ? 'btn-login' : 'btn-secondary'}" style="width:auto; padding:10px 18px; font-size:0.82rem; font-weight:700; display:flex; align-items:center; gap:8px;" onclick="window.selectGradeGameTab('${tabVal}')">
      <span>${emoji}</span> ${label}
    </button>
  `;

  let gameContentHTML = "";

  if (activeTab === "1-5") {
    // APP-E Fruit Game
    gameContentHTML = `
      <div style="text-align:center; padding:20px 0;">
        <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); margin-bottom:6px;">🍎 APP-E Visual Object Matcher</h2>
        <p style="color:var(--text-secondary); font-size:0.88rem; max-width:500px; margin:0 auto 24px auto;">Fun visual identifying drills for early age students. Simple tap to score.</p>
        
        <div class="card" style="padding:24px; max-width:600px; margin: 0 auto; text-align:center;">
          <h3 style="font-size:1.8rem; font-weight:800; color:var(--primary); margin:0 0 20px 0;" id="fruit-target-prompt">Find the ${gs.currentFruitTarget}!</h3>
          
          <!-- BIG FRUIT BOXES (Page 1 Requirement: "ikkada ee images chala pedha undali") -->
          <div style="display:flex; justify-content:center; gap:20px; margin-bottom:24px;">
            <div class="fruit-btn-large" onclick="window.playFruitGameClick('Apple')" style="font-size: 6rem; padding: 20px; background: var(--bg-main); border-radius: var(--radius-lg); border: 2px solid var(--border-light); cursor: pointer; transition: all 0.2s; display:flex; justify-content:center; align-items:center; width:130px; height:130px;">🍎</div>
            <div class="fruit-btn-large" onclick="window.playFruitGameClick('Orange')" style="font-size: 6rem; padding: 20px; background: var(--bg-main); border-radius: var(--radius-lg); border: 2px solid var(--border-light); cursor: pointer; transition: all 0.2s; display:flex; justify-content:center; align-items:center; width:130px; height:130px;">🍊</div>
            <div class="fruit-btn-large" onclick="window.playFruitGameClick('Pineapple')" style="font-size: 6rem; padding: 20px; background: var(--bg-main); border-radius: var(--radius-lg); border: 2px solid var(--border-light); cursor: pointer; transition: all 0.2s; display:flex; justify-content:center; align-items:center; width:130px; height:130px;">🍍</div>
          </div>

          <div style="font-size:1rem; font-weight:700; color:var(--text-primary);">
            Matched Count Score: <strong style="color:var(--success); font-size:1.4rem;">${gs.score}</strong>
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "6-8") {
    // Subject Match Card Game
    const cards = [
      { id: "c1", val: "Gravity 🌌", matched: gs.cardMatches.includes("c1") },
      { id: "c2", val: "Photosynthesis 🌿", matched: gs.cardMatches.includes("c2") },
      { id: "c3", val: "Equation 📐", matched: gs.cardMatches.includes("c3") },
      { id: "c4", val: "Democracy 🗳️", matched: gs.cardMatches.includes("c4") },
      { id: "s1", val: "Physics", matched: gs.cardMatches.includes("c1") },
      { id: "s2", val: "Biology", matched: gs.cardMatches.includes("c2") },
      { id: "s3", val: "Mathematics", matched: gs.cardMatches.includes("c3") },
      { id: "s4", val: "Social Studies", matched: gs.cardMatches.includes("c4") }
    ];

    let gridHTML = "";
    cards.forEach(c => {
      let isSelected = gs.selectedCardId === c.id;
      let cardColor = c.matched ? "rgba(34,197,94,0.15)" : (isSelected ? "rgba(37,99,235,0.15)" : "var(--bg-card)");
      let cardBorder = c.matched ? "2px solid #22c55e" : (isSelected ? "2px solid var(--primary)" : "1px solid var(--border-light)");
      let cardCursor = c.matched ? "default" : "pointer";

      gridHTML += `
        <div style="background:${cardColor}; border:${cardBorder}; cursor:${cardCursor}; padding:18px; border-radius:10px; display:flex; justify-content:center; align-items:center; font-weight:700; font-size:0.92rem; text-align:center; min-height:80px; transition: all 0.2s;" onclick="window.selectSubjectCard68('${c.id}')">
          ${c.val}
        </div>
      `;
    });

    gameContentHTML = `
      <div style="text-align:center; padding:20px 0;">
        <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); margin-bottom:6px;">🎮 Subject &amp; Logic Matcher (6 - 8th)</h2>
        <p style="color:var(--text-secondary); font-size:0.88rem; max-width:500px; margin:0 auto 24px auto;">Match definition/terms to their respective subject columns. Double click to select.</p>
        
        <div class="card" style="padding:24px; max-width:650px; margin:0 auto;">
          <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:12px; margin-bottom:20px;">
            ${gridHTML}
          </div>
          <div style="font-size:1rem; font-weight:700; color:var(--text-primary);">
            Total Matches: <strong style="color:var(--success); font-size:1.3rem;">${gs.cardMatches.length} / 4</strong>
          </div>
        </div>
      </div>
    `;
  } else if (activeTab === "9-10") {
    // Formula Matching & MCQ Test
    const formulas = [
      { id: "f1", f: "E = mc² ⚛️", t: "Theory of Relativity", matched: gs.formulaMatches.includes("f1") },
      { id: "f2", f: "a² + b² = c² 📐", t: "Pythagoras Theorem", matched: gs.formulaMatches.includes("f2") },
      { id: "f3", f: "F = ma ⚙️", t: "Newton's 2nd Law", matched: gs.formulaMatches.includes("f3") }
    ];

    let formulasHTML = "";
    formulas.forEach(f => {
      let matchedClass = f.matched ? "style='color:#22c55e;font-weight:800;'" : "";
      formulasHTML += `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; border-bottom:1px solid var(--border-light); font-size:0.85rem;">
          <span style="font-family:'Outfit',sans-serif;font-weight:700;">${f.f}</span>
          <span>➜</span>
          <span>${f.t}</span>
          <button class="btn" style="width:auto; padding:4px 8px; font-size:0.75rem; background:${f.matched ? '#e6fdf5' : '#7c3aed'}; border-color:${f.matched ? '#22c55e' : '#7c3aed'}; color:${f.matched ? '#22c55e' : 'white'};" onclick="window.connectFormula910('${f.id}')" ${f.matched ? 'disabled' : ''}>
            ${f.matched ? 'Connected ✓' : 'Connect'}
          </button>
        </div>
      `;
    });

    gameContentHTML = `
      <div style="text-align:center; padding:20px 0;">
        <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); margin-bottom:6px;">⚛️ Formula Arena &amp; MCQs (9 - 10th)</h2>
        <p style="color:var(--text-secondary); font-size:0.88rem; max-width:500px; margin:0 auto 24px auto;">Complete equation connections and claim testing scores.</p>
        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; max-width:850px; margin: 0 auto; text-align:left;">
          <!-- Left: Formula Matcher -->
          <div class="card" style="padding:24px;">
            <h3 style="margin-top:0; font-size:1.02rem; margin-bottom:14px;">📐 Match Formula Relations</h3>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${formulasHTML}
            </div>
          </div>

          <!-- Right: MCQ Challenge -->
          <div class="card" style="padding:24px;">
            <h3 style="margin-top:0; font-size:1.02rem; margin-bottom:12px;">📝 Formula Test Challenge</h3>
            <div style="font-size:0.85rem; line-height:1.5;">
              <p><strong>Q:</strong> Which law states that current is directly proportional to voltage at constant temperature?</p>
              <div style="display:flex; flex-direction:column; gap:8px; margin-top:12px;">
                <label style="display:flex; align-items:center; gap:8px; background:var(--bg-main); padding:10px; border-radius:6px; cursor:pointer;"><input type="radio" name="omq" value="0"> Joule's Law</label>
                <label style="display:flex; align-items:center; gap:8px; background:var(--bg-main); padding:10px; border-radius:6px; cursor:pointer;"><input type="radio" name="omq" value="1"> Newton's Law</label>
                <label style="display:flex; align-items:center; gap:8px; background:var(--bg-main); padding:10px; border-radius:6px; cursor:pointer;"><input type="radio" name="omq" value="2" id="correct-ohm"> Ohm's Law</label>
              </div>
              <button class="btn btn-login" style="margin-top:16px;" onclick="window.submitFormulaTest910()">Submit Formula MCQ</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="grade-games-hub animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <div class="page-header">
        <div class="page-title-group">
          <h1>🎮 Learn With Games</h1>
          <p>Educational interactive training modules organized by grade levels.</p>
        </div>
        
        <!-- Tab Selectors -->
        <div style="display:flex; gap:10px; background:rgba(37,99,235,0.04); padding:4px; border-radius:var(--radius-md); border:1px solid var(--border-light);">
          ${selectBtn("1-5", "Class 1 - 5 (APP-E)", "🍎")}
          ${selectBtn("6-8", "Class 6 - 8", "🎮")}
          ${selectBtn("9-10", "Class 9 - 10", "⚛️")}
        </div>
      </div>

      ${gameContentHTML}
    </div>
  `;
}

// --- G. ONLINE CLASSROOM VIEW (Page 2 Requirement) ---
function getOnlineLearningHTML() {
  if (!AppState.onlineState) {
    AppState.onlineState = {
      activeTab: "class", // class, tests
      handRaised: false,
      chatMessages: [
        { sender: "Teacher (Mrs. Rose Vance)", text: "Good morning class! Open your trigonometry notebooks." },
        { sender: "Siddharth Roy", text: "Good morning Ma'am! I completed yesterday's assignments." }
      ],
      testActive: false,
      currentQuizSubj: "maths",
      currentQuizIdx: 0,
      quizAnswers: {}
    };
  }

  const os = AppState.onlineState;

  let panelContent = "";

  if (os.activeTab === "class") {
    // Render Classroom Stream
    let chatHTML = "";
    os.chatMessages.forEach(m => {
      const isTeacher = m.sender.includes("Teacher");
      chatHTML += `
        <div style="margin-bottom:10px; font-size:0.78rem;">
          <strong style="color:${isTeacher ? '#7c3aed' : 'var(--text-primary)'};">${m.sender}:</strong>
          <span style="color:var(--text-secondary); margin-left:4px;">${m.text}</span>
        </div>
      `;
    });

    panelContent = `
      <div style="display:grid; grid-template-columns: 1.8fr 1fr; gap:24px; width:100%;">
        <!-- Video Stream Player -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          <div style="background:linear-gradient(135deg, #1e1b4b, #312e81); border-radius:12px; height:340px; position:relative; display:flex; justify-content:center; align-items:center; overflow:hidden; border: 2px solid var(--border-light);">
            <!-- Live Badge -->
            <span style="position:absolute; top:16px; left:16px; background:#ef4444; color:white; font-size:0.65rem; font-weight:800; padding:3px 8px; border-radius:4px; letter-spacing:0.5px; animation: pulse 1.5s infinite;">● LIVE STREAM</span>
            
            <div style="text-align:center; color:white;">
              <span style="font-size:3rem; display:block; margin-bottom:8px; animation: bounce 3s infinite;">👩‍🏫</span>
              <h3 style="margin:0; font-size:1.2rem;">Trigonometric Limits & Calculus Integration</h3>
              <p style="margin:4px 0 0 0; font-size:0.8rem; color:#cbd5e1;">Live Lecture streaming from Class 12-A Block</p>
            </div>
            
            <!-- white board overlay -->
            <div style="position:absolute; bottom:16px; right:16px; background:rgba(255,255,255,0.9); padding:10px; border-radius:8px; border:1px solid #7c3aed; font-size:0.7rem; color:black; font-family:monospace; max-width:200px;">
              <strong>Whiteboard notes:</strong><br>
              f(x) = sin(x) / x<br>
              lim (x->0) f(x) = 1
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <button class="btn btn-login" style="width:auto; padding:10px 18px; background:${os.handRaised ? '#e2e8f0' : 'var(--primary)'}; border-color:${os.handRaised ? '#e2e8f0' : 'var(--primary)'}; color:${os.handRaised ? 'var(--text-secondary)' : 'white'};" onclick="window.raiseOnlineClassHand()" ${os.handRaised ? 'disabled' : ''}>
              ${os.handRaised ? '✋ Hand Raised' : '✋ Raise Hand to Question'}
            </button>
            <span style="font-size:0.8rem; color:var(--text-secondary);">42 students online in class</span>
          </div>
        </div>

        <!-- Class Live Chat Console -->
        <div class="card" style="padding:20px; display:flex; flex-direction:column; justify-content:space-between; height:400px;">
          <div>
            <h3 style="margin-top:0; font-size:0.95rem; border-bottom:1px solid var(--border-light); padding-bottom:8px;">💬 Live Classroom Chat</h3>
            <div id="online-chat-box" style="height:280px; overflow-y:auto; padding-top:10px; display:flex; flex-direction:column;">
              ${chatHTML}
            </div>
          </div>
          <div style="display:flex; gap:8px;">
            <input type="text" id="online-chat-input" class="form-input" placeholder="Ask a question..." style="padding:8px 12px; font-size:0.8rem;">
            <button class="btn btn-login" style="width:auto; padding:8px 14px;" onclick="window.sendOnlineClassMessage()">Send</button>
          </div>
        </div>
      </div>
    `;
  } else {
    // Render Online Test Center
    if (os.testActive) {
      return getOnlineActiveTestHTML();
    }

    panelContent = `
      <div style="text-align:center; padding:30px 0;">
        <span style="font-size:3rem; display:block; margin-bottom:12px;">📝</span>
        <h2 style="font-size:1.4rem; font-weight:800; color:var(--text-primary); margin-bottom:6px;">Virtual Testing Terminal</h2>
        <p style="color:var(--text-secondary); font-size:0.88rem; max-width:500px; margin:0 auto 24px auto;">Take online tests, get evaluated automatically by the platform, and sync results.</p>
        
        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:20px; max-width:800px; margin: 0 auto; text-align:left;">
          <div class="card" style="padding:20px;">
            <span style="background:rgba(37,99,235,0.08); padding:6px 12px; border-radius:6px; font-size:0.75rem; color:var(--primary); font-weight:700;">MATHEMATICS</span>
            <h4 style="margin:12px 0 6px 0; font-size:1rem;">Calculus Integration Quiz</h4>
            <p style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:16px; line-height:1.4;">5 Questions • Time limit: 5 Mins • Topics: substitution and trigonometric integrals.</p>
            <button class="btn btn-login" onclick="window.startOnlineQuiz('maths')">Start Online Test</button>
          </div>

          <div class="card" style="padding:20px;">
            <span style="background:rgba(79,70,229,0.08); padding:6px 12px; border-radius:6px; font-size:0.75rem; color:var(--secondary); font-weight:700;">PHYSICS</span>
            <h4 style="margin:12px 0 6px 0; font-size:1rem;">Electromagnetic Flux Test</h4>
            <p style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:16px; line-height:1.4;">5 Questions • Time limit: 5 Mins • Topics: Faraday's and Lenz's equations.</p>
            <button class="btn btn-login" onclick="window.startOnlineQuiz('physics')">Start Online Test</button>
          </div>

          <div class="card" style="padding:20px;">
            <span style="background:rgba(6,182,212,0.08); padding:6px 12px; border-radius:6px; font-size:0.75rem; color:var(--accent); font-weight:700;">CHEMISTRY</span>
            <h4 style="margin:12px 0 6px 0; font-size:1rem;">Polymers & Organic Test</h4>
            <p style="font-size:0.78rem; color:var(--text-secondary); margin-bottom:16px; line-height:1.4;">5 Questions • Time limit: 5 Mins • Topics: vulcanization and additions chains.</p>
            <button class="btn btn-login" onclick="window.startOnlineQuiz('chemistry')">Start Online Test</button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="online-classroom-view animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <div class="page-header">
        <div class="page-title-group">
          <h1>🖥️ Online Class &amp; Testing Center</h1>
          <p>Attend live classes, participate in virtual boards, and take online examinations.</p>
        </div>
        
        <div style="display:flex; gap:10px; background:rgba(37,99,235,0.04); padding:4px; border-radius:var(--radius-md); border:1px solid var(--border-light);">
          <button class="btn ${os.activeTab === 'class' ? 'btn-login' : 'btn-secondary'}" style="width:auto; padding:10px 18px; font-size:0.82rem; font-weight:700;" onclick="window.switchOnlineClassTab('class')">Live Classroom</button>
          <button class="btn ${os.activeTab === 'tests' ? 'btn-login' : 'btn-secondary'}" style="width:auto; padding:10px 18px; font-size:0.82rem; font-weight:700;" onclick="window.switchOnlineClassTab('tests')">Online Test Center</button>
        </div>
      </div>

      ${panelContent}
    </div>
  `;
}

// Active Test Quiz Screen
function getOnlineActiveTestHTML() {
  const os = AppState.onlineState;
  const questions = {
    maths: [
      { q: "Evaluate: ∫ e^x (x-1) / x^2 dx ?", options: ["e^x / x", "e^x * x", "e^x / x^2", "e^x * (x-2)"], ans: 0 },
      { q: "Evaluate limit: lim (x->0) sin(5x)/x ?", options: ["1", "5", "0", "1/5"], ans: 1 }
    ],
    physics: [
      { q: "Which law states that induced current opposes the change in magnetic flux?", options: ["Lenz's Law", "Faraday's Law", "Ampere's Law", "Ohm's Law"], ans: 0 },
      { q: "Unit of magnetic flux coefficient is?", options: ["Tesla", "Weber", "Henry", "Farad"], ans: 1 }
    ],
    chemistry: [
      { q: "Rubber vulcanization is achieved by heating raw rubber with?", options: ["Carbon", "Sulfur", "Phosphorus", "Silicon"], ans: 1 },
      { q: "Teflon is a polymer of?", options: ["Tetrafluoroethylene", "Vinyl Chloride", "Styrene", "Isoprene"], ans: 0 }
    ]
  };

  const activeQs = questions[os.currentQuizSubj];
  const q = activeQs[os.currentQuizIdx];

  let optionsHTML = "";
  q.options.forEach((opt, idx) => {
    const isChecked = os.quizAnswers[os.currentQuizIdx] === idx;
    optionsHTML += `
      <label style="display:flex; align-items:center; gap:8px; background:var(--bg-main); padding:12px; border-radius:8px; border:1px solid var(--border-light); cursor:pointer; margin-bottom:10px;">
        <input type="radio" name="oq" value="${idx}" ${isChecked ? 'checked' : ''} onclick="window.selectOnlineQuizOption(${idx})">
        ${opt}
      </label>
    `;
  });

  return `
    <div style="max-width:650px; margin: 0 auto; padding: 20px 0;">
      <div class="card" style="padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-light); padding-bottom:12px;">
          <div>
            <span style="font-size:0.75rem; text-transform:uppercase; color:var(--text-secondary);">Online Testing Session</span>
            <h3 style="margin:2px 0 0 0; font-size:1.1rem; text-transform:capitalize;">${os.currentQuizSubj} Assessment Quiz</h3>
          </div>
          <span style="background:rgba(239,68,68,0.08); color:#ef4444; font-size:0.8rem; font-weight:800; padding:6px 12px; border-radius:6px;" id="online-quiz-timer">Timer: 04:59</span>
        </div>

        <div style="font-size:0.95rem; line-height:1.5; margin-bottom:20px;">
          <p><strong>Question ${os.currentQuizIdx + 1} of ${activeQs.length}:</strong></p>
          <p style="margin-top:8px; font-weight:700; color:var(--text-primary);">${q.q}</p>
        </div>

        <div style="margin-bottom:20px;">
          ${optionsHTML}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-light); padding-top:16px;">
          <button class="btn btn-secondary" style="width:auto; padding:8px 16px;" onclick="window.closeOnlineQuiz()">Exit Quiz</button>
          
          <div style="display:flex; gap:10px;">
            ${os.currentQuizIdx > 0 ? `<button class="btn btn-secondary" style="width:auto; padding:8px 16px;" onclick="window.navigateOnlineQuiz(-1)">Previous</button>` : ''}
            
            ${os.currentQuizIdx < activeQs.length - 1 ? 
              `<button class="btn btn-login" style="width:auto; padding:8px 16px;" onclick="window.navigateOnlineQuiz(1)">Next</button>` : 
              `<button class="btn btn-login" style="width:auto; padding:8px 16px; background:#22c55e; border-color:#22c55e;" onclick="window.submitOnlineQuiz()">Finish Test</button>`
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- H. POLYTECHNIC ACADEMY ---
function getPolytechnicAcademyHTML() {
  if (!AppState.polyAcademy) {
    AppState.polyAcademy = { activeSubTab: "dashboard", streak: 5, xp: 1500 };
  }
  
  const activeTab = AppState.polyAcademy.activeSubTab;

  let tabHTML = "";
  switch (activeTab) {
    case "dashboard":
      tabHTML = `
        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:16px; margin-bottom:20px;">
          <div class="card stat-card" style="border-top:4px solid #06b6d4;"><div style="font-size:1.8rem; font-weight:800;">5 Days</div><div style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">Streak Count</div></div>
          <div class="card stat-card" style="border-top:4px solid #06b6d4;"><div style="font-size:1.8rem; font-weight:800;">110</div><div style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">Solved MCQ Bits</div></div>
          <div class="card stat-card" style="border-top:4px solid #06b6d4;"><div style="font-size:1.8rem; font-weight:800;">1,500</div><div style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">Polytechnic XP</div></div>
        </div>
        <div class="card" style="padding:24px; text-align:center;">
          <span style="font-size:2.5rem; display:block; margin-bottom:8px;">💡</span>
          <h4 style="margin:0; font-size:1.1rem; color:var(--text-primary);">Polytechnic Engineering Syllabus</h4>
          <p style="margin:4px 0 16px 0; font-size:0.82rem; color:var(--text-secondary); max-width:400px; margin:4px auto 16px auto;">Strengthen technical engineering concepts with multiple choice question registers.</p>
          <button class="btn btn-login" style="width:auto; padding:8px 16px; background:#06b6d4; border-color:#06b6d4;" onclick="window.selectPolytechnicSubTab('syllabus')">Go to Syllabus Path</button>
        </div>
      `;
      break;
    case "syllabus":
      tabHTML = getPolytechnicSyllabusHTML();
      break;
    case "practice":
      tabHTML = `
        <div style="text-align:center; padding:30px 0;">
          <span style="font-size:2.5rem; display:block; margin-bottom:8px;">⚙️</span>
          <h4>Technical Engineering Practice</h4>
          <p style="font-size:0.82rem; color:var(--text-secondary); max-width:400px; margin: 4px auto 16px auto;">Select a technical engineering chapter from the syllabus roadmap to start timed question practices.</p>
          <button class="btn btn-secondary" onclick="window.selectPolytechnicSubTab('syllabus')">Explore Syllabus Roadmap</button>
        </div>
      `;
      break;
  }

  return `
    <div class="poly-container animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <!-- Hero Header -->
      <div style="background: linear-gradient(135deg, #06b6d4, #0891b2); color:white; padding:24px 30px; border-radius:12px; display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h1 style="margin:0; font-size:1.6rem; font-weight:800; font-family:'Outfit',sans-serif; color:white;">Polytechnic Foundation Academy</h1>
          <p style="margin:6px 0 0 0; font-size:0.85rem; color:rgba(255,255,255,0.85);">Prepare for diploma entrance and technical engineering foundations. Timed MCQs and formulas.</p>
        </div>
        <span style="font-size:2.5rem; opacity:0.85;">⚙️</span>
      </div>

      <!-- Navigation Tabs -->
      <div style="display:flex; gap:12px; border-bottom:1.5px solid var(--border-light); padding-bottom:10px;">
        <button class="btn ${activeTab === 'dashboard' ? 'btn-login' : 'btn-secondary'}" style="width:auto; padding:8px 16px; font-size:0.8rem; background:${activeTab === 'dashboard' ? '#06b6d4' : 'transparent'}; border-color:${activeTab === 'dashboard' ? '#06b6d4' : 'var(--border-light)'}; color:${activeTab === 'dashboard' ? 'white' : 'var(--text-secondary)'};" onclick="window.selectPolytechnicSubTab('dashboard')">Dashboard</button>
        <button class="btn ${activeTab === 'syllabus' ? 'btn-login' : 'btn-secondary'}" style="width:auto; padding:8px 16px; font-size:0.8rem; background:${activeTab === 'syllabus' ? '#06b6d4' : 'transparent'}; border-color:${activeTab === 'syllabus' ? '#06b6d4' : 'var(--border-light)'}; color:${activeTab === 'syllabus' ? 'white' : 'var(--text-secondary)'};" onclick="window.selectPolytechnicSubTab('syllabus')">Syllabus Path</button>
        <button class="btn ${activeTab === 'practice' ? 'btn-login' : 'btn-secondary'}" style="width:auto; padding:8px 16px; font-size:0.8rem; background:${activeTab === 'practice' ? '#06b6d4' : 'transparent'}; border-color:${activeTab === 'practice' ? '#06b6d4' : 'var(--border-light)'}; color:${activeTab === 'practice' ? 'white' : 'var(--text-secondary)'};" onclick="window.selectPolytechnicSubTab('practice')">Practice</button>
      </div>

      <div id="poly-tab-content-panel">
        ${tabHTML}
      </div>
    </div>
  `;
}

// Polytechnic Syllabus view
function getPolytechnicSyllabusHTML() {
  if (window.selectedPolySubject) {
    return getPolySubjectTopicsHTML(window.selectedPolySubject);
  }

  const subjects = [
    { id: "circuits", name: "Electrical Circuits", comp: 50, teacher: "Mr. Alan Turing" },
    { id: "mechanics", name: "Applied Mechanics", comp: 45, teacher: "Dr. Catherine Halsey" }
  ];

  let subjectsHTML = "";
  subjects.forEach(s => {
    subjectsHTML += `
      <div class="card card-hover-lift" style="padding:20px; border:1px solid var(--border-light); cursor:pointer;" onclick="window.selectPolySubject('${s.id}')">
        <h4 style="margin:0 0 8px 0; font-size:1.02rem; color:var(--text-primary);">${s.name}</h4>
        <div style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:10px;">Teacher: ${s.teacher}</div>
        
        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-secondary); margin-bottom:2px;">
            <span>Syllabus Completion</span>
            <strong>${s.comp}%</strong>
          </div>
          <div class="progress-bar-bg" style="height:6px;">
            <div class="progress-bar-fill" style="width:${s.comp}%; background:#06b6d4;"></div>
          </div>
        </div>
      </div>
    `;
  });

  return `
    <div class="animate-fade">
      <h3 style="font-size:1.05rem; margin-top:0; margin-bottom:14px;">Technical Chapters Roadmap</h3>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
        ${subjectsHTML}
      </div>
    </div>
  `;
}

// Polytechnic Topics view (implements 4-step path)
function getPolySubjectTopicsHTML(subjectId) {
  const topics = {
    circuits: ["Kirchhoff's Laws", "DC Networks", "AC Fundamentals"],
    mechanics: ["Friction Coeffs", "Center of Gravity", "Simple Machines"]
  };

  const activeTopics = topics[subjectId] || [];

  let topicsHTML = "";
  activeTopics.forEach(t => {
    topicsHTML += `
      <div class="card" style="padding:16px; border:1px solid var(--border-light); margin-bottom:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h4 style="margin:0; font-size:0.95rem;">${t}</h4>
          <span style="font-size:0.72rem; color:var(--text-secondary);">4-Step Technical Path</span>
        </div>
        
        <!-- The 4 steps required by Page 1 layout -->
        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:10px; margin-top:14px;">
          <button class="btn btn-secondary" style="font-size:0.72rem; padding:6px; border-color:#06b6d4; color:#06b6d4;" onclick="window.openPolyTopicLearningCenter('${t}', 'notes')">1. Class Notes</button>
          <button class="btn btn-secondary" style="font-size:0.72rem; padding:6px; border-color:#06b6d4; color:#06b6d4;" onclick="window.openPolyTopicLearningCenter('${t}', 'q')">2. Important Qs</button>
          <button class="btn btn-secondary" style="font-size:0.72rem; padding:6px; border-color:#06b6d4; color:#06b6d4;" onclick="window.openPolyTopicLearningCenter('${t}', 'practice')">3. Practice (Bits)</button>
          <button class="btn btn-secondary" style="font-size:0.72rem; padding:6px; border-color:#06b6d4; color:#06b6d4;" onclick="window.openPolyTopicLearningCenter('${t}', 'tests')">4. Tests</button>
        </div>
      </div>
    `;
  });

  return `
    <div class="animate-fade">
      <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.8rem; margin-bottom:14px;" onclick="window.backToPolySubjectsGrid()">◀ Back to Subjects</button>
      <h3 style="font-size:1.1rem; margin-top:0; margin-bottom:16px;">Syllabus Chapters for ${subjectId === 'circuits' ? 'Electrical Circuits' : 'Applied Mechanics'}</h3>
      <div>
        ${topicsHTML}
      </div>
    </div>
  `;
}

// Polytechnic Topic Learning details
window.openPolyTopicLearningCenter = function(topicName, step) {
  const modalBody = document.getElementById("iit-modal-body");
  
  let stepTitle = "";
  let contentHTML = "";

  if (step === "notes") {
    stepTitle = "Step 1: Class Notes / Textbook Reference";
    contentHTML = `
      <div class="concept-note-box" style="line-height:1.5;">
        <strong>Conceptual Overview of ${topicName}:</strong><br>
        Basic engineering guidelines, circuit nodes formulas, and schematic details for diploma curriculums.
      </div>
    `;
  } else if (step === "q") {
    stepTitle = "Step 2: Important Board Questions";
    contentHTML = `
      <div class="example-card-item">
        <strong>Important Question:</strong> Explain the key applications of ${topicName} in power grid distribution.<br><br>
        <strong>Reference Solution:</strong> Focus on voltage limits, load divisions coefficients, and thermal capacities indicators.
      </div>
    `;
  } else if (step === "practice") {
    // MCQ Bits (Page 1: "Bids undali" - bits should be there)
    stepTitle = "Step 3: Practice MCQ Bits";
    contentHTML = `
      <div class="quiz-container-box">
        <p><strong>Practice MCQ Bit:</strong> Which element is categorized as a passive circuit component in technical networks?</p>
        <div style="display:flex; flex-direction:column; gap:8px; margin-top:12px; font-size:0.82rem;">
          <label style="padding:8px; background:var(--bg-main); border-radius:6px;"><input type="radio" name="pb"> Transistor</label>
          <label style="padding:8px; background:var(--bg-main); border-radius:6px;"><input type="radio" name="pb"> Integrated Circuit</label>
          <label style="padding:8px; background:var(--bg-main); border-radius:6px;"><input type="radio" name="pb" id="poly-ans"> Resistor (Correct)</label>
        </div>
        <button class="btn btn-login" style="margin-top:16px; background:#06b6d4; border-color:#06b6d4;" onclick="window.startPolyPracticeQuiz('${topicName}')">Verify MCQ Option</button>
      </div>
    `;
  } else if (step === "tests") {
    stepTitle = "Step 4: Self-Assessment Speed Tests";
    contentHTML = `
      <div style="text-align:center; padding:10px 0;">
        <p>Take a 2-minute timed speed assessment test for ${topicName}.</p>
        <button class="btn btn-login" style="width:auto; padding:8px 16px; background:#06b6d4; border-color:#06b6d4; margin-top:10px;" onclick="showToast('success','Polytechnic mock exam initialized!')">Launch Speed Test</button>
      </div>
    `;
  }

  modalBody.innerHTML = `
    <div style="padding:10px;">
      <h3 style="margin-top:0; font-size:1.1rem; color:#06b6d4;">${stepTitle}</h3>
      <h4 style="margin:4px 0 16px 0; font-size:0.95rem; color:var(--text-secondary);">Topic: ${topicName}</h4>
      
      <div>${contentHTML}</div>
      
      <div style="display:flex; justify-content:flex-end; margin-top:20px; border-top:1px solid var(--border-light); padding-top:12px;">
        <button class="btn btn-secondary" style="width:auto; padding:8px 16px; border-radius:6px;" onclick="window.closeIITModal()">Close</button>
      </div>
    </div>
  `;

  document.getElementById("iit-modal-overlay").classList.remove("hide");
};

// --- I. IPE ACADEMY ---
function getIPEAcademyHTML() {
  if (!AppState.ipeAcademy) {
    AppState.ipeAcademy = { activeSubTab: "dashboard", streak: 8, xp: 2900 };
  }
  
  const activeTab = AppState.ipeAcademy.activeSubTab;

  let tabHTML = "";
  switch (activeTab) {
    case "dashboard":
      tabHTML = `
        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:16px; margin-bottom:20px;">
          <div class="card stat-card" style="border-top:4px solid #a855f7;"><div style="font-size:1.8rem; font-weight:800;">8 Days</div><div style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">Streak Count</div></div>
          <div class="card stat-card" style="border-top:4px solid #a855f7;"><div style="font-size:1.8rem; font-weight:800;">240</div><div style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">Solved Practice Bits</div></div>
          <div class="card stat-card" style="border-top:4px solid #a855f7;"><div style="font-size:1.8rem; font-weight:800;">2,900</div><div style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">IPE Academy XP</div></div>
        </div>
        <div class="card" style="padding:24px; text-align:center;">
          <span style="font-size:2.5rem; display:block; margin-bottom:8px;">🏛️</span>
          <h4 style="margin:0; font-size:1.1rem; color:var(--text-primary);">Intermediate Public Examinations (IPE) Syllabus</h4>
          <p style="margin:4px 0 16px 0; font-size:0.82rem; color:var(--text-secondary); max-width:400px; margin:4px auto 16px auto;">Prepare for state board intermediate public examinations with descriptive answers and board bits.</p>
          <button class="btn btn-login" style="width:auto; padding:8px 16px; background:#a855f7; border-color:#a855f7;" onclick="window.selectIPESubTab('syllabus')">Go to Syllabus Path</button>
        </div>
      `;
      break;
    case "syllabus":
      tabHTML = getIPESyllabusHTML();
      break;
    case "practice":
      tabHTML = `
        <div style="text-align:center; padding:30px 0;">
          <span style="font-size:2.5rem; display:block; margin-bottom:8px;">✍️</span>
          <h4>Intermediate Board Practices</h4>
          <p style="font-size:0.82rem; color:var(--text-secondary); max-width:400px; margin: 4px auto 16px auto;">Select an IPE intermediate board subject from the syllabus roadmap to review star descriptive solutions.</p>
          <button class="btn btn-secondary" onclick="window.selectIPESubTab('syllabus')">Explore IPE Board Syllabus</button>
        </div>
      `;
      break;
  }

  return `
    <div class="ipe-container animate-fade" style="display:flex; flex-direction:column; gap:24px;">
      <!-- Hero Header -->
      <div style="background: linear-gradient(135deg, #a855f7, #7c3aed); color:white; padding:24px 30px; border-radius:12px; display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h1 style="margin:0; font-size:1.6rem; font-weight:800; font-family:'Outfit',sans-serif; color:white;">IPE State Board Academy</h1>
          <p style="margin:6px 0 0 0; font-size:0.85rem; color:rgba(255,255,255,0.85);">Intermediate Board syllabus training. Classwise descriptive answer keys, LAQs, SAQs, and multiple choice bits.</p>
        </div>
        <span style="font-size:2.5rem; opacity:0.85;">🏫</span>
      </div>

      <!-- Navigation Tabs -->
      <div style="display:flex; gap:12px; border-bottom:1.5px solid var(--border-light); padding-bottom:10px;">
        <button class="btn ${activeTab === 'dashboard' ? 'btn-login' : 'btn-secondary'}" style="width:auto; padding:8px 16px; font-size:0.8rem; background:${activeTab === 'dashboard' ? '#a855f7' : 'transparent'}; border-color:${activeTab === 'dashboard' ? '#a855f7' : 'var(--border-light)'}; color:${activeTab === 'dashboard' ? 'white' : 'var(--text-secondary)'};" onclick="window.selectIPESubTab('dashboard')">Dashboard</button>
        <button class="btn ${activeTab === 'syllabus' ? 'btn-login' : 'btn-secondary'}" style="width:auto; padding:8px 16px; font-size:0.8rem; background:${activeTab === 'syllabus' ? '#a855f7' : 'transparent'}; border-color:${activeTab === 'syllabus' ? '#a855f7' : 'var(--border-light)'}; color:${activeTab === 'syllabus' ? 'white' : 'var(--text-secondary)'};" onclick="window.selectIPESubTab('syllabus')">Syllabus Path</button>
        <button class="btn ${activeTab === 'practice' ? 'btn-login' : 'btn-secondary'}" style="width:auto; padding:8px 16px; font-size:0.8rem; background:${activeTab === 'practice' ? '#a855f7' : 'transparent'}; border-color:${activeTab === 'practice' ? '#a855f7' : 'var(--border-light)'}; color:${activeTab === 'practice' ? 'white' : 'var(--text-secondary)'};" onclick="window.selectIPESubTab('practice')">Practice</button>
      </div>

      <div id="ipe-tab-content-panel">
        ${tabHTML}
      </div>
    </div>
  `;
}

// IPE Syllabus View
function getIPESyllabusHTML() {
  if (window.selectedIPESubject) {
    return getIPESubjectTopicsHTML(window.selectedIPESubject);
  }

  const subjects = [
    { id: "maths1a", name: "Mathematics 1A & 1B", comp: 65, teacher: "Mrs. Rose Vance" },
    { id: "sanskrit", name: "Sanskrit Board Language", comp: 80, teacher: "Mr. Rajesh Kumar" }
  ];

  let subjectsHTML = "";
  subjects.forEach(s => {
    subjectsHTML += `
      <div class="card card-hover-lift" style="padding:20px; border:1px solid var(--border-light); cursor:pointer;" onclick="window.selectIPESubject('${s.id}')">
        <h4 style="margin:0 0 8px 0; font-size:1.02rem; color:var(--text-primary);">${s.name}</h4>
        <div style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:10px;">Teacher: ${s.teacher}</div>
        
        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-secondary); margin-bottom:2px;">
            <span>Syllabus Completion</span>
            <strong>${s.comp}%</strong>
          </div>
          <div class="progress-bar-bg" style="height:6px;">
            <div class="progress-bar-fill" style="width:${s.comp}%; background:#a855f7;"></div>
          </div>
        </div>
      </div>
    `;
  });

  return `
    <div class="animate-fade">
      <h3 style="font-size:1.05rem; margin-top:0; margin-bottom:14px;">IPE Subjects Roadmap</h3>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
        ${subjectsHTML}
      </div>
    </div>
  `;
}

// IPE Topics View (implements 4-step path)
function getIPESubjectTopicsHTML(subjectId) {
  const topics = {
    maths1a: ["Matrices", "Trigonometry", "Coordinate Systems"],
    sanskrit: ["Declensions", "Board Prose Essays", "Grammar Sandhi Rules"]
  };

  const activeTopics = topics[subjectId] || [];

  let topicsHTML = "";
  activeTopics.forEach(t => {
    topicsHTML += `
      <div class="card" style="padding:16px; border:1px solid var(--border-light); margin-bottom:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h4 style="margin:0; font-size:0.95rem;">${t}</h4>
          <span style="font-size:0.72rem; color:var(--text-secondary);">4-Step Board Path</span>
        </div>
        
        <!-- The 4 steps required by Page 1 layout -->
        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:10px; margin-top:14px;">
          <button class="btn btn-secondary" style="font-size:0.72rem; padding:6px; border-color:#a855f7; color:#a855f7;" onclick="window.openIPETopicLearningCenter('${t}', 'notes')">1. Class Notes</button>
          <button class="btn btn-secondary" style="font-size:0.72rem; padding:6px; border-color:#a855f7; color:#a855f7;" onclick="window.openIPETopicLearningCenter('${t}', 'q')">2. Important Qs</button>
          <button class="btn btn-secondary" style="font-size:0.72rem; padding:6px; border-color:#a855f7; color:#a855f7;" onclick="window.openIPETopicLearningCenter('${t}', 'practice')">3. Practice (Bits)</button>
          <button class="btn btn-secondary" style="font-size:0.72rem; padding:6px; border-color:#a855f7; color:#a855f7;" onclick="window.openIPETopicLearningCenter('${t}', 'tests')">4. Tests</button>
        </div>
      </div>
    `;
  });

  return `
    <div class="animate-fade">
      <button class="btn btn-secondary" style="width:auto; padding:6px 12px; font-size:0.8rem; margin-bottom:14px;" onclick="window.backToIPESubjectsGrid()">◀ Back to Subjects</button>
      <h3 style="font-size:1.1rem; margin-top:0; margin-bottom:16px;">Syllabus Chapters for ${subjectId === 'maths1a' ? 'Mathematics' : 'Sanskrit'}</h3>
      <div>
        ${topicsHTML}
      </div>
    </div>
  `;
}

// IPE Topic Learning details
window.openIPETopicLearningCenter = function(topicName, step) {
  const modalBody = document.getElementById("iit-modal-body");
  
  let stepTitle = "";
  let contentHTML = "";

  if (step === "notes") {
    stepTitle = "Step 1: Class Notes / Board Textbook References";
    contentHTML = `
      <div class="concept-note-box" style="line-height:1.5;">
        <strong>Conceptual IPE Board Overview of ${topicName}:</strong><br>
        Standard state board syllabus instructions, theorems derivations steps, and structural notes.
      </div>
    `;
  } else if (step === "q") {
    stepTitle = "Step 2: Important LAQs & SAQs (Descriptive)";
    contentHTML = `
      <div class="example-card-item">
        <strong>Important 8-Mark LAQ:</strong> Solve and derive matrices coefficients for ${topicName} relations.<br><br>
        <strong>Descriptive Solution Key (Page 1: 'Description answers'):</strong><br>
        Detailed step-by-step mathematical proof demonstrating linear combinations and Cramer's determinants.
      </div>
    `;
  } else if (step === "practice") {
    // Board Bits (Page 1: "Bids undali" - bits should be there)
    stepTitle = "Step 3: Practice Board MCQ Bits";
    contentHTML = `
      <div class="quiz-container-box">
        <p><strong>Practice Board MCQ Bit:</strong> What is the determinant value of an identity matrix of order 3?</p>
        <div style="display:flex; flex-direction:column; gap:8px; margin-top:12px; font-size:0.82rem;">
          <label style="padding:8px; background:var(--bg-main); border-radius:6px;"><input type="radio" name="ipb"> Zero (0)</label>
          <label style="padding:8px; background:var(--bg-main); border-radius:6px;"><input type="radio" name="ipb" id="ipe-ans"> One (1) (Correct)</label>
          <label style="padding:8px; background:var(--bg-main); border-radius:6px;"><input type="radio" name="ipb"> Infinity</label>
        </div>
        <button class="btn btn-login" style="margin-top:16px; background:#a855f7; border-color:#a855f7;" onclick="window.startIPEPracticeQuiz('${topicName}')">Verify MCQ Option</button>
      </div>
    `;
  } else if (step === "tests") {
    stepTitle = "Step 4: IPE Descriptive Mock Exams";
    contentHTML = `
      <div style="text-align:center; padding:10px 0;">
        <p>Attempt the descriptive board test module containing LAQs and SAQs for ${topicName}.</p>
        <button class="btn btn-login" style="width:auto; padding:8px 16px; background:#a855f7; border-color:#a855f7; margin-top:10px;" onclick="showToast('success','IPE board descriptive mock exam initialized!')">Launch Descriptive Exam</button>
      </div>
    `;
  }

  modalBody.innerHTML = `
    <div style="padding:10px;">
      <h3 style="margin-top:0; font-size:1.1rem; color:#a855f7;">${stepTitle}</h3>
      <h4 style="margin:4px 0 16px 0; font-size:0.95rem; color:var(--text-secondary);">Topic: ${topicName}</h4>
      
      <div>${contentHTML}</div>
      
      <div style="display:flex; justify-content:flex-end; margin-top:20px; border-top:1px solid var(--border-light); padding-top:12px;">
        <button class="btn btn-secondary" style="width:auto; padding:8px 16px; border-radius:6px;" onclick="window.closeIITModal()">Close</button>
      </div>
    </div>
  `;

  document.getElementById("iit-modal-overlay").classList.remove("hide");
};


// =========================================================================
// 11. ACTION TRIGGERS & INTERACTIVE HANDLERS
// =========================================================================

// --- A. WHATSAPP RESULTS DISPATCH DISPATCHER (Page 2 Requirement) ---
window.dispatchResultsToWhatsApp = function() {
  AppState.whatsappSent = true;
  showToast("success", "Marks & Exam results dispatched successfully to Parent David Vance (+91 98765 43210) via WhatsApp!");
  
  // Refresh results screen if active
  if (AppState.activeView === "results") {
    switchView("results");
  } else if (AppState.activeView === "home") {
    switchView("home");
  }
};

// --- B. GRADE GAME TABS SELECTOR ---
window.selectGradeGameTab = function(tabVal) {
  if (AppState.gamingState) {
    AppState.gamingState.selectedGradeTab = tabVal;
    
    // Reset matches state on change
    AppState.gamingState.cardMatches = [];
    AppState.gamingState.selectedCardId = null;
    AppState.gamingState.formulaMatches = [];
  }
  switchView("games");
};

// APP-E Fruit Click
window.playFruitGameClick = function(fruitName) {
  const gs = AppState.gamingState;
  if (!gs) return;

  if (fruitName === gs.currentFruitTarget) {
    gs.score++;
    showToast("success", `Correct! You found the ${fruitName}. +10 Points!`);
    
    // Randomize next target fruit
    const fruits = ["Apple", "Orange", "Pineapple"];
    let next = fruits[Math.floor(Math.random() * fruits.length)];
    while (next === gs.currentFruitTarget) {
      next = fruits[Math.floor(Math.random() * fruits.length)];
    }
    gs.currentFruitTarget = next;
    
    // Play speech feedback
    if (window.speechSynthesis) {
      const u = new SpeechSynthesisUtterance(`Correct! Find the ${next}`);
      u.rate = 1.1;
      window.speechSynthesis.speak(u);
    }
  } else {
    showToast("danger", `Oops! That is the ${fruitName}. Try again to find the ${gs.currentFruitTarget}!`);
  }
  
  switchView("games");
};

// Class 6-8 Card Click
window.selectSubjectCard68 = function(cardId) {
  const gs = AppState.gamingState;
  if (!gs) return;

  if (gs.cardMatches.includes(cardId)) return;

  if (!gs.selectedCardId) {
    gs.selectedCardId = cardId;
    switchView("games");
  } else {
    const prevId = gs.selectedCardId;
    gs.selectedCardId = null;

    // Check matches relations
    const matchesMap = {
      "c1": "s1", "s1": "c1", // Gravity -> Physics
      "c2": "s2", "s2": "c2", // Photosynthesis -> Biology
      "c3": "s3", "s3": "c3", // Equation -> Math
      "c4": "s4", "s4": "c4"  // Democracy -> Social
    };

    if (matchesMap[prevId] === cardId) {
      // Correct Match
      const matchedBase = prevId.startsWith("c") ? prevId : cardId;
      gs.cardMatches.push(matchedBase);
      showToast("success", "Correct Card Match! +15 XP awarded.");
    } else {
      showToast("danger", "Mismatch! Cards returned to grid.");
    }
    
    switchView("games");
  }
};

// Class 9-10 Formula Arena Connect
window.connectFormula910 = function(formulaId) {
  const gs = AppState.gamingState;
  if (!gs) return;

  if (!gs.formulaMatches.includes(formulaId)) {
    gs.formulaMatches.push(formulaId);
    showToast("success", "Formula Connection Successful! +20 XP.");
  }
  switchView("games");
};

// Formula Arena MCQ submission
window.submitFormulaTest910 = function() {
  const correctOption = document.getElementById("correct-ohm");
  if (correctOption && correctOption.checked) {
    showToast("success", "Excellent! Ohm's Law is correct. +50 XP!");
  } else {
    showToast("danger", "Incorrect! Review electrical formulas and Ohm's Law.");
  }
};

// --- C. TELEPHONY & CHAT SIMULATORS (Page 2 Requirement) ---

// Ringing Voice Call modal
window.callTeacherSimulate = function() {
  // Inject Ringing Call Modal
  const modal = document.createElement("div");
  modal.id = "phone-call-modal";
  modal.style = "position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(15,23,42,0.9); z-index:9999; display:flex; justify-content:center; align-items:center; color:white; font-family:'Outfit',sans-serif;";
  modal.innerHTML = `
    <div style="text-align:center; padding:40px; background:#1e293b; border-radius:16px; border:1px solid #334155; max-width:320px; width:90%; box-shadow:0 10px 25px rgba(0,0,0,0.5);">
      <div style="width:80px; height:80px; border-radius:50%; background:#2563eb; display:flex; align-items:center; justify-content:center; margin:0 auto 20px auto; font-size:2.5rem; animation: pulse 1.5s infinite;">
        📞
      </div>
      <h3 style="margin:0; font-size:1.3rem;">Calling Class Teacher...</h3>
      <h4 style="margin:6px 0 0 0; font-size:1.02rem; color:#94a3b8; font-weight:500;">Mrs. Rose Vance</h4>
      <p style="margin:16px 0 24px 0; font-size:0.8rem; color:#64748b; font-style:italic;">Outgoing audio line calling +91 98765 43210...</p>
      
      <button class="btn" style="background:#ef4444; border-color:#ef4444; color:white; font-weight:700;" onclick="window.closeCallModal()">
        Hang Up Call
      </button>
    </div>
  `;
  document.body.appendChild(modal);
};

window.closeCallModal = function() {
  const m = document.getElementById("phone-call-modal");
  if (m) m.remove();
  showToast("info", "Call session terminated.");
};

// Chat Console Drawer
window.chatTeacherSimulate = function() {
  const modal = document.createElement("div");
  modal.id = "chat-console-modal";
  modal.style = "position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(15,23,42,0.8); z-index:9999; display:flex; justify-content:flex-end;";
  modal.innerHTML = `
    <div style="background:var(--bg-card); width:400px; max-width:100vw; height:100%; box-shadow:var(--shadow-xl); border-left:1px solid var(--border-light); display:flex; flex-direction:column; justify-content:space-between; animation: slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1);">
      <!-- Header -->
      <div style="padding:16px 20px; border-bottom:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center;">
        <div style="display:flex; align-items:center; gap:12px;">
          <div style="width:36px; height:36px; border-radius:50%; background:#7c3aed; display:flex; align-items:center; justify-content:center; color:white; font-weight:700;">RV</div>
          <div>
            <h4 style="margin:0; font-size:0.92rem; color:var(--text-primary);">Mrs. Rose Vance</h4>
            <span style="font-size:0.7rem; color:#22c55e;">🟢 Online Class Supervisor</span>
          </div>
        </div>
        <button class="btn" style="width:auto; padding:4px 8px; font-size:0.75rem;" onclick="window.closeChatModal()">Close</button>
      </div>

      <!-- Messages Log -->
      <div id="teacher-chat-console-log" style="flex:1; overflow-y:auto; padding:20px; display:flex; flex-direction:column; gap:12px;">
        <div style="background:var(--bg-main); padding:10px 14px; border-radius:12px 12px 12px 0; max-width:85%; align-self:flex-start; font-size:0.8rem; line-height:1.4;">
          Hello David! I was reviewing Alexander's math limits worksheet. He shows good progress. Let me know if you have questions!
        </div>
      </div>

      <!-- Footer Inputs -->
      <div style="padding:16px 20px; border-top:1px solid var(--border-light); display:flex; gap:8px;">
        <input type="text" id="teacher-chat-console-input" class="form-input" placeholder="Type message..." style="padding:8px 12px; font-size:0.8rem;" onkeypress="if(event.key==='Enter') window.sendTeacherChatMessage()">
        <button class="btn btn-login" style="width:auto; padding:8px 14px;" onclick="window.sendTeacherChatMessage()">Send</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
};

window.closeChatModal = function() {
  const m = document.getElementById("chat-console-modal");
  if (m) m.remove();
};

window.sendTeacherChatMessage = function() {
  const inp = document.getElementById("teacher-chat-console-input");
  if (!inp || !inp.value.trim()) return;

  const text = inp.value.trim();
  inp.value = "";

  const log = document.getElementById("teacher-chat-console-log");
  
  // User bubble
  const ub = document.createElement("div");
  ub.style = "background:var(--primary); color:white; padding:10px 14px; border-radius:12px 12px 0 12px; max-width:85%; align-self:flex-end; font-size:0.8rem; line-height:1.4;";
  ub.innerText = text;
  log.appendChild(ub);
  
  log.scrollTop = log.scrollHeight;

  // Auto Reply simulation
  setTimeout(() => {
    const rb = document.createElement("div");
    rb.style = "background:var(--bg-main); padding:10px 14px; border-radius:12px 12px 12px 0; max-width:85%; align-self:flex-start; font-size:0.8rem; line-height:1.4;";
    
    // Smart answers
    if (text.toLowerCase().includes("fee") || text.toLowerCase().includes("pay")) {
      rb.innerText = "I see. The remaining Tuition fee balance due date is next Friday. You can clear it via the Billing section.";
    } else if (text.toLowerCase().includes("marks") || text.toLowerCase().includes("score")) {
      rb.innerText = "Alexander scored 90% in math. I have sent the full report card to your WhatsApp numbers.";
    } else {
      rb.innerText = "Thank you for the message. I will compile the details and get back to you shortly.";
    }
    
    log.appendChild(rb);
    log.scrollTop = log.scrollHeight;
  }, 1000);
};

// WhatsApp Redirect Mock
window.chatWhatsAppTeacherSimulate = function() {
  showToast("info", "Opening WhatsApp Web interface mockup...");
  setTimeout(() => {
    window.open("https://api.whatsapp.com/send?phone=919876543210&text=Hello%20Mrs.%20Vance,%20this%20is%20Alexander's%20parent.", "_blank");
  }, 1000);
};

// --- D. POLYTECHNIC & IPE ROADMAP TABS NAVIGATORS ---
window.selectPolytechnicSubTab = function(tab) {
  if (AppState.polyAcademy) {
    AppState.polyAcademy.activeSubTab = tab;
  }
  switchView("polytechnic-academy");
};

window.selectPolySubject = function(subj) {
  window.selectedPolySubject = subj;
  switchView("polytechnic-academy");
};

window.backToPolySubjectsGrid = function() {
  window.selectedPolySubject = null;
  switchView("polytechnic-academy");
};

window.selectIPESubTab = function(tab) {
  if (AppState.ipeAcademy) {
    AppState.ipeAcademy.activeSubTab = tab;
  }
  switchView("ipe-academy");
};

window.selectIPESubject = function(subj) {
  window.selectedIPESubject = subj;
  switchView("ipe-academy");
};

window.backToIPESubjectsGrid = function() {
  window.selectedIPESubject = null;
  switchView("ipe-academy");
};

// --- E. ONLINE CLASS WHITEBOARD & TESTING LOGIC ---
window.switchOnlineClassTab = function(tab) {
  if (AppState.onlineState) {
    AppState.onlineState.activeTab = tab;
  }
  switchView("online-learning");
};

window.raiseOnlineClassHand = function() {
  if (AppState.onlineState) {
    AppState.onlineState.handRaised = true;
    showToast("success", "Hand raised! Mrs. Rose Vance has been notified of your question request.");
  }
  switchView("online-learning");
};

window.sendOnlineClassMessage = function() {
  const inp = document.getElementById("online-chat-input");
  if (!inp || !inp.value.trim()) return;

  const text = inp.value.trim();
  inp.value = "";

  if (AppState.onlineState) {
    AppState.onlineState.chatMessages.push({
      sender: AppState.user.name,
      text: text
    });
  }
  
  switchView("online-learning");
  
  // Auto scroll chat box
  setTimeout(() => {
    const box = document.getElementById("online-chat-box");
    if (box) box.scrollTop = box.scrollHeight;
  }, 50);
};

// Online quiz test engine
window.startOnlineQuiz = function(subj) {
  if (AppState.onlineState) {
    AppState.onlineState.testActive = true;
    AppState.onlineState.currentQuizSubj = subj;
    AppState.onlineState.currentQuizIdx = 0;
    AppState.onlineState.quizAnswers = {};
  }
  switchView("online-learning");
  showToast("info", `Online assessment for ${subj} started. Best of luck!`);
};

window.selectOnlineQuizOption = function(idx) {
  if (AppState.onlineState) {
    AppState.onlineState.quizAnswers[AppState.onlineState.currentQuizIdx] = idx;
  }
};

window.navigateOnlineQuiz = function(dir) {
  if (AppState.onlineState) {
    AppState.onlineState.currentQuizIdx += dir;
  }
  switchView("online-learning");
};

window.submitOnlineQuiz = function() {
  if (AppState.onlineState) {
    AppState.onlineState.testActive = false;
    
    // Quick score calculation
    let correct = 0;
    const ans = AppState.onlineState.quizAnswers;
    if (ans[0] === 0) correct++; // Mock answers check
    if (ans[1] === 1) correct++;

    const total = 2;
    const scorePct = Math.round((correct / total) * 100);

    showToast("success", `Assessment finished! You scored: ${correct} / ${total} (${scorePct}%)`);
  }
  switchView("online-learning");
};

window.closeOnlineQuiz = function() {
  if (AppState.onlineState) {
    AppState.onlineState.testActive = false;
  }
  switchView("online-learning");
};

// --- F. FRS FACIAL SCANNING OVERLAYS (Page 1 Attendance Requirement) ---
window.triggerTeacherFRSScan = function() {
  // Inject FRS Scanner Overlay
  const overlay = document.createElement("div");
  overlay.id = "frs-camera-overlay";
  overlay.style = "position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(15,23,42,0.95); z-index:99999; display:flex; flex-direction:column; justify-content:center; align-items:center; color:white; font-family:'Outfit',sans-serif;";
  overlay.innerHTML = `
    <div style="position:relative; width:300px; height:300px; border-radius:50%; border:4px solid #00f0ff; overflow:hidden; box-shadow:0 0 30px rgba(0,240,255,0.4); display:flex; justify-content:center; align-items:center;">
      <!-- Laser Scan line animation -->
      <div style="position:absolute; width:100%; height:4px; background:#00f0ff; top:0; animation: scan-motion 2.5s infinite linear; box-shadow:0 0 10px #00f0ff;"></div>
      
      <!-- Mock face mesh canvas -->
      <div style="font-size:5rem; filter:drop-shadow(0 0 10px #00f0ff);">👩‍🏫</div>
    </div>
    
    <h3 style="margin-top:24px; font-size:1.3rem; letter-spacing:0.5px; color:#00f0ff;">FRS FACE SCANNING...</h3>
    <p style="margin:6px 0 0 0; font-size:0.85rem; color:#94a3b8;" id="frs-scan-progress">Align face inside the biometric ring: 0%</p>
  `;
  document.body.appendChild(overlay);

  // Animate scan progress
  let prog = 0;
  const interval = setInterval(() => {
    prog += 10;
    const progressText = document.getElementById("frs-scan-progress");
    if (progressText) progressText.innerText = `Align face inside the biometric ring: ${prog}%`;
    
    if (prog >= 100) {
      clearInterval(interval);
      overlay.remove();
      
      AppState.teacherCheckIn = true;
      showToast("success", "FRS Face scan matches supervisor Mrs. Rose Vance! Attendance verified.");
      
      if (AppState.activeView === "attendance") {
        switchView("attendance");
      } else if (AppState.activeView === "home") {
        switchView("home");
      }
    }
  }, 200);
};

window.triggerStudentFRSScan = function(studentName) {
  // Inject FRS Scanner Overlay
  const overlay = document.createElement("div");
  overlay.id = "frs-camera-overlay";
  overlay.style = "position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(15,23,42,0.95); z-index:99999; display:flex; flex-direction:column; justify-content:center; align-items:center; color:white; font-family:'Outfit',sans-serif;";
  overlay.innerHTML = `
    <div style="position:relative; width:300px; height:300px; border-radius:50%; border:4px solid #22c55e; overflow:hidden; box-shadow:0 0 30px rgba(34,197,94,0.4); display:flex; justify-content:center; align-items:center;">
      <div style="position:absolute; width:100%; height:4px; background:#22c55e; top:0; animation: scan-motion 2.5s infinite linear; box-shadow:0 0 10px #22c55e;"></div>
      <div style="font-size:5rem; filter:drop-shadow(0 0 10px #22c55e);">👦</div>
    </div>
    
    <h3 style="margin-top:24px; font-size:1.3rem; letter-spacing:0.5px; color:#22c55e;">FRS STUDENT SCANNING...</h3>
    <p style="margin:6px 0 0 0; font-size:0.85rem; color:#94a3b8;" id="frs-scan-progress">Scanning student: ${studentName}... 0%</p>
  `;
  document.body.appendChild(overlay);

  // Animate scan progress
  let prog = 0;
  const interval = setInterval(() => {
    prog += 10;
    const progressText = document.getElementById("frs-scan-progress");
    if (progressText) progressText.innerText = `Scanning student: ${studentName}... ${prog}%`;
    
    if (prog >= 100) {
      clearInterval(interval);
      overlay.remove();
      showToast("success", `FRS Face Scan matched student: ${studentName}!`);
    }
  }, 200);
};

window.toggleManualAttendance = function(rollNo, status) {
  if (!AppState.manualAttendance) {
    AppState.manualAttendance = {};
  }
  AppState.manualAttendance[rollNo] = status;
  switchView("attendance");
};

window.saveAttendanceTeacher = function() {
  showToast("success", "Today's attendance registry submitted and locked successfully!");
  switchView("home");
};

// Teacher syllabus resource upload
window.submitTeacherSyllabusUpload = function(e) {
  e.preventDefault();
  const stream = document.getElementById("teacher-stream-select").value;
  const type = document.getElementById("teacher-resource-type").value;
  const title = document.getElementById("teacher-resource-title").value.trim();

  if (!title) return;

  showToast("success", `Uploaded "${title}" to ${stream.toUpperCase()} Academy under ${type} successfully!`);
  document.getElementById("teacher-resource-title").value = "";
};


// Custom FRS animations styles
(function() {
  const style = document.createElement("style");
  style.innerHTML = `
    @keyframes scan-motion {
      0% { top: 0; }
      50% { top: 100%; }
      100% { top: 0; }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.05); opacity: 0.8; }
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    .fruit-btn-large:hover {
      transform: scale(1.08);
      border-color: var(--primary) !important;
      box-shadow: var(--shadow-lg);
    }
    @keyframes slideInRight {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
  `;
  document.head.appendChild(style);
})();


