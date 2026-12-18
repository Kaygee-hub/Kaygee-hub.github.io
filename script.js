const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function closeMenu() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia("(min-width: 761px)").addEventListener("change", event => {
  if (event.matches) closeMenu();
});

document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = "Portfolio enquiry from " + data.get("sender").trim();
  const body = "Name: " + data.get("sender").trim() +
    "\nEmail: " + data.get("email").trim() + "\n\n" + data.get("message").trim();
  const mailto = "mailto:kgaogeloexcellent10111@gmail.com?subject=" +
    encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  document.querySelector("#form-status").textContent =
    "Your email app should open with the message. You can also email me directly using the link.";
  window.location.href = mailto;
});

document.querySelector("#year").textContent = new Date().getFullYear();
