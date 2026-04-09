const API = "http://localhost:5000/api";

// ================= LOGIN =================
async function login() {
    const email = email.value;
    const password = password.value;

    const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
        document.getElementById("error").innerText = data.message;
        return;
    }

    localStorage.setItem("token", data.token);

    if (data.role === "STUDENT") window.location = "student.html";
    if (data.role === "TEACHER") window.location = "teacher.html";
    if (data.role === "ADMIN") window.location = "admin.html";
}

// ================= LOGOUT =================
function logout() {
    localStorage.removeItem("token");
    window.location = "login.html";
}

function authHeader() {
    return {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("token")
    };
}

// ================= STUDENT =================
async function getMarks() {
    const res = await fetch(`${API}/student/marks`, {
        headers: authHeader()
    });

    const data = await res.json();
    let table = `
        <tr>
            <th>Subject</th>
            <th>Exam</th>
            <th>Marks</th>
            <th>Total</th>
        </tr>
    `;

    data.forEach(row => {
        table += `
            <tr>
                <td>${row.subject_name}</td>
                <td>${row.exam_name}</td>
                <td>${row.marks_obtained}</td>
                <td>${row.total_marks}</td>
            </tr>
        `;
    });

    marksTable.innerHTML = table;
}

async function getAttendance() {
    const res = await fetch(`${API}/student/attendance`, {
        headers: authHeader()
    });

    const data = await res.json();
    let table = `
        <tr>
            <th>Subject</th>
            <th>Date</th>
            <th>Status</th>
        </tr>
    `;

    data.forEach(row => {
        table += `
            <tr>
                <td>${row.subject_name}</td>
                <td>${row.attendance_date}</td>
                <td>${row.status}</td>
            </tr>
        `;
    });

    attendanceTable.innerHTML = table;
}

// ================= TEACHER =================
async function addMarks() {
    await fetch(`${API}/teacher/add-marks`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({
            student_id: student_id.value,
            class_subject_id: class_subject_id.value,
            exam_id: exam_id.value,
            marks_obtained: marks.value
        })
    });

    alert("Marks Added Successfully");
}

async function markAttendance() {
    await fetch(`${API}/teacher/attendance`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({
            student_id: att_student_id.value,
            class_subject_id: att_class_subject_id.value,
            attendance_date: attendance_date.value,
            status: status.value
        })
    });

    alert("Attendance Marked");
}

// ================= ADMIN =================
async function createUser() {
    await fetch(`${API}/admin/create-user`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({
            username: username.value,
            email: admin_email.value,
            password: admin_password.value,
            role: role.value
        })
    });

    alert("User Created");
}

async function createSubject() {
    await fetch(`${API}/admin/create-subject`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({
            subject_name: subject_name.value,
            credits: credits.value
        })
    });

    alert("Subject Created");
}

async function createExam() {
    await fetch(`${API}/admin/create-exam`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({
            exam_name: exam_name.value,
            exam_type: exam_type.value,
            exam_date: exam_date.value,
            total_marks: total_marks.value
        })
    });

    alert("Exam Created");
}