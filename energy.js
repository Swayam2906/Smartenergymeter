// energy.js
// Simple in-browser "database" for demo. Use proper backend in production!
let users = {};

function showSignup() {
  document.getElementById('signup-page').style.display = 'block';
  document.getElementById('login-page').style.display = 'none';
}

function showLogin() {
  document.getElementById('signup-page').style.display = 'none';
  document.getElementById('login-page').style.display = 'block';
}

function signup(e) {
  e.preventDefault();
  let uname = document.getElementById('signup-username').value.trim();
  let email = document.getElementById('signup-email').value.trim();
  let password = document.getElementById('signup-password').value;
  if (uname.length < 3) return alert("Username too short.");
  if (!email.includes("@")) return alert("Email invalid.");
  if (password.length < 5) return alert("Password must be at least 5 chars.");
  users[uname] = {email, password};
  users[email] = {email, password}; // allow login by email
  alert("Signup successful! Now login.");
  showLogin();
}

function login(e) {
  e.preventDefault();
  let uname = document.getElementById('login-username').value.trim();
  let password = document.getElementById('login-password').value;
  if (users[uname] && users[uname].password === password) {
    document.getElementById('nav-links').style.display = 'flex';
    document.getElementById('auth-pages').style.display = 'none';
    showPage('dashboard');
  } else {
    alert("Login failed. Incorrect username/email or password.");
  }
}

function logout() {
  document.getElementById('nav-links').style.display = 'none';
  document.getElementById('auth-pages').style.display = '';
  document.getElementById('dashboard-page').style.display = 'none';
  document.getElementById('database-page').style.display = 'none';
  document.getElementById('about-page').style.display = 'none';
  showLogin();
}

function showPage(page) {
  document.getElementById('dashboard-page').style.display = 'none';
  document.getElementById('database-page').style.display = 'none';
  document.getElementById('about-page').style.display = 'none';
  if (page === 'dashboard') document.getElementById('dashboard-page').style.display = '';
  if (page === 'database') document.getElementById('database-page').style.display = '';
  if (page === 'about') document.getElementById('about-page').style.display = '';
}

function calculateBill(e) {
  e.preventDefault();
  let V = parseFloat(document.getElementById('bill-voltage').value);
  let I = parseFloat(document.getElementById('bill-current').value);
  let H = parseFloat(document.getElementById('bill-hours').value);
  if (isNaN(V) || isNaN(I) || isNaN(H) || V <= 0 || I <= 0 || H <= 0) {
    document.getElementById('bill-result').textContent = "Enter valid values!";
    return false;
  }
  let energy = ((V * I * H)/1000).toFixed(2); // kWh
  document.getElementById('bill-result').innerHTML =
    `<div class="card"><h4>Total Energy (kWh): ${energy}</h4>
    <button class="action-btn" onclick="alert('Bill Paid!')">Pay Now</button></div>`;
  return false;
}

// Theme toggle logic
function toggleTheme() {
  let isDark = document.body.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.body.setAttribute('data-theme', 'light');
    document.getElementById('theme-icon').textContent = '🌙';
  } else {
    document.body.setAttribute('data-theme', 'dark');
    document.getElementById('theme-icon').textContent = '🌞';
  }
}

window.onload = function() {
  document.body.setAttribute('data-theme', 'light');
  showLogin();
};

