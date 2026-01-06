
const baseUrl = "http://localhost:9090/api";

function showToast(message, success = true) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.style.backgroundColor = success ? '#28a745' : '#dc3545';
  toast.style.display = 'block';
  setTimeout(() => toast.style.display = 'none', 3000);
}

function addDepartment() {
  const name = document.getElementById("depName").value;
  const intake = document.getElementById("depIntake").value;
  fetch(`${baseUrl}/Departments/addDepartment`, {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ depnamet: name, intake: parseInt(intake) })
  })
  .then(res => res.json())
  .then(() => {
    showToast("Department added successfully!");
    getDepartments();
    loadDepartmentsDropdown();
  })
  .catch(() => showToast("Failed to add department", false));
}

function getDepartments() {
  fetch(`${baseUrl}/Departments/getallDepartment`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("departmentsBody");
      tbody.innerHTML = data.map(dep => `
        <tr><td>${dep.id}</td><td>${dep.depnamet}</td><td>${dep.intake}</td></tr>
      `).join('');
    });
}

function loadDepartmentsDropdown() {
  fetch(`${baseUrl}/Departments/getallDepartment`)
    .then(res => res.json())
    .then(data => {
      const select = document.getElementById("departmentSelect");
      select.innerHTML = data.map(dep => `<option value="${dep.id}">${dep.depnamet}</option>`).join('');
    });
}

function addStudent() {
  const fname = document.getElementById("firstName").value;
  const lname = document.getElementById("lastName").value;
  const conno = document.getElementById("contact").value;
  const depId = document.getElementById("departmentSelect").value;
  fetch(`${baseUrl}/Students/addstudent`, {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fname, lname, conno, departMod: { id: depId } })
  })
  .then(res => res.json())
  .then(() => {
    showToast("Student added successfully!");
    getStudents();
  })
  .catch(() => showToast("Failed to add student", false));
}

function getStudents() {
  fetch(`${baseUrl}/Students/getallstud`)
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById("studentTable");
      table.innerHTML = data.map(s => `
        <tr><td>${s.id}</td><td>${s.fname} ${s.lname}</td><td>${s.conno}</td><td>${s.departMod?.depnamet || 'N/A'}</td></tr>
      `).join('');
    });
}

window.onload = () => {
  getDepartments();
  getStudents();
  loadDepartmentsDropdown();
};
