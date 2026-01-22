# Step-by-Step Guide: Upload Project to GitHub

Follow these steps to upload your Fake Store project to GitHub and get a shareable link.

## Prerequisites
- A GitHub account (create one at https://github.com if you don't have one)
- Git installed on your computer (check with `git --version`)

---

## Step 1: Create a New Repository on GitHub

1. Go to https://github.com and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `fake-store-app` (or any name you prefer)
   - **Description**: "A React e-commerce app using Fake Store API"
   - **Visibility**: Choose **Public** (to share the link) or **Private**
   - **DO NOT** check "Initialize this repository with a README" (we already have files)
5. Click **"Create repository"**

---

## Step 2: Initialize Git in Your Project

Open your terminal/command prompt in the project folder and run:

```bash
git init
```

---

## Step 3: Add All Files to Git

```bash
git add .
```

This will add all files except those in `.gitignore` (like `node_modules` and `dist`).

---

## Step 4: Create Your First Commit

```bash
git commit -m "Initial commit: Fake Store React app"
```

---

## Step 5: Connect to GitHub Repository

After creating the repository on GitHub, you'll see a page with setup instructions. Copy the repository URL (it looks like: `https://github.com/yourusername/fake-store-app.git`)

Then run this command (replace with your actual repository URL):

```bash
git remote add origin https://github.com/yourusername/fake-store-app.git
```

---

## Step 6: Push Your Code to GitHub

```bash
git branch -M main
git push -u origin main
```

You'll be prompted to enter your GitHub username and password (or use a Personal Access Token if you have 2FA enabled).

---

## Step 7: Get Your Project Link

Once pushed, your project will be available at:
```
https://github.com/yourusername/fake-store-app
```

You can share this link with anyone!

---

## Troubleshooting

### If you get authentication errors:
- Use a Personal Access Token instead of password:
  1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
  2. Generate new token with `repo` permissions
  3. Use the token as your password when pushing

### If you need to update your code later:
```bash
git add .
git commit -m "Your commit message"
git push
```

---

## What's Already Configured

✅ `.gitignore` is set up to exclude:
- `node_modules/` (dependencies)
- `dist/` (build files)
- Environment files (`.env`)
- Editor and OS-specific files

✅ Your source code, configuration files, and README are ready to be uploaded!

