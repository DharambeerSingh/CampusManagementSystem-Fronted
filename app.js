const API_BASE = "http://localhost:8080/api"; // backend base

// Register
if (document.getElementById("registerForm")) {
  document.getElementById("registerForm").addEventListener("submit", async e => {
    e.preventDefault();
    const payload = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("password").value,
      role: document.getElementById("role").value
    };
    try {
      const res = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        alert("Registered successfully. Now login.");
        window.location = "index.html";
      } else {
        const err = await res.json();
        alert("Register error: " + (err.message || res.statusText));
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Backend running and CORS enabled?");
    }
  });
}

// Login
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", async e => {
    e.preventDefault();
    const payload = {
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("password").value
    };
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("user", JSON.stringify(data));
        // localStorage.setItem("user", JSON.stringify(data));
        alert("Login success");
        // redirect to dashboard (not implemented yet)
        window.location.href = "dashboard.html";
      } else {
        const err = await res.json();
        alert("Login failed: " + (err.message || res.statusText));
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Backend running and CORS enabled?");
    }
  });


}


// Load all events
async function loadEvents() {
    const res = await fetch(`${API_BASE}/events`);
    const events = await res.json();
    const tbody = document.querySelector("#eventsTable tbody");
    tbody.innerHTML = "";
    events.forEach(event => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${event.title}</td>
          <td>${event.date}</td>
          <td>${event.description}</td>
          <td>${event.location}</td>
          <td>
            <button onclick="deleteEvent(${event.id})">Delete</button>
          </td>
        `;
        tbody.appendChild(tr);
    });
}

// Add new event
document.getElementById("eventForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const event = {
        title: document.getElementById("title").value,
        date: document.getElementById("date").value,
        description: document.getElementById("description").value,
        location: document.getElementById("location").value
    };
    await fetch(`${API_BASE}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(event)
    });
    loadEvents();
    e.target.reset();
});

// Delete event
async function deleteEvent(id) {
    await fetch(`${API_BASE}/events/${id}`, { method: "DELETE" });
    loadEvents();
}

// Initial load
loadEvents();

// Load all students
async function loadStudents() {
    const res = await fetch(`${API_BASE}/students`);
    const students = await res.json();
    const tbody = document.querySelector("#studentsTable tbody");
    tbody.innerHTML = "";
    students.forEach(student => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${student.name}</td>
          <td>${student.email}</td>
          <td>${student.department}</td>
          <td>${student.rollNumber}</td>
          <td>${student.year}</td>
          <td>
            <button onclick="deleteStudent(${student.id})">Delete</button>
          </td>
        `;
        tbody.appendChild(tr);
    });
}

// Add new student
document.getElementById("studentForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        rollNumber: document.getElementById("rollNumber").value,
        year: document.getElementById("year").value
    };
    await fetch(`${API_BASE}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    });
    loadStudents();
    e.target.reset();
});

// Delete student
async function deleteStudent(id) {
    await fetch(`${API_BASE}/students/${id}`, { method: "DELETE" });
    loadStudents();
}

// Initial load
loadStudents();


