const USERS = {
  admin: { password: "admin123", role: "admin" },
  staff: { password: "staff123", role: "staff" },
  user: { password: "user123", role: "user" }
};

const DASHBOARD_BY_ROLE = {
  admin: "dashboard/admin-dashboard.html",
  staff: "dashboard/staff-dashboard.html",
  user: "dashboard/user-dashboard.html"
};

function login(username, password) {
  const user = USERS[username];
  if (!user || user.password !== password) {
    return null;
  }

  const session = { username: username, role: user.role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);
    if (session && session.username && session.role) {
      return session;
    }
  } catch {
    // If the saved text isn't valid JSON, treat it as signed out.
  }

  return null;
}

function requireRole(role) {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
    return;
  }

  if (session.role !== role) {
    const target = DASHBOARD_BY_ROLE[session.role] || "../index.html";
    window.location.href = target;
    return;
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}
