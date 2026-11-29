const header = document.querySelector(".site-header");
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

function closeMenu() {
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
  navMenu.classList.remove("open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  navMenu.classList.toggle("open", !isOpen);
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 8);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const navLinks = document.querySelectorAll('.nav-menu > a:not(.nav-cta)');

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) sectionObserver.observe(section);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

const email = "phidagencytechnologies@gmail.com";
const emailLink = document.getElementById("email-link");
const emailText = document.getElementById("email-text");

emailLink.href = "mailto:" + email;
emailText.textContent = email;

document.querySelectorAll(".footer-email").forEach((link) => {
  link.href = "mailto:" + email;
  link.textContent = email;
});

const copyButton = document.getElementById("copy-email");

copyButton.addEventListener("click", async () => {
  let copied = false;

  try {
    await navigator.clipboard.writeText(email);
    copied = true;
  } catch {
    const field = document.createElement("textarea");
    field.value = email;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    field.remove();
  }

  const original = copyButton.innerHTML;
  copyButton.innerHTML = copied
    ? '<i class="fas fa-check" aria-hidden="true"></i> Copied!'
    : '<i class="fas fa-xmark" aria-hidden="true"></i> Copy failed';

  setTimeout(() => {
    copyButton.innerHTML = original;
  }, 2000);
});

document.querySelectorAll("[data-placeholder]").forEach((link) => {
  link.title = link.getAttribute("aria-label") || "Add your link in index.html";
  link.addEventListener("click", (event) => event.preventDefault());
});
