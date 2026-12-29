const API = "/api";
const $ = (id) => document.getElementById(id);

function showMessage(text, isError = false) {
  $("message").textContent = text;
  $("message").className = isError ? "error" : "";
}

async function request(path, options = {}) {
  const token = sessionStorage.getItem("token");
  const res = await fetch(API + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return data;
}

function showTab(name) {
  for (const tab of ["login", "register"]) {
    $(`${tab}-form`).hidden = tab !== name;
    $(`tab-${tab}`).setAttribute("aria-pressed", tab === name);
  }
  showMessage("");
}

function showAuth() {
  $("auth").hidden = false;
  $("dashboard").hidden = true;
  $("users").replaceChildren();
}

async function showDashboard() {
  try {
    const data = await request("/users/me");
    const user = data.user || data;
    $("welcome").textContent = `Welcome, ${user.name}`;
    $("details").textContent = `${user.email} (${user.role})`;
    $("admin-btn").hidden = user.role !== "admin";
    $("auth").hidden = true;
    $("dashboard").hidden = false;
  } catch (err) {
    if (err.status === 401) sessionStorage.removeItem("token");
    showAuth();
    showMessage(err.message, true);
  }
}

function handleSubmit(formId, handler) {
  $(formId).addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.target;
    const button = form.querySelector("button");
    button.disabled = true;
    showMessage("Please wait...");
    try {
      await handler(Object.fromEntries(new FormData(form)), form);
    } catch (err) {
      showMessage(err.message, true);
    } finally {
      button.disabled = false;
    }
  });
}

handleSubmit("login-form", async (body, form) => {
  const data = await request("/auth/login", { method: "POST", body: JSON.stringify(body) });
  sessionStorage.setItem("token", data.token);
  form.reset();
  showMessage("");
  await showDashboard();
});

handleSubmit("register-form", async ({ confirm, ...body }, form) => {
  if (body.password !== confirm) throw new Error("Passwords do not match.");
  if (!/(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9])/.test(body.password)) {
    throw new Error("Add a letter, a number and a symbol to your password.");
  }
  await request("/auth/register", { method: "POST", body: JSON.stringify(body) });
  form.reset();
  showTab("login");
  showMessage("Account created. You can now log in.");
});

$("tab-login").addEventListener("click", () => showTab("login"));
$("tab-register").addEventListener("click", () => showTab("register"));

$("admin-btn").addEventListener("click", async () => {
  try {
    const data = await request("/admin/users");
    $("users").replaceChildren(
      ...(data.users || data).map((u) => {
        const item = document.createElement("li");
        item.textContent = `${u.name}: ${u.email}`;
        return item;
      })
    );
  } catch (err) {
    showMessage(err.message, true);
  }
});

$("logout").addEventListener("click", () => {
  sessionStorage.removeItem("token");
  showAuth();
  showMessage("You have logged out.");
});

if (sessionStorage.getItem("token")) showDashboard();
