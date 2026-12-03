 document.addEventListener("DOMContentLoaded", () => {
    const toggler = document.getElementById("custom-toggler");
    const themeToggle = document.getElementById("theme-toggle");

    if (themeToggle) {
      const savedTheme = localStorage.getItem("portfolio-theme");
      const isDarkMode = savedTheme === "dark";
      const themeIcon = themeToggle.querySelector("i");
      const themeLabel = themeToggle.querySelector("span");

      document.body.classList.toggle("dark-mode", isDarkMode);
      themeToggle.setAttribute("aria-pressed", String(isDarkMode));
      themeIcon.className = `fa-solid ${isDarkMode ? "fa-sun" : "fa-moon"} me-1`;
      themeLabel.textContent = isDarkMode ? "Mode Terang" : "Mode Gelap";

      themeToggle.addEventListener("click", () => {
        const enableDarkMode = !document.body.classList.contains("dark-mode");
        document.body.classList.toggle("dark-mode", enableDarkMode);
        localStorage.setItem("portfolio-theme", enableDarkMode ? "dark" : "light");
        themeToggle.setAttribute("aria-pressed", String(enableDarkMode));
        themeIcon.className = `fa-solid ${enableDarkMode ? "fa-sun" : "fa-moon"} me-1`;
        themeLabel.textContent = enableDarkMode ? "Mode Terang" : "Mode Gelap";
      });
    }

    toggler.addEventListener("click", () => {
      toggler.classList.add("animate");
      setTimeout(() => {
        toggler.classList.toggle("open");
        toggler.classList.remove("animate");
      }, 400);
    });

    let text = window.innerWidth < 576
      ? "Halo, saya\nIvandi Lukito Saputro"
      : "Halo, saya Ivandi Lukito Saputro";
    const element = document.getElementById("typed-text");
    let index = 0;
    let forward = true;

    function typeEffect() {
      if (forward) {
        if (index <= text.length) {
          element.textContent = text.slice(0, index++);
        } else {
          forward = false;
          setTimeout(typeEffect, 2000);
          return;
        }
      } else {
        if (index >= 0) {
          element.textContent = text.slice(0, index--);
        } else {
          forward = true;
        }
      }
      setTimeout(typeEffect, 100);
    }

    typeEffect();
    window.addEventListener("resize", () => {
      const newText =
        window.innerWidth < 576
          ? "Halo, saya\nIvandi Lukito Saputro"
          : "Halo, saya Ivandi Lukito Saputro";
      if (newText !== text) {
        text = newText;
        index = 0;
        forward = true;
      }
    });
  });
  
  // Animasi ketikan bergantian di section About Me
  const words = ["Front-end Web Developer", "Responsive Design", "Database Administrator", "Data Analyst", "Data Scientist"];
    let i = 0;
    let j = 0;
    let currentWord = '';
    let isDeleting = false;
    const speed = 150;

    function typeEffect() {
      const element = document.getElementById('typing-text');
      if (i < words.length) {
        if (!isDeleting && j <= words[i].length) {
          currentWord = words[i].substring(0, j++);
          element.textContent = currentWord;
        }

        if (isDeleting && j >= 0) {
          currentWord = words[i].substring(0, j--);
          element.textContent = currentWord;
        }

        if (!isDeleting && j === words[i].length + 1) {
          isDeleting = true;
          setTimeout(typeEffect, 1000);
          return;
        }

        if (isDeleting && j === 0) {
          isDeleting = false;
          i = (i + 1) % words.length;
        }
      }
      setTimeout(typeEffect, speed);
    }

    document.addEventListener("DOMContentLoaded", typeEffect);