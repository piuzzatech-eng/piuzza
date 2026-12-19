  // Mobile navigation

  const menuButton = document.getElementById("menuButton");
  const navLinks = document.getElementById("navLinks");

  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");

    menuButton.textContent = open ? "×" : "☰";
    menuButton.setAttribute("aria-expanded", open);
    menuButton.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );
  });

  // Close navigation after selecting a link

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.textContent = "☰";
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  // Copyright year

  document.getElementById("year").textContent =
    new Date().getFullYear();

  // Scroll reveal

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  document.querySelectorAll(
    ".section-top, .about-layout, .service, .project, .process-item"
  ).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });