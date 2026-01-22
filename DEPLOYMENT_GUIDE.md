# GitHub Pages Deployment Guide

Follow these steps to deploy your Fake Store website to GitHub Pages:

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Name your repository (e.g., `Fake-Store-Website` or `fake-store`)
4. **DO NOT** initialize with README, .gitignore, or license (we already have files)
5. Click **"Create repository"**

## Step 2: Update Repository Name in Config (IMPORTANT!)

After creating your repository, note the exact repository name, then:

1. Open `vite.config.js`
2. On line 8, change `'Fake-Store-Website'` to match your **exact repository name**
   - Example: If your repo is `my-fake-store`, change it to `'my-fake-store'`

## Step 3: Initialize Git and Push to GitHub

Open your terminal in this project folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - Ready for GitHub Pages"

# Add your GitHub repository as remote (replace with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Replace:**
- `YOUR_USERNAME` with your GitHub username
- `YOUR_REPO_NAME` with your repository name

## Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** tab (at the top)
3. Scroll down to **"Pages"** in the left sidebar
4. Under **"Source"**, select **"GitHub Actions"**
5. The GitHub Actions workflow will automatically deploy your site

## Step 5: Wait for Deployment

1. Go to the **"Actions"** tab in your repository
2. You should see a workflow running called "Deploy to GitHub Pages"
3. Wait for it to complete (green checkmark = success)
4. Once done, go back to **Settings → Pages**
5. You'll see your site URL: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Troubleshooting

### If the site shows a 404 error:
- Make sure the repository name in `vite.config.js` matches your GitHub repo name exactly
- Check that the GitHub Actions workflow completed successfully
- Wait a few minutes for GitHub Pages to update

### If routes don't work (e.g., `/products/1` shows 404):
- The 404.html file should handle this automatically
- Make sure you pushed the `public/404.html` file

### If you need to update the site:
- Just push new changes to the `main` branch
- GitHub Actions will automatically rebuild and redeploy

## Your Site URL Format

Your deployed site will be at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

Example:
- Username: `john-doe`
- Repo: `fake-store`
- URL: `https://john-doe.github.io/fake-store/`

