// Initialize Telegram Mini App if opened inside Telegram
if (window.Telegram && window.Telegram.WebApp) {
  window.Telegram.WebApp.ready();
  window.Telegram.WebApp.expand();
}

const DEFAULT_COURSES = [
  { name: "Maths", credits: 5, grade: "4.0" },
  { name: "English", credits: 5, grade: "4.0" },
  { name: "Physics", credits: 5, grade: "4.0" },
];

const GRADE_OPTIONS = [
  { label: "A+ / A (4.0)", value: "4.0" },
  { label: "A- (3.75)", value: "3.75" },
  { label: "B+ (3.5)", value: "3.5" },
  { label: "B (3.0)", value: "3.0" },
  { label: "B- (2.75)", value: "2.75" },
  { label: "C+ (2.5)", value: "2.5" },
  { label: "C (2.0)", value: "2.0" },
  { label: "C- (1.75)", value: "1.75" },
  { label: "D (1.0)", value: "1.0" },
  { label: "F (0.0)", value: "0.0" },
];

const courseListEl = document.getElementById("course-list");
const addCourseBtn = document.getElementById("add-course-btn");
const calculateBtn = document.getElementById("calculate-btn");
const resetBtn = document.getElementById("reset-btn");
const resultCard = document.getElementById("result-card");
const gpaValueEl = document.getElementById("gpa-value");
const statusBadgeEl = document.getElementById("status-badge");
const totalCreditsEl = document.getElementById("total-credits");
const totalPointsEl = document.getElementById("total-points");

function createCourseRow(name = "", credits = 5, grade = "4.0", locked = false) {
  const row = document.createElement("div");
  row.className = "course-row";

  const optionsHtml = GRADE_OPTIONS.map(
    (opt) =>
      `<option value="${opt.value}" ${
        opt.value === grade ? "selected" : ""
      }>${opt.label}</option>`
  ).join("");

  row.innerHTML = `
    <div class="field">
      <label>Subject</label>
      <input type="text" class="course-name" placeholder="Course name" value="${name}" />
    </div>
    <div class="field">
      <label>Cr. Hr</label>
      <input type="number" class="course-credits" min="1" max="10" value="${credits}" />
    </div>
    <div class="field">
      <label>Grade</label>
      <select class="course-grade">${optionsHtml}</select>
    </div>
    <button class="remove-btn" type="button" title="Remove course" ${
      locked ? "disabled" : ""
    }>✕</button>
  `;

  const removeBtn = row.querySelector(".remove-btn");
  removeBtn.addEventListener("click", () => {
    row.remove();
  });

  courseListEl.appendChild(row);
}

function loadDefaultCourses() {
  courseListEl.innerHTML = "";
  DEFAULT_COURSES.forEach((course) => {
    createCourseRow(course.name, course.credits, course.grade, false);
  });
  resultCard.classList.add("hidden");
}

function getAcademicStatus(gpa) {
  if (gpa >= 3.75) return { text: "Very Great Distinction", cls: "distinction" };
  if (gpa >= 3.5) return { text: "Great Distinction", cls: "distinction" };
  if (gpa >= 3.25) return { text: "Distinction", cls: "distinction" };
  if (gpa >= 2.0) return { text: "Good Standing", cls: "" };
  if (gpa >= 1.75) return { text: "Academic Warning", cls: "warning" };
  return { text: "Probation / Dismissed", cls: "danger" };
}

function calculateGPA() {
  const rows = courseListEl.querySelectorAll(".course-row");
  let totalCredits = 0;
  let totalPoints = 0;

  rows.forEach((row) => {
    const credits = parseFloat(row.querySelector(".course-credits").value);
    const gradePoint = parseFloat(row.querySelector(".course-grade").value);

    if (!isNaN(credits) && credits > 0 && !isNaN(gradePoint)) {
      totalCredits += credits;
      totalPoints += credits * gradePoint;
    }
  });

  if (totalCredits === 0) {
    alert("Please enter valid credit hours for at least one course.");
    return;
  }

  const gpa = totalPoints / totalCredits;
  const status = getAcademicStatus(gpa);

  gpaValueEl.textContent = gpa.toFixed(2);
  totalCreditsEl.textContent = totalCredits;
  totalPointsEl.textContent = totalPoints.toFixed(2);

  statusBadgeEl.textContent = status.text;
  statusBadgeEl.className = `badge ${status.cls}`;

  resultCard.classList.remove("hidden");
}

addCourseBtn.addEventListener("click", () => {
  createCourseRow("", 3, "4.0", false);
});

calculateBtn.addEventListener("click", calculateGPA);
resetBtn.addEventListener("click", loadDefaultCourses);

// Initialize on page load
loadDefaultCourses();
