let users = JSON.parse(localStorage.getItem("users")) || {};
let currentUser = null;

function showLogin() {
  document.getElementById("registerPage").classList.add("hidden");
  document.getElementById("loginPage").classList.remove("hidden");
}

function showRegister() {
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("registerPage").classList.remove("hidden");
}

function register() {
  let u = document.getElementById("regUser").value;
  let p = document.getElementById("regPass").value;
  if (users[u]) return alert("User exists!");
  users[u] = { pass: p, entries: [] };
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registered!");
  showLogin();
}

function login() {
  let u = document.getElementById("loginUser").value;
  let p = document.getElementById("loginPass").value;
  if (users[u] && users[u].pass === p) {
    currentUser = u;
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("diaryPage").classList.remove("hidden");
    loadEntries();
  } else alert("Wrong login!");
}

function addEntry() {
  let text = document.getElementById("entryBox").value;
  if (!text) return;
  users[currentUser].entries.push(text);
  localStorage.setItem("users", JSON.stringify(users));
  document.getElementById("entryBox").value = "";
  loadEntries();
}

function loadEntries() {
  let list = document.getElementById("entries");
  list.innerHTML = "";
  users[currentUser].entries.forEach((e, i) => {
    let li = document.createElement("li");
    li.textContent = e;
    list.appendChild(li);
  });
}

function logout() {
  currentUser = null;
  document.getElementById("diaryPage").classList.add("hidden");
  showLogin();
}
function loadEntries() {
  let list = document.getElementById("entries");
  list.innerHTML = "";
  users[currentUser].entries.forEach((e, i) => {
    let li = document.createElement("li");
    li.textContent = e;

    
    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete-btn");
    delBtn.onclick = () => deleteEntry(i);

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

function deleteEntry(index) {
  
  if (!confirm("SOCHLE...SAHI ME DELETE KRNA?")) return;

  
  users[currentUser].entries.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));


  loadEntries();
}
