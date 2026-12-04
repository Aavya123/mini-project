

async function register() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch("/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })

        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            window.location.href = "login.html";
        }

    } catch (error) {

        console.error(error);

        alert(
            "Server is not running. Please start server.js."
        );
    }
}



async function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    try {

        const response = await fetch("/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })

        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {

            localStorage.setItem(
                "student",
                JSON.stringify(data.student)
            );

            window.location.href = "dashboard.html";
        }

    } catch (error) {

        console.error(error);

        alert("Server is not running.");
    }
}




async function addSkill() {

    const student =
        JSON.parse(localStorage.getItem("student"));

    if (!student) {
        window.location.href = "login.html";
        return;
    }

    const skillName =
        document.getElementById("skillName").value.trim();

    const description =
        document.getElementById("description").value.trim();

    if (!skillName) {
        alert("Please enter a skill name");
        return;
    }

    try {

        const response = await fetch("/skills", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                student_id: student.id,

                skill_name: skillName,

                description: description

            })

        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {

            document.getElementById("skillName").value = "";

            document.getElementById("description").value = "";

            loadSkills();
        }

    } catch (error) {

        console.error(error);

        alert("Server error");
    }
}




async function loadSkills() {

    try {

        const response = await fetch("/skills");

        const skills = await response.json();

        displaySkills(skills);

    } catch (error) {

        console.error(error);

        alert("Could not load skills");
    }
}




async function searchSkills() {

    const skill =
        document.getElementById("searchSkill").value.trim();

    if (!skill) {
        loadSkills();
        return;
    }

    try {

        const response =
            await fetch(
                `/skills/search?skill=${encodeURIComponent(skill)}`
            );

        const skills = await response.json();

        displaySkills(skills);

    } catch (error) {

        console.error(error);

        alert("Search failed");
    }
}

function displaySkills(skills) {

    const container =
        document.getElementById("skills");

    if (!container) return;

    container.innerHTML = "";

    const student =
        JSON.parse(localStorage.getItem("student"));

    if (skills.length === 0) {

        container.innerHTML =
            "<p>❌ No skills found.</p>";

        return;
    }

    skills.forEach(skill => {

        const div =
            document.createElement("div");

        div.className = "skill-card";

        let buttonHTML = "";

        if (student && student.id === skill.student_id) {

            buttonHTML = `
                <button onclick="deleteSkill(${skill.id})">
                    Delete Skill
                </button>
            `;

        } else if (student) {

            buttonHTML = `
                <button onclick="sendRequest(${skill.id})">
                    Request to Learn
                </button>
            `;

        } else {

            buttonHTML = `
                <button onclick="goToLogin()">
                    Login to Request
                </button>
            `;
        }

        div.innerHTML = `

            <h3>📚 ${escapeHTML(skill.skill_name)}</h3>

            <p>
                ${escapeHTML(
                    skill.description || "No description"
                )}
            </p>

            <p>
                👤 Teacher:
                ${escapeHTML(skill.name)}
            </p>

            <p>
                📧 ${escapeHTML(skill.email)}
            </p>

            ${buttonHTML}

        `;

        container.appendChild(div);
    });
}

async function sendRequest(skillId) {

    const student =
        JSON.parse(localStorage.getItem("student"));

    if (!student) {
        goToLogin();
        return;
    }

    try {

        const response =
            await fetch("/requests", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    skill_id: skillId,

                    learner_id: student.id

                })

            });

        const data = await response.json();

        alert(data.message);

    } catch (error) {

        console.error(error);

        alert("Could not send request");
    }
}



async function deleteSkill(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this skill?");

    if (!confirmDelete) return;

    try {

        const response =
            await fetch(`/skills/${id}`, {

                method: "DELETE"

            });

        const data = await response.json();

        alert(data.message);

        loadSkills();

    } catch (error) {

        console.error(error);

        alert("Could not delete skill");
    }
}
async function loadRequests() {

    const student =
        JSON.parse(localStorage.getItem("student"));

    if (!student) {
        goToLogin();
        return;
    }

    try {

        const response =
            await fetch(`/requests/${student.id}`);

        const requests =
            await response.json();

        const container =
            document.getElementById("requests");

        container.innerHTML = "";

        if (requests.length === 0) {

            container.innerHTML =
                "<p>📭 No learning requests yet.</p>";

            return;
        }

        requests.forEach(request => {

            const div =
                document.createElement("div");

            div.className = "skill-card";

            div.innerHTML = `

                <h3>
                    📚 ${escapeHTML(request.skill_name)}
                </h3>

                <p>
                    👤 Learner:
                    ${escapeHTML(request.learner_name)}
                </p>

                <p>
                    📧 Email:
                    ${escapeHTML(request.learner_email)}
                </p>

                <p>
                    📌 Status:
                    ${escapeHTML(request.status)}
                </p>

            `;

            container.appendChild(div);
        });

    } catch (error) {

        console.error(error);

        alert("Could not load requests");
    }
}


function logout() {

    localStorage.removeItem("student");

    window.location.href = "index.html";
}


function goToLogin() {

    window.location.href = "login.html";
}


if (
    window.location.pathname.endsWith("dashboard.html")
) {

    const student =
        JSON.parse(localStorage.getItem("student"));

    if (!student) {

        window.location.href = "login.html";

    } else {

        const nameElement =
            document.getElementById("studentName");

        if (nameElement) {
            nameElement.innerText = student.name;
        }

        loadSkills();
    }
}

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}