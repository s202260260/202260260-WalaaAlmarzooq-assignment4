# AI Usage Report – Assignment 4

**Student Name:** Walaa Almarzooq  
**Student ID:** 202260260  
**Course:** SWE 363 – Web Engineering  
**Project:** Personal Portfolio – Assignment 4

## 1. Tools Used & Use Cases

I used ChatGPT (GPT-6.2) as a development and learning assistant while completing the final version of my personal portfolio website.

ChatGPT assisted me with:

- Understanding the assignment requirements and grading rubric.
- Reviewing and testing functionality inherited from Assignment 3.
- Creating a separate GitHub repository for Assignment 4.
- Configuring the `.gitignore` file.
- Identifying and correcting HTML errors.
- Improving code indentation and formatting.
- Removing unused variables and unnecessary debugging statements.
- Improving contact links and contact form functionality.
- Adding a Technical Skills section.
- Developing interactive project details.
- Improving CSS styling and keyboard accessibility.
- Designing custom SVG project covers.
- Reviewing GitHub API integration and error handling.
- Deploying the website using GitHub Pages.
- Preparing the README, technical documentation, and AI usage report.

## 2. Benefits & Challenges

ChatGPT helped me organize the assignment into manageable steps and identify improvements based on the grading rubric.

One challenge was preserving the functionality developed in previous assignments. Before making changes, I tested the existing filtering, sorting, theme switching, contact form validation, GitHub API integration, and responsive design.

Another challenge was correcting code formatting inconsistencies identified in my Assignment 2 feedback. ChatGPT explained the importance of consistent indentation and guided me in using WebStorm's formatting functionality.

The previous contact form displayed a confirmation message without actually sending an email. ChatGPT suggested using a `mailto:` link to generate an email draft without introducing a backend server.

I also faced a challenge when testing GitHub API error handling. Enabling offline mode prevented the entire local website from loading rather than blocking only the API request. This demonstrated the importance of isolating individual components during testing.

Another limitation was that AI-generated suggestions sometimes involved replacing larger sections of existing code. I preferred targeted additions and modifications to preserve my previous implementation and avoid unnecessary changes.

## 3. Learning Outcomes

Through this assignment, I improved my understanding of:

- Reviewing and testing existing software before introducing changes.
- Identifying incorrect HTML markup.
- Using alternative text for image accessibility.
- Applying consistent code formatting.
- Recognizing unnecessary debugging statements and unused variables.
- Using `mailto:` links for email communication.
- Using `encodeURIComponent()` to encode email content.
- Implementing interactive content using HTML `details` and `summary` elements.
- Creating responsive layouts using CSS Flexbox.
- Improving keyboard accessibility using `:focus-visible`.
- Creating lightweight SVG illustrations.
- Managing independent GitHub repositories.
- Using meaningful Git commit messages.
- Deploying static websites using GitHub Pages.
- Preparing professional technical documentation.
- Recognizing the limitations of AI-generated suggestions.

## 4. Responsible Use & Modifications

I used ChatGPT to support my learning and development rather than replace my responsibility for the project.

I maintained the existing portfolio from Assignment 3 and requested targeted improvements instead of rebuilding the entire application.

For example, ChatGPT initially suggested replacing the complete CSS file. After reviewing the suggestion, I requested only the necessary additions so that I could preserve my existing styling and implementation.

I also provided my correct LinkedIn profile URL instead of relying on the previously used address.

I reviewed the suggested code in WebStorm and used manual browser testing to evaluate the functionality. I checked the browser Console, verified GitHub repository loading, and confirmed that the deployed website could be opened publicly.

AI-generated suggestions and actual verification results are distinguished in the usage log.

AI assistance is credited in relevant source code comments and Git commit messages. The original AI-generated outputs and complete conversations are maintained separately from the public GitHub repository as assignment evidence.

## 5. AI Usage Log

The following table documents AI-assisted work during Assignment 4. C01 identifies the main ChatGPT conversation, while artifact IDs identify individual AI-generated outputs from that conversation.

| ID | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
|---|---|---|---|---|---|
| C01 | ChatGPT (GPT-6.2) | 2026-11-28 | Assignment planning, rubric analysis, development guidance, testing, deployment, and documentation | Project files and Git configuration | Reviewed the requirements, tested existing features, followed development guidance, and verified the Git remote and public deployment. |
| A01 | ChatGPT (GPT-6.2) | 2026-11-28 | Improve Git ignore configuration | .gitignore | Added exclusion rules for IDE settings and AI evidence. Verified that the .idea directory did not appear in the untracked files list. |
| A02 | ChatGPT (GPT-6.2) | 2026-11-28 | Correct project image HTML markup | index.html | Removed duplicated alternative text outside the image elements. Reviewed the updated website to confirm that unwanted text was no longer displayed. |
| A03 | ChatGPT (GPT-6.2) | 2026-11-28 | Improve email and LinkedIn links | index.html | Added clickable contact links and supplied my correct LinkedIn profile URL. Reviewed their appearance in the browser. |
| A04 | ChatGPT (GPT-6.2) | 2026-11-28 | Improve JavaScript quality and contact form functionality | js/script.js, index.html | Reviewed debugging statements, unused variables, and email draft generation. Confirmed that GitHub repositories loaded and no unexpected JavaScript errors appeared in the inspected Console. |
| A05 | ChatGPT (GPT-6.2) | 2026-11-28 | Add Technical Skills and interactive project details | index.html | Received HTML suggestions for a skills section and expandable project information. The final implementation and interaction results are to be checked before submission. |
| A06 | ChatGPT (GPT-6.2) | 2026-11-28 | Improve CSS styling and accessibility | css/styles.css | Requested targeted CSS additions instead of replacing the complete stylesheet. Reviewed the suggested styling for skills, sorting controls, project details, contact links, and keyboard focus. |
| A07 | ChatGPT (GPT-6.2) | 2026-11-28 | Create custom SVG project covers | assets/images/banking-project.svg, assets/images/orbit-project.svg | Received SVG illustrations representing the two portfolio projects. Their final appearance and responsive behavior are to be verified. |
| A08 | ChatGPT (GPT-6.2) | 2026-11-28 | Update README | README.md | Received a revised README covering project features, setup instructions, deployment, user guidance, and limitations. Reviewed the draft against the implemented features. |
| A09 | ChatGPT (GPT-6.2) | 2026-11-28 | Update technical documentation | docs/technical-documentation.md | Received documentation covering architecture, implementation, baseline testing, accessibility, and deployment. Final testing results are recorded separately from expected results. |
| A10 | ChatGPT (GPT-6.2) | 2026-11-28 | Prepare AI usage documentation | docs/ai-usage-report.md | Received a draft usage report based on the development conversation. The report and evidence must be reviewed for completeness before submission. |

## 6. AI-Assisted Presentation

Any AI assistance used to prepare presentation slides, presentation scripts, or video materials must be documented in the final version of the AI usage log.

This section will be updated after the presentation materials are completed.

## 7. AI Evidence

The AI evidence is submitted separately through Blackboard and is not committed to the public GitHub repository.

The evidence ZIP contains:

- `conversations/`: Complete and unedited AI conversations.
- `artifacts/`: Original AI-generated outputs before personal modifications.

Evidence filename:

`202260260-WalaaAlmarzooq-assignment4-ai-evidence.zip`

## 8. AI Usage Declaration

**Name:** Walaa Almarzooq  
**Student ID:** 202260260  
**Date:** [Final submission date]

I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.