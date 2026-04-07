const templateInput = document.getElementById("templateInput");
const yearInput = document.getElementById("yearInput");
const studentForm = document.getElementById("studentForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const studentYearInput = document.getElementById("studentYearInput");
const studentTableBody = document.getElementById("studentTableBody");
const sendAllButton = document.getElementById("sendAllButton");
const clearButton = document.getElementById("clearButton");
const statusText = document.getElementById("statusText");
const certificatePreview = document.getElementById("certificatePreview");
const previewName = document.getElementById("previewName");
const previewYear = document.getElementById("previewYear");

let students = [];
let templateImageUrl = "";

const setStatus = (message) => {
  statusText.textContent = message;
};

const updatePreview = (name = "Student Name", year = yearInput.value.trim() || "2026") => {
  previewName.textContent = name;
  previewYear.textContent = year;
};

const renderStudents = () => {
  studentTableBody.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");
    const studentYear = student.year || yearInput.value.trim() || "2026";

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${studentYear}</td>
      <td><button class="secondary" type="button" data-action="send" data-index="${index}">Send</button></td>
    `;

    studentTableBody.appendChild(row);
  });
};

const openSendWindow = (student) => {
  const appliedYear = student.year || yearInput.value.trim() || "2026";
  updatePreview(student.name, appliedYear);

  const subject = encodeURIComponent(`Participation Certificate - ${appliedYear}`);
  const body = encodeURIComponent(
    `Hello ${student.name},\n\nCongratulations on participating in our workshop.\nYour participation certificate for ${appliedYear} is ready.\n\nRegards,\nASTUTE Tech`
  );

  window.open(`mailto:${student.email}?subject=${subject}&body=${body}`, "_blank");
  setStatus(`Prepared certificate email for ${student.name}.`);
};

templateInput.addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (!file) {
    return;
  }

  templateImageUrl = URL.createObjectURL(file);
  certificatePreview.style.backgroundImage = `url('${templateImageUrl}')`;
  certificatePreview.style.backgroundSize = "cover";
  certificatePreview.style.backgroundPosition = "center";

  setStatus("Template image applied. Certificates will use this photo.");
});

yearInput.addEventListener("input", () => {
  updatePreview(previewName.textContent, yearInput.value.trim() || "2026");
  renderStudents();
});

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const year = studentYearInput.value.trim() || yearInput.value.trim();

  if (!name || !email) {
    setStatus("Please add both name and email.");
    return;
  }

  students.push({ name, email, year });
  renderStudents();
  updatePreview(name, year || "2026");
  setStatus(`Registered ${name} for certificate sending.`);

  studentForm.reset();
  studentYearInput.value = "";
});

studentTableBody.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  if (target.dataset.action === "send") {
    const index = Number(target.dataset.index);
    const student = students[index];

    if (!student) {
      setStatus("Student not found.");
      return;
    }

    openSendWindow(student);
  }
});

sendAllButton.addEventListener("click", () => {
  if (students.length === 0) {
    setStatus("No registered students yet.");
    return;
  }

  students.forEach((student) => {
    openSendWindow(student);
  });

  setStatus(`Send flow started for ${students.length} students.`);
});

clearButton.addEventListener("click", () => {
  students = [];
  renderStudents();
  updatePreview();
  setStatus("Student list cleared.");
});

updatePreview();
renderStudents();
