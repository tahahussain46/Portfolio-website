// Shortcut to get an element by its id
const $ = (id) => document.getElementById(id);

// Hamburger menu: add or remove the "open" class
function setMenu(open) {
  $("menu").classList.toggle("open", open);
  $("menu-btn").setAttribute("aria-expanded", open);
}
$("menu-btn").addEventListener("click", () => setMenu(!$("menu").classList.contains("open")));
// Close the menu after a link is tapped
$("menu").addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });

// Dark/light toggle, remembered with localStorage
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("theme-btn").textContent = theme === "dark" ? "Light mode" : "Dark mode";
}
let saved = "light";
try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
setTheme(saved);
$("theme-btn").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Contact form validation
$("form").addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page from reloading
  const name = $("name").value.trim();
  const email = $("email").value.trim();
  const message = $("message").value.trim();

  const errors = {
    name: name ? "" : "Enter your name.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter an email like name@example.com.",
    message: message.length >= 10 ? "" : "Write at least 10 characters.",
  };
  // Show each error under its field
  for (const field in errors) $(field + "-error").textContent = errors[field];
  if (Object.values(errors).some(Boolean)) return;

  // No server, so open the visitor's email app. Change the address below.
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  location.href = `mailto:you@example.com?subject=Portfolio message&body=${body}`;
  $("status").textContent = "Press send in your email app to finish.";
});

// Current year in the footer
$("year").textContent = new Date().getFullYear();
