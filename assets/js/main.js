document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  const navLinks = [...document.querySelectorAll(".navbar-nav .nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];

  const updateNav = () => {
    nav.classList.toggle("scrolled", window.scrollY > 20);
    let current = "home";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.querySelector(".navbar-collapse");
      if (menu.classList.contains("show")) bootstrap.Collapse.getInstance(menu)?.hide();
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      [...form.querySelectorAll(":invalid")].forEach((field) => field.classList.add("is-invalid"));
      return;
    }

    const data = new FormData(form);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );
    document.getElementById("formStatus").textContent = "Opening your email app...";
    window.location.href = `mailto:sultan@example.com?subject=${subject}&body=${body}`;
  });
});
