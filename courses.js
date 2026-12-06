const courses = [
    { type: "Theory Class", title: "Grade 10 O/L Maths Theory", grade: "Grade 10", schedule: "Saturdays, 8:00 AM - 10:30 AM", fee: "LKR 3,000 / mo" },
    { type: "Theory Class", title: "Grade 11 O/L Maths Theory", grade: "Grade 11", schedule: "Sundays, 8:30 AM - 11:00 AM", fee: "LKR 3,500 / mo" },
    { type: "Revision", title: "O/L Rapid Paper & Theory Revision", grade: "Grade 11", schedule: "Wednesdays, 3:30 PM - 6:30 PM", fee: "LKR 2,800 / mo" },
    { type: "Revision", title: "Geometry & Mensuration Revision", grade: "Grade 10 & 11", schedule: "Fridays, 3:30 PM - 5:30 PM", fee: "LKR 2,200 / mo" },
    { type: "Seminar", title: "Final O/L Target Paper Seminar", grade: "Grade 11", schedule: "Full Day Workshop (8:00 AM - 4:00 PM)", fee: "LKR 1,500 (One-Day)" },
    { type: "Seminar", title: "Part I Speed & Short Tricks Seminar", grade: "Grade 10 & 11", schedule: "Half Day Seminar (8:30 AM - 12:30 PM)", fee: "LKR 1,000 (One-Day)" }
];

let myEnrollments = [
    { studentName: "Kasun Perera", phone: "077 456 7890", courseTitle: "Grade 11 O/L Maths Theory" },
    { studentName: "Kasun Perera", phone: "077 456 7890", courseTitle: "Final O/L Target Paper Seminar" }
];

function renderCourses() {
    const container = document.getElementById("courses-list");
    const dropdown = document.getElementById("selected-course");
    container.innerHTML = "";
    dropdown.innerHTML = `<option value="">-- Select Class / Revision / Seminar --</option>`;

    courses.forEach((course) => {
        container.innerHTML += `
            <div class="card">
                <div>
                    <div class="badge-row">
                        <span class="badge">${course.grade}</span>
                        <span class="type-tag">${course.type}</span>
                    </div>
                    <h3>${course.title}</h3>
                    <p><strong>Schedule:</strong> ${course.schedule}</p>
                </div>
                <div class="card-footer">
                    <span class="price">${course.fee}</span>
                    <button class="btn-primary" onclick="selectCourse('${course.title}')">Register</button>
                </div>
            </div>
        `;
        dropdown.innerHTML += `<option value="${course.title}">${course.title} (${course.type})</option>`;
    });
}

function selectCourse(courseTitle) {
    document.getElementById("selected-course").value = courseTitle;
    document.getElementById("enroll-box").scrollIntoView({ behavior: "smooth" });
}

function renderEnrollments() {
    const list = document.getElementById("my-enrollments");
    list.innerHTML = "";
    if (myEnrollments.length === 0) {
        list.innerHTML = `<p style="color:#666; font-style:italic;">No classes or seminars registered yet.</p>`;
        return;
    }
    myEnrollments.forEach((item, index) => {
        list.innerHTML += `
            <div class="list-row">
                <div>
                    <h4>${item.courseTitle}</h4>
                    <p>Student: <strong>${item.studentName}</strong> | Phone: ${item.phone}</p>
                </div>
                <div>
                    <button class="btn-edit" onclick="editEnrollment(${index})">Change</button>
                    <button class="btn-delete" onclick="cancelEnrollment(${index})">Cancel</button>
                </div>
            </div>
        `;
    });
}

document.getElementById("enroll-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const studentName = document.getElementById("student-name").value;
    const phone = document.getElementById("student-phone").value;
    const courseTitle = document.getElementById("selected-course").value;
    const editIndex = document.getElementById("edit-index").value;

    if (editIndex === "-1") myEnrollments.push({ studentName, phone, courseTitle });
    else myEnrollments[editIndex] = { studentName, phone, courseTitle };

    resetForm();
    renderEnrollments();
});

function editEnrollment(index) {
    const item = myEnrollments[index];
    document.getElementById("student-name").value = item.studentName;
    document.getElementById("student-phone").value = item.phone;
    document.getElementById("selected-course").value = item.courseTitle;
    document.getElementById("edit-index").value = index;
    document.getElementById("form-heading").innerText = "Update My Registration";
    document.getElementById("submit-btn").innerText = "Update Registration";
    document.getElementById("cancel-btn").style.display = "inline-block";
    document.getElementById("enroll-box").scrollIntoView({ behavior: "smooth" });
}

function cancelEnrollment(index) {
    myEnrollments.splice(index, 1);
    renderEnrollments();
}

function resetForm() {
    document.getElementById("enroll-form").reset();
    document.getElementById("edit-index").value = "-1";
    document.getElementById("form-heading").innerText = "Student Class Registration";
    document.getElementById("submit-btn").innerText = "Confirm Registration";
    document.getElementById("cancel-btn").style.display = "none";
}

renderCourses();
renderEnrollments();