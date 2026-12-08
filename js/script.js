document.addEventListener("DOMContentLoaded", () => {
  // 1. Light / Dark Theme Toggle
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-bs-theme", theme);
    if (themeToggle) {
      themeToggle.innerHTML = theme === "dark"
        ? '<i class="bi bi-sun"></i>'
        : '<i class="bi bi-moon-stars"></i>';
    }
  }

  if (savedTheme) {
    applyTheme(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = htmlEl.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("portfolio-theme", nextTheme);
      applyTheme(nextTheme);
    });
  }

  // 2. Time-based Greeting on Home Page
  const greetingEl = document.getElementById("greeting");
  if (greetingEl) {
    const hour = new Date().getHours();
    if (hour < 12) {
      greetingEl.textContent = "Good morning, and welcome!";
    } else if (hour < 18) {
      greetingEl.textContent = "Good afternoon, and welcome!";
    } else {
      greetingEl.textContent = "Good evening, and welcome!";
    }
  }

  // 3. Interactive Skill Badges on Skills Page
  const skillBadges = document.querySelectorAll(".skill-badge[data-skill]");
  const skillDetailText = document.getElementById("skillDetailText");
  if (skillBadges.length && skillDetailText) {
    skillBadges.forEach(badge => {
      badge.addEventListener("click", () => {
        skillBadges.forEach(b => b.classList.remove("active"));
        badge.classList.add("active");
        skillDetailText.textContent = badge.getAttribute("data-skill");
      });
    });
  }

  // 4. Back-to-Top Button
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.hidden = window.scrollY < 240;
    });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 5. Projects Page: Fetch & Render from data/projects.json
  const projectsContainer = document.getElementById("projectsContainer");
  if (projectsContainer) {
    let allProjects = [];

    function renderProjects(projects) {
      if (!projects.length) {
        projectsContainer.innerHTML = '<div class="col-12"><p class="text-muted">No projects found in this category.</p></div>';
        return;
      }

      projectsContainer.innerHTML = projects.map(project => `
        <div class="col-md-6">
          <div class="card h-100 exp-card">
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h2 class="h5 mb-0"><i class="bi ${project.icon} project-icon me-2"></i>${project.title}</h2>
                <span class="exp-date">${project.date}</span>
              </div>
              <p class="exp-org">${project.category}</p>
              <p>${project.summary}</p>
              <div class="mb-3">
                ${project.technologies.map(tech => `<span class="badge skill-badge">${tech}</span>`).join("")}
              </div>
              <div class="mt-auto d-flex gap-2">
                <a href="${project.linkUrl}" class="btn btn-sm btn-accent"${project.linkUrl.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>
                  <i class="bi ${project.linkIcon} me-1"></i>${project.linkText}
                </a>
              </div>
            </div>
          </div>
        </div>
      `).join("");
    }

    fetch("data/projects.json")
      .then(response => {
        if (!response.ok) throw new Error("Could not load data/projects.json");
        return response.json();
      })
      .then(data => {
        allProjects = data;
        renderProjects(allProjects);
      })
      .catch(err => {
        projectsContainer.innerHTML = `<div class="col-12"><div class="alert alert-danger">Unable to load projects: ${err.message}</div></div>`;
      });

    const filterButtons = document.querySelectorAll("#projectFilters button");
    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        filterButtons.forEach(b => {
          b.classList.remove("btn-accent", "active");
          b.classList.add("btn-outline-ink");
        });
        btn.classList.remove("btn-outline-ink");
        btn.classList.add("btn-accent", "active");

        const selected = btn.getAttribute("data-filter");
        const filtered = selected === "all"
          ? allProjects
          : allProjects.filter(p => p.filter === selected);
        renderProjects(filtered);
      });
    });
  }
});
