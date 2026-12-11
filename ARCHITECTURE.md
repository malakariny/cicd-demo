# Architecture

## Pipeline flow

```text
Developer
   |
   | git push
   v
GitHub Repository
   |
   v
Run Tests
   |
   | needs: test
   v
Build Website
   |
   | upload-pages-artifact
   v
Artifact Storage
   |
   | needs: build
   v
Deploy to GitHub Pages
   |
   v
Live Website
```

## Jobs and responsibilities

- **Run Tests:** checks utility functions before allowing the pipeline to continue.
- **Build Website:** combines the HTML template with generated values and writes `dist/index.html`.
- **Artifact:** carries the exact build output from the build job to the deployment service.
- **Deploy:** publishes the artifact to GitHub Pages.

## Quality gate

The `needs` keyword creates job dependencies. If tests fail, the build job is skipped. If the build fails, deployment is skipped. This prevents untested or unbuilt files from being published.

## Why GitHub Actions and GitHub Pages?

- GitHub Actions runs automation inside the repository.
- GitHub Pages hosts the generated static website.
- No external deployment provider or API token is required for this setup.
