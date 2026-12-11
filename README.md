# CI/CD Demo

A beginner-friendly Node.js project that demonstrates an automated CI/CD pipeline using **GitHub Actions** and **GitHub Pages**.

## What the project does

Whenever code is pushed to `main`, GitHub Actions automatically:

1. **Test** — runs unit tests using Node.js built-in test runner.
2. **Build** — creates the production website in the `dist/` folder.
3. **Artifact** — uploads the generated `dist/` folder as a Pages artifact.
4. **Deploy** — publishes that artifact to GitHub Pages.

If tests fail, the Build and Deploy jobs do not run because they depend on the previous successful job.

## Technology

- JavaScript / Node.js
- Node.js built-in test runner (`node:test`)
- GitHub Actions
- GitHub Pages

## Run locally

Install Node.js 20 or later, then run:

```bash
npm test
npm run build
```

Open `dist/index.html` in a browser after the build completes.

## Enable GitHub Pages

1. Push the project to your GitHub repository's `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Open the **Actions** tab and wait for the `CI/CD Pipeline` workflow to finish.
5. Open the deployment URL shown in the `Deploy to GitHub Pages` job.

## Project structure

```text
cicd-demo/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── src/
│   └── utils.js
├── tests/
│   └── utils.test.js
├── .gitignore
├── build.js
├── index.template.html
├── package.json
├── README.md
└── ARCHITECTURE.md
```

`dist/` is generated during the build and should not be committed.

## How to verify the pipeline

- A green `Run Tests` job means the unit tests passed.
- A green `Build Website` job means the production HTML was generated and uploaded.
- A green `Deploy to GitHub Pages` job means the artifact was published.
- Open the Pages URL to verify the live website.

## Important

The deployment job is skipped for pull requests. Pull requests run tests and build the site, but do not publish it. Only pushes and manual runs on the repository's default `main` branch can deploy.
