let currentUser = localStorage.getItem("currentUser");

let tasks = [];

function loadUserTasks() {
  tasks = JSON.parse(
    localStorage.getItem("tasks_" + currentUser)
  ) || [];
}

function saveTasks() {
  localStorage.setItem(
    "tasks_" + currentUser,
    JSON.stringify(tasks)
  );
}

function register() {

  const username =
    document.getElementById("username").value.trim();

  const password =
    document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("Please enter username and password");
    return;
  }

  if (localStorage.getItem("user_" + username)) {
    alert("Username already exists");
    return;
  }

  const user = {
    username: username,
    password: password
  };

  localStorage.setItem(
    "user_" + username,
    JSON.stringify(user)
  );

  alert("Account created successfully");
}

function login() {

  const username =
    document.getElementById("username").value.trim();

  const password =
    document.getElementById("password").value.trim();

  const savedUser = JSON.parse(
    localStorage.getItem("user_" + username)
  );

  if (!savedUser || savedUser.password !== password) {

    alert("Wrong username or password");

    return;
  }

  localStorage.setItem("currentUser", username);

  currentUser = username;

  loadUserTasks();

  displayTasks();

  showApp();
}

function logout() {

  localStorage.removeItem("currentUser");

  location.reload();
}

function showApp() {

  if (currentUser) {

    document.getElementById("authBox").style.display =
      "none";

    document.getElementById("appBox").style.display =
      "block";

  } else {

    document.getElementById("authBox").style.display =
      "block";

    document.getElementById("appBox").style.display =
      "none";
  }
}

function displayTasks() {

  const taskList =
    document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {

    taskList.innerHTML += `
      <tr>

        <td>${task.subject}</td>

        <td>${task.title}</td>

        <td>${task.date}</td>

        <td>

          <select onchange="changeStatus(${index}, this.value)">

            <option value="Not Started"
            ${task.status === "Not Started" ? "selected" : ""}>
            Not Started
            </option>

            <option value="In Progress"
            ${task.status === "In Progress" ? "selected" : ""}>
            In Progress
            </option>

            <option value="Done"
            ${task.status === "Done" ? "selected" : ""}>
            Done
            </option>

          </select>

        </td>

        <td>

          <button
          class="delete-btn"
          onclick="deleteTask(${index})">

          Delete

          </button>

        </td>

      </tr>
    `;
  });
}

function addTask() {

  const subject =
    document.getElementById("subject").value.trim();

  const title =
    document.getElementById("task").value.trim();

  const date =
    document.getElementById("date").value;

  const status =
    document.getElementById("status").value;

  if (subject === "" || title === "" || date === "") {

    alert("Please fill all fields");

    return;
  }

  const newTask = {
    subject: subject,
    title: title,
    date: date,
    status: status
  };

  tasks.push(newTask);

  saveTasks();

  displayTasks();

  document.getElementById("subject").value = "";

  document.getElementById("task").value = "";

  document.getElementById("date").value = "";

  document.getElementById("status").value =
    "Not Started";
}

function changeStatus(index, newStatus) {

  tasks[index].status = newStatus;

  saveTasks();

  displayTasks();
}

function deleteTask(index) {

  tasks.splice(index, 1);

  saveTasks();

  displayTasks();
}

if (currentUser) {

  loadUserTasks();

  displayTasks();
}

showApp();