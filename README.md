# Personal Portfolio – Assignment 4

## Project Description

This project is a personal portfolio web application developed for SWE 363 – Web Engineering at KFUPM.

Assignment 4 represents the final stage of the portfolio development process. It builds on Assignments 1, 2, and 3 by improving code quality, user experience, accessibility, visual design, and interactive functionality.

The main objective is to create a professional portfolio that showcases my technical skills, academic projects, and software engineering knowledge.

## Live Website

[Visit My Personal Portfolio](https://s202260260.github.io/202260260-WalaaAlmarzooq-assignment4/)

The website is publicly deployed using GitHub Pages.

## Features

- Responsive and user-friendly portfolio design
- About Me, Technical Skills, Projects, and Contact sections
- Dark/Light Mode with localStorage
- Project filtering by category
- Project sorting by name (A–Z, Z–A, and default order)
- Interactive project details
- Custom SVG project covers
- GitHub REST API integration using fetch and async/await
- Dynamic display of public GitHub repositories
- Loading, empty state, and error messages
- Contact form with input validation
- Email draft generation
- Clickable email and LinkedIn links
- Keyboard accessibility improvements
- Lazy loading and asynchronous image decoding

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and semantic elements |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive functionality |
| GitHub REST API | Retrieving public repositories |
| localStorage | Saving theme preferences |
| SVG | Lightweight project illustrations |
| Git and GitHub | Version control and repository management |
| GitHub Pages | Website deployment |
| WebStorm | Development environment |

## Project Structure

    ├── index.html
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── script.js
    ├── assets/
    │   └── images/
    │       ├── banking-project.svg
    │       └── orbit-project.svg
    ├── docs/
    │   ├── ai-usage-report.md
    │   └── technical-documentation.md
    ├── README.md
    └── .gitignore

## Setup Instructions

### Prerequisites

- A modern web browser
- Git (optional, for cloning the repository)
- A code editor such as WebStorm (optional)
- An internet connection for GitHub API functionality

### Option 1: Run the Live Website

Open the live website using the link provided above. No installation is required.

### Option 2: Run Locally

1. Clone the repository using:

       git clone https://github.com/s202260260/202260260-WalaaAlmarzooq-assignment4.git

2. Navigate to the project directory:

       cd 202260260-WalaaAlmarzooq-assignment4

3. Open the project folder in WebStorm or another code editor.

4. Open `index.html` in a web browser.

5. Ensure that an internet connection is available to load GitHub repositories.

No additional dependencies or package installations are required.

## User Guide

### Navigation

Use the navigation bar to move between the About, Skills, Projects, and Contact sections.

### Dark and Light Mode

Click the theme button to switch between dark and light modes. The selected preference is saved and restored when the page is reopened.

### Project Filtering

Select All, Software, or Machine Learning to display projects belonging to the selected category.

### Project Sorting

Use the sorting dropdown to arrange projects alphabetically or restore their original order.

### Interactive Project Details

Click View Project Details to expand information about a project's objectives, technologies, and key concepts. Click it again to collapse the information.

### GitHub Projects

The website automatically retrieves public repositories from GitHub. Click View on GitHub to explore an individual repository.

### Contact Form

Enter your name, email address, and message, then click Open Email Draft.

The website validates the input and prepares an email draft in the user's configured email application. The user must manually send the email.

Alternatively, use the direct email or LinkedIn links.

## Advanced Functionality

### API Integration

The website uses the GitHub REST API to retrieve public repositories dynamically through JavaScript fetch() and async/await.

Loading, empty state, and error messages provide appropriate feedback to users.

### Filtering and Sorting

Project filtering and sorting work together without requiring a page reload. JavaScript updates the displayed projects based on the user's selections.

### State Management

Browser localStorage is used to preserve the selected theme across page reloads.

### Innovation

Interactive project details allow visitors to explore additional technical information without navigating away from the portfolio.

This feature uses the native HTML details and summary elements, providing a lightweight and keyboard-accessible interaction without additional JavaScript.

### Performance Optimization

The website uses lightweight SVG images, lazy loading, asynchronous image decoding, and a limited number of external dependencies.

Unnecessary debugging statements and unused variables were removed to improve code maintainability.

## Improvements from Assignment 3

- Corrected project image HTML markup.
- Fixed email and LinkedIn contact links.
- Improved code indentation and formatting.
- Removed unnecessary debugging statements and unused variables.
- Added a Technical Skills section.
- Introduced interactive project details.
- Improved sorting controls and visual consistency.
- Added keyboard focus indicators.
- Replaced basic placeholder images with custom SVG covers.
- Improved contact form functionality.
- Deployed the website using GitHub Pages.

## Limitations

- GitHub projects require an internet connection.
- GitHub API requests may be subject to rate limits.
- The contact form requires a configured email application and does not send messages automatically.
- The website does not currently include a backend or database.
- Project covers are illustrative graphics rather than actual application screenshots.

## Future Improvements

- Integrate a backend contact service.
- Add more academic and personal projects.
- Include downloadable résumé functionality.
- Add more detailed project case studies.
- Continue improving accessibility and performance.

## AI Usage

ChatGPT (GPT-6.2) was used to support debugging, code quality improvements, UI design, interactive feature development, technical explanations, testing guidance, and documentation.

AI-assisted changes are credited in relevant Git commit messages.

See [AI Usage Report](docs/ai-usage-report.md) for the detailed usage log, responsible use discussion, and AI declaration.

## Technical Documentation

See [Technical Documentation](docs/technical-documentation.md) for implementation details, architecture, and testing information.

## Author

**Walaa Almarzooq**

Student ID: 202260260

SWE 363 – Web Engineering

King Fahd University of Petroleum and Minerals (KFUPM)

[LinkedIn Profile](https://www.linkedin.com/in/walaa-almarzooq-5425582a6/)