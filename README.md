<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/temp/1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Create a `.env` or `.env.local` file and set `VITE_GEMINI_API_KEY=your_api_key_here`. Do **NOT** commit your `.env` file — use `.env.example` as a template.
3. Run the app:
   `npm run dev`


## Deploy to GitHub Pages (optional)
1. Ensure this repo is pushed to GitHub and the `main` branch exists.
2. A GitHub Actions workflow is provided in `.github/workflows/deploy.yml` that will build the app and deploy the `dist` output to GitHub Pages on pushes to `main`.
3. After the workflow runs, your site will be available at:
   `https://frgwnabim.github.io/DAVID_AI_R/`
4. If you need to customize the base path, set `VITE_BASE` in the environment used by the workflow or in an `.env` file.

