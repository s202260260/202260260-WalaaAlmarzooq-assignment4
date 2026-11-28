// Contact form email draft - ChatGPT assisted
const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !message) {
        alert("Please complete all fields.");
        return;
    }

    const subject = encodeURIComponent("Portfolio Contact - " + name);

    const body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        "Message:\n" + message
    );

    window.location.href =
        "mailto:s202260260@kfupm.edu.sa?subject=" +
        subject + "&body=" + body;
});


// Dark / Light Mode
const themeToggle = document.querySelector("#theme-toggle");

// Load the saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

// Change theme when button is clicked
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    if (isDarkMode) {
        themeToggle.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
});


// Project Filtering and Sorting - ChatGPT assisted

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = Array.from(
    document.querySelectorAll("#projects .project-card")
);
const noProjectsMessage = document.querySelector("#no-projects");
const sortSelect = document.querySelector("#sort-projects");

let selectedCategory = "all";
const originalOrder = [...projectCards];

// Apply both filtering and sorting
function updateProjects() {
    const sortedProjects = [...projectCards];

    if (sortSelect.value === "az") {
        sortedProjects.sort((a, b) =>
            a.querySelector("h3").textContent.localeCompare(
                b.querySelector("h3").textContent
            )
        );
    } else if (sortSelect.value === "za") {
        sortedProjects.sort((a, b) =>
            b.querySelector("h3").textContent.localeCompare(
                a.querySelector("h3").textContent
            )
        );
    } else {
        sortedProjects.splice(
            0,
            sortedProjects.length,
            ...originalOrder
        );
    }

    // Change project order
    const cardContainer = projectCards[0]?.parentElement;

    if (cardContainer) {
        sortedProjects.forEach(card => {
            cardContainer.appendChild(card);
        });
    }

    // Filter projects
    let visibleProjects = 0;

    projectCards.forEach(function (card) {
        const matches =
            selectedCategory === "all" ||
            card.dataset.category === selectedCategory;

        card.hidden = !matches;

        if (matches) {
            visibleProjects++;
        }
    });

    noProjectsMessage.hidden = visibleProjects > 0;
}

// Filter button events
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectedCategory = button.dataset.filter;
        updateProjects();
    });
});

// Sort dropdown event
sortSelect.addEventListener("change", updateProjects);

// Initial display
updateProjects();


// GitHub API Integration - ChatGPT assisted

const githubStatus = document.querySelector("#github-status");
const githubProjectList = document.querySelector("#github-project-list");

async function loadGitHubProjects() {
    try {
        githubStatus.textContent = "Loading GitHub projects...";

        const response = await fetch(
            "https://api.github.com/users/s202260260/repos?sort=updated&per_page=10"
        );

        if (!response.ok) {
            throw new Error("Failed to load repositories");
        }

        const repositories = await response.json();

        githubProjectList.replaceChildren();

        if (repositories.length === 0) {
            githubStatus.textContent = "No GitHub projects found.";
            return;
        }

        repositories.forEach(function (repo) {
            const card = document.createElement("div");
            card.className = "github-project-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description available.";

            const link = document.createElement("a");
            link.href = repo.html_url;
            link.textContent = "View on GitHub";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.append(title, description, link);
            githubProjectList.appendChild(card);
        });

        githubStatus.textContent = "";

    } catch (error) {
        console.error("GitHub API error:", error);
        githubStatus.textContent =
            "Unable to load GitHub projects. Please try again later.";
    }
}

loadGitHubProjects();
