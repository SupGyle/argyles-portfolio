const cards = document.querySelectorAll(
    ".bento-card, .project, .why-list div, .profile-card, .floating-card"
  );
  
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
  
      card.style.setProperty("--x", `${x}px`);
      card.style.setProperty("--y", `${y}px`);
    });
  });
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );
  
  document
    .querySelectorAll("section, .bento-card, .project, .why-card, .why-list div")
    .forEach((el) => {
      el.classList.add("hide");
      observer.observe(el);
    });
  
  const style = document.createElement("style");
  
  style.innerHTML = `
    .hide {
      opacity: 0;
      transform: translateY(34px);
      transition: 0.8s ease;
    }
  
    .show {
      opacity: 1;
      transform: translateY(0);
    }
  
    .bento-card,
    .project,
    .why-list div,
    .profile-card,
    .floating-card {
      position: relative;
    }
  
    .bento-card::after,
    .project::after,
    .why-list div::after,
    .profile-card::after,
    .floating-card::after {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(
        500px circle at var(--x) var(--y),
        rgba(245, 180, 27, 0.14),
        transparent 40%
      );
      opacity: 0;
      transition: opacity 0.25s ease;
      pointer-events: none;
    }
  
    .bento-card:hover::after,
    .project:hover::after,
    .why-list div:hover::after,
    .profile-card:hover::after,
    .floating-card:hover::after {
      opacity: 1;
    }
  `;
  
  document.head.appendChild(style);


  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

// Click toggle
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");

  if (!themeToggle) return;

  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙 Dark Mode";
  } else {
    document.body.classList.remove("light-mode");
    themeToggle.textContent = "☀️ Light Mode";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
      localStorage.setItem("theme", "light");
      themeToggle.textContent = "🌙 Dark Mode";
    } else {
      localStorage.setItem("theme", "dark");
      themeToggle.textContent = "☀️ Light Mode";
    }
  });
});