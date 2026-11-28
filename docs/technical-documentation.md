# Technical Documentation – Assignment 4

## 1. Project Overview

This project is a personal portfolio web application developed for SWE 363 – Web Engineering at KFUPM.

Assignment 4 represents the final stage of the portfolio development process. It builds on the previous assignments by improving functionality, code quality, accessibility, visual design, and user experience.

The website includes five main sections:

- About Me
- Technical Skills
- Projects
- My GitHub Projects
- Contact Me

The application is publicly deployed using GitHub Pages.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure and website content |
| CSS3 | Styling, responsive design, and accessibility |
| JavaScript | Event handling, dynamic content, filtering, and sorting |
| GitHub REST API | Retrieving public repository information |
| localStorage | Saving user theme preferences |
| SVG | Lightweight project cover illustrations |
| Git and GitHub | Version control and repository management |
| GitHub Pages | Public website deployment |
| WebStorm | Development environment |

## 3. Project Structure

    202260260-WalaaAlmarzooq-assignment4/
    ├── assets/
    │   └── images/
    │       ├── banking-project.svg
    │       └── orbit-project.svg
    ├── css/
    │   └── styles.css
    ├── docs/
    │   ├── ai-usage-report.md
    │   └── technical-documentation.md
    ├── js/
    │   └── script.js
    ├── index.html
    ├── README.md
    └── .gitignore

## 4. System Architecture

The application follows a client-side architecture. HTML defines the website structure, CSS controls its appearance, and JavaScript manages interactive functionality.

    User
      |
    Web Browser
      |
      +-- HTML: Structure and content
      |
      +-- CSS: Design and responsive layout
      |
      +-- JavaScript: Application logic
            |
            +-- GitHub REST API
            +-- Browser localStorage
            +-- Email application

The application does not require a backend server or database.

GitHub Pages hosts the static website files, while external repository information is retrieved directly from the GitHub API.

## 5. API Integration

The website connects to the GitHub REST API to retrieve public repositories.

**API Endpoint:**

`https://api.github.com/users/s202260260/repos?sort=updated&per_page=10`

**HTTP Method:** GET

The integration uses `fetch()` and `async/await`.

The process works as follows:

1. Display a loading message.
2. Send an HTTP request to the GitHub API.
3. Check whether the response is successful.
4. Convert the JSON response into JavaScript data.
5. Dynamically create repository cards.
6. Display repository names, descriptions, and links.

The implementation handles unsuccessful HTTP responses using a try/catch structure.

If the request fails, the website displays a helpful error message instead of interrupting the remaining functionality.

If a repository has no description, the website displays a default message.

## 6. Complex Logic – Filtering and Sorting

The Projects section supports filtering and sorting.

**Filtering options:**

- All projects
- Software projects
- Machine Learning projects

**Sorting options:**

- Default Order
- Name: A to Z
- Name: Z to A

JavaScript uses `data-category` attributes to identify project categories.

The `updateProjects()` function combines filtering and sorting. It uses the project heading text and `localeCompare()` to sort projects alphabetically.

The function then hides cards that do not match the selected category.

The original project order is preserved in an array, allowing users to restore the default order.

Both features work together without reloading the page.

## 7. State Management

The website uses browser `localStorage` to save the selected theme.

When the user clicks the theme button, JavaScript adds or removes the `.dark-mode` CSS class.

The selected preference is saved using `localStorage.setItem()` and retrieved using `localStorage.getItem()`.

This allows the application to restore the selected theme after a page refresh.

The selected project category is also managed through a JavaScript variable during the current session.

## 8. Innovation – Interactive Project Details

Assignment 4 introduces an interactive project details feature.

Visitors can expand or collapse additional information about each project, including:

- Project objectives
- Technologies used
- Key technical concepts

The feature uses the native HTML `<details>` and `<summary>` elements.

This solution was selected because it provides interactive functionality without requiring additional JavaScript or external libraries.

It also supports keyboard interaction and allows the website to present additional information without making the main project cards unnecessarily crowded.

AI assistance was used to explore and develop this lightweight solution.

## 9. Technical Skills Section

A Technical Skills section was added to showcase the author's programming and software engineering skills.

CSS Flexbox is used to organize the skills into a responsive layout.

The skill items automatically wrap when the available screen width is limited.

The section also supports both dark and light modes.

## 10. Contact Form Implementation

The contact form was improved in Assignment 4.

In the previous version, the form displayed a confirmation message without actually sending an email.

The updated implementation:

1. Reads the user's name, email address, and message.
2. Removes unnecessary whitespace using `trim()`.
3. Checks whether the required fields contain valid input.
4. Generates an email subject and message body.
5. Encodes the email content using `encodeURIComponent()`.
6. Opens the user's configured email application through a `mailto:` link.

The user must manually send the generated email.

This solution provides a practical communication method while maintaining the application's client-side architecture.

Direct email and LinkedIn links are also available.

## 11. Performance Optimization

The website includes the following performance improvements:

- Lightweight SVG project covers.
- Lazy loading for project images using `loading="lazy"`.
- Asynchronous image decoding using `decoding="async"`.
- Deferred JavaScript execution using the `defer` attribute.
- Removal of unnecessary debugging statements.
- Removal of unused JavaScript variables.
- Native HTML elements for interactive project details.
- No additional frameworks or external UI libraries.

The original gray project placeholders were replaced with custom SVG illustrations representing the Banking Management System and Orbit Classification System.

These improvements are intended to maintain efficient loading while improving the website's visual quality.

## 12. Error Handling and User Feedback

The website provides feedback through:

- A loading message during GitHub API requests.
- An error message when repository data cannot be retrieved.
- A message when no repositories are available.
- A default message for missing repository descriptions.
- A message when no portfolio projects match the selected category.
- HTML5 contact form validation.
- JavaScript validation for empty or whitespace-only input.

The application retains its main portfolio content independently of the GitHub API results.

## 13. Responsive Design and Accessibility

The website uses CSS Flexbox, Grid, and media queries to support different screen sizes.

Responsive design includes:

- Navigation elements that wrap on smaller screens.
- Flexible project images.
- Responsive GitHub repository cards.
- Wrapping project filter buttons.
- Responsive skill items.
- Flexible contact form controls.

Accessibility improvements include:

- Alternative text for project images.
- Semantic HTML elements.
- Associated form labels.
- Keyboard-accessible project details.
- Visible keyboard focus indicators.
- Status messages using the `role="status"` attribute.
- Dark and light display options.

## 14. Code Quality Improvements

Several improvements were introduced to address maintainability and code consistency:

- Standardized indentation and formatting.
- Corrected duplicated image markup.
- Removed unused JavaScript variables.
- Removed unnecessary console.log statements.
- Retained console.error statements for API debugging.
- Used descriptive variable and function names.
- Added comments for important AI-assisted changes.
- Maintained separate HTML, CSS, and JavaScript files.
- Used `.gitignore` to exclude development settings and AI evidence files.

WebStorm's code formatting functionality was used to support consistent formatting.

These improvements address the formatting feedback received in Assignment 2.

## 15. Testing and Quality Assurance

### 15.1 Baseline Testing

Before developing Assignment 4, the previous portfolio version was reviewed and tested to identify existing problems and ensure that working functionality was preserved.

| Feature | Baseline Result |
|---|---|
| Project filtering | Passed |
| Project sorting | Passed |
| Dark and light modes | Passed |
| Theme persistence | Passed |
| Contact form validation | Passed |
| GitHub repository loading | Passed |
| GitHub repository links | Passed |
| Internal navigation | Passed |
| Email link | Failed |
| LinkedIn link | Failed |
| Responsive layout | Passed in device simulation |
| API recovery after reconnecting | Passed |
| Console errors | No unexpected errors observed in the inspected tests |
| API failure handling | Not independently verified |

### 15.2 Identified Issues and Improvements

| ID | Identified Issue | Solution |
|---|---|---|
| BUG-01 | Duplicate alternative text displayed below project images | Corrected HTML image markup |
| BUG-02 | Email address was not clickable | Added a mailto link |
| BUG-03 | LinkedIn address was not clickable | Added a link to the correct LinkedIn profile |
| IMP-01 | Inconsistent indentation and formatting | Reformatted source files |
| IMP-02 | Unnecessary debugging statements | Removed console.log statements |
| IMP-03 | Unused JavaScript variable | Removed the unused variable |
| IMP-04 | Contact form displayed misleading confirmation | Implemented email draft generation |
| IMP-05 | Basic project placeholder images | Introduced custom SVG covers |
| IMP-06 | Limited project information | Added interactive project details |
| IMP-07 | Missing technical skills section | Added a responsive skills section |

### 15.3 Final Testing

The following checks are used to verify the final version before submission.

| Test | Expected Result |
|---|---|
| Navigation | All internal links work correctly |
| Filtering | Only projects in the selected category appear |
| Sorting | Projects appear in the selected order |
| Theme switching | The website switches between dark and light modes |
| Theme persistence | The selected theme remains after refreshing |
| Interactive details | Project information expands and collapses |
| GitHub API | Public repositories load correctly |
| API failure | A helpful error message appears |
| Contact validation | Invalid or empty input is rejected |
| Email draft | A draft opens in a configured email application |
| External links | Contact and GitHub links work correctly |
| Responsive design | Content adapts to different screen sizes |
| Console | No unexpected JavaScript errors |
| Deployment | The public website opens successfully |

Final performance measurements and cross-browser results should be recorded after completing the corresponding tests.

## 16. Deployment

The application is deployed using GitHub Pages.

Deployment configuration:

- Repository visibility: Public
- Deployment source: Deploy from a branch
- Branch: main
- Directory: / (root)
- HTTPS: Enabled

**Live Website:**

https://s202260260.github.io/202260260-WalaaAlmarzooq-assignment4/

The published website was opened successfully after deployment.

Future changes can be deployed by committing and pushing updates to the main branch.

## 17. Technical Challenges and Solutions

| Challenge | Solution |
|---|---|
| Preserving previous functionality | Conducted baseline testing before introducing changes |
| Incorrect image markup | Reviewed and corrected the HTML elements |
| Code formatting inconsistencies | Applied consistent formatting using WebStorm |
| Contact form without a backend | Implemented email draft generation |
| Presenting additional project information | Used native HTML details and summary elements |
| Visual quality and image size | Created lightweight SVG project covers |
| Public website availability | Used GitHub Pages for deployment |

## 18. Limitations

- GitHub API integration requires an internet connection.
- Public API requests may be affected by rate limits.
- The contact form requires a configured email application.
- Emails are not sent automatically.
- The application does not include a backend server or database.
- Project filtering and sorting operate on locally defined portfolio projects.
- Project cover images are illustrations rather than actual application screenshots.
- Full offline functionality is not implemented.

## 19. Future Improvements

Possible future improvements include:

- Integrating a backend email service.
- Adding more academic and professional projects.
- Providing downloadable résumé functionality.
- Adding detailed project case studies.
- Further improving accessibility.
- Expanding automated testing.

## 20. Conclusion

Assignment 4 combines the functionality developed throughout the previous assignments with improvements in code quality, usability, accessibility, and visual presentation.

The project demonstrates HTML, CSS, JavaScript, external API integration, client-side state management, responsive design, version control, and public deployment.

The final portfolio provides a foundation for presenting academic projects, technical skills, and future professional achievements.

## 21. AI Assistance

ChatGPT (GPT-6.2) was used to support technical review, debugging, code improvements, feature development, testing guidance, and documentation.

Detailed information about AI usage, modifications, verification, and responsible use is provided in `ai-usage-report.md`.