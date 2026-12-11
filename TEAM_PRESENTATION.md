# Presentation Guide — CI/CD Demo

## Short project introduction

"Our project demonstrates Continuous Integration and Continuous Delivery using GitHub Actions. We created a small Node.js website and automated the process of testing, building, and deploying it to GitHub Pages."

## Divide the presentation between two people

### Person 1 — Application and Testing

1. Introduce the project and its goal.
2. Explain the project structure.
3. Explain `src/utils.js`: it contains the `add` and `greet` functions.
4. Explain `tests/utils.test.js`: it checks normal cases and invalid input.
5. Run `npm test` and show the successful test output.

Suggested wording:

"First, we wrote small utility functions. Then we created unit tests to make sure they work correctly. The test job is the quality gate: if a test fails, the next jobs will not run."

### Person 2 — Build, Artifact, and Deployment

1. Explain `build.js` and `index.template.html`.
2. Explain the GitHub Actions workflow in `.github/workflows/ci-cd.yml`.
3. Explain how the artifact transfers the `dist` folder to deployment.
4. Open GitHub Actions and show the three jobs.
5. Open the GitHub Pages URL and show the live website.

Suggested wording:

"After the tests pass, GitHub Actions builds the website. The generated `dist` folder is uploaded as an artifact. The deployment job then publishes that artifact to GitHub Pages. This makes the website update automatically after a successful push."

## Demo steps

1. Open the repository.
2. Open `src/utils.js` and `tests/utils.test.js`.
3. Show the workflow file.
4. Push a small safe text change to the template.
5. Open Actions and watch Test → Build → Deploy.
6. Open the Pages URL and confirm the update.

## Questions the doctor may ask

**What is CI?**  
Continuous Integration: automatically checking code changes, usually by running tests.

**What is CD?**  
Continuous Delivery/Deployment: preparing or publishing changes after they pass the required checks.

**What is GitHub Actions?**  
A GitHub service that runs automated workflows based on events such as pushes and pull requests.

**Why do we write tests?**  
To detect errors early and prevent broken code from being deployed.

**What is a build?**  
The process of generating the final files that will be published.

**What is an artifact?**  
A saved output produced by a workflow job. Here, it is the `dist` website folder.

**Why use `needs`?**  
To control job order and make later jobs wait for earlier jobs to succeed.

**What happens if a test fails?**  
The build job is skipped, and deployment does not happen.

**Where is the website deployed?**  
GitHub Pages.

**Why is this CI/CD?**  
Because code changes trigger automated tests, a build, and deployment without manually repeating those steps.
