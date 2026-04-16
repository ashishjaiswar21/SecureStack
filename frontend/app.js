// ---------- Configuration ----------
const API_BASE = 'http://localhost:8000/api/v1';

// ---------- State ----------
let currentToken = localStorage.getItem('token') || null;

// ---------- DOM Elements ----------
const authBar = document.getElementById('authBar');
const authForms = document.getElementById('authForms');
const tasksPanel = document.getElementById('tasksPanel');
const loggedUserSpan = document.getElementById('loggedUser');
const roleBadge = document.getElementById('roleBadge');
const messageArea = document.getElementById('messageArea');
const tasksBody = document.getElementById('tasksBody');

// Forms
const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const taskForm = document.getElementById('taskForm');
const logoutBtn = document.getElementById('logoutBtn');

// ---------- Helper Functions ----------
function showMessage(text, type = 'success') {
  messageArea.innerHTML = `<div class="message message-${type}">${text}</div>`;
  setTimeout(() => messageArea.innerHTML = '', 4000);
}

function setAuthToken(token) {
  currentToken = token;
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
}

function decodeToken(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

function updateUI() {
  const token = currentToken;
  if (token) {
    // Logged in
    authForms.style.display = 'none';
    tasksPanel.style.display = 'block';
    authBar.style.display = 'flex';

    const payload = decodeToken(token);
    if (payload) {
      loggedUserSpan.textContent = payload.sub || 'user';
      roleBadge.textContent = payload.role || 'user';
    }
    loadTasks();
  } else {
    // Logged out
    authForms.style.display = 'grid';
    tasksPanel.style.display = 'none';
    authBar.style.display = 'none';
  }
}

async function apiRequest(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (currentToken) {
    headers['Authorization'] = `Bearer ${currentToken}`;
  }
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || 'Request failed');
  }
  return data;
}

// ---------- Auth ----------
async function handleRegister(e) {
  e.preventDefault();
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value.trim();
  const role = document.getElementById('regRole').value;

  try {
    await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, password, role }),
    });
    showMessage('Registration successful! Please log in.', 'success');
    registerForm.reset();
    // Switch to login view (simple: just show forms, user can click)
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  const formData = new URLSearchParams();
  formData.append('username', username);
  formData.append('password', password);

  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData,
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || 'Login failed');
    }
    setAuthToken(data.access_token);
    updateUI();
    loginForm.reset();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

function handleLogout() {
  setAuthToken(null);
  updateUI();
}

// ---------- Tasks ----------
async function loadTasks() {
  if (!currentToken) return;
  tasksBody.innerHTML = `<tr class="loading-row"><td colspan="5" class="loading-cell">Loading tasks...</td></tr>`;
  try {
    const tasks = await apiRequest('/tasks/');
    renderTasks(tasks);
  } catch (err) {
    tasksBody.innerHTML = `<tr><td colspan="5" class="loading-cell" style="color: var(--danger);">Failed to load tasks: ${err.message}</td></tr>`;
  }
}

function renderTasks(tasks) {
  if (tasks.length === 0) {
    tasksBody.innerHTML = `<tr><td colspan="5" class="loading-cell">No tasks yet. Create one above!</td></tr>`;
    return;
  }
  tasksBody.innerHTML = tasks.map(task => `
    <tr>
      <td>${task.id}</td>
      <td><strong>${escapeHtml(task.title)}</strong></td>
      <td>${escapeHtml(task.description || '—')}</td>
      <td>
        <span class="status-badge ${task.completed ? 'status-done' : 'status-pending'}">
          ${task.completed ? '✓ Done' : '○ Pending'}
        </span>
      </td>
      <td>
        <button class="btn-sm" onclick="toggleTask(${task.id}, ${task.completed})" style="margin-right: 0.5rem;">
          ${task.completed ? '↩ Undo' : '✓ Complete'}
        </button>
        <button class="btn-danger btn-sm" onclick="deleteTask(${task.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

async function handleCreateTask(e) {
  e.preventDefault();
  const title = document.getElementById('taskTitle').value.trim();
  const description = document.getElementById('taskDesc').value.trim();
  if (!title) {
    showMessage('Title is required', 'error');
    return;
  }
  try {
    await apiRequest('/tasks/', {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    });
    showMessage('Task created!', 'success');
    taskForm.reset();
    loadTasks();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function toggleTask(id, currentCompleted) {
  try {
    await apiRequest(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ completed: !currentCompleted }),
    });
    loadTasks();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

async function deleteTask(id) {
  if (!confirm('Are you sure you want to delete this task?')) return;
  try {
    await apiRequest(`/tasks/${id}`, { method: 'DELETE' });
    showMessage('Task deleted', 'success');
    loadTasks();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

// Make toggle/delete available globally for inline onclick
window.toggleTask = toggleTask;
window.deleteTask = deleteTask;

// ---------- Event Listeners & Initialization ----------
registerForm.addEventListener('submit', handleRegister);
loginForm.addEventListener('submit', handleLogin);
taskForm.addEventListener('submit', handleCreateTask);
logoutBtn.addEventListener('click', handleLogout);

// Simple toggle between register/login cards (optional)
document.getElementById('showLoginLink').addEventListener('click', (e) => {
  e.preventDefault();
  // Just scroll to login
});
document.getElementById('showRegisterLink').addEventListener('click', (e) => {
  e.preventDefault();
});

// Initialize UI
updateUI();