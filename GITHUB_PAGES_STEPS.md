# 🚀 Deploy to GitHub Pages - Step by Step Guide

Follow these steps **exactly** to deploy your project to GitHub Pages:

---

## ✅ Step 1: Create a New Token with Workflow Scope

Your current token doesn't have the `workflow` scope needed for GitHub Actions. Let's create a new one:

1. **Go to**: https://github.com/settings/tokens
2. **Click**: "Generate new token" → "Generate new token (classic)"
3. **Fill in**:
   - **Note**: "Fake Store App - GitHub Pages"
   - **Expiration**: Choose 30, 60, or 90 days
   - **Scopes**: Check **BOTH**:
     - ✅ **`repo`** (full repository access)
     - ✅ **`workflow`** (update GitHub Action workflows) ← **IMPORTANT!**
4. **Click**: "Generate token"
5. **Copy the token** immediately (starts with `ghp_...`)

---

## ✅ Step 2: Push the Workflow File to GitHub

Now we need to add the workflow file back. Run these commands in your terminal:

```bash
git add .github/workflows/deploy.yml
git commit -m "Add GitHub Pages deployment workflow"
git push
```

**When prompted for credentials:**
- **Username**: `mohamedfarouksalah400-ops`
- **Password**: Paste your **NEW token** (the one with `workflow` scope)

---

## ✅ Step 3: Enable GitHub Pages in Repository Settings

1. **Go to your repository**: https://github.com/mohamedfarouksalah400-ops/fake-store-app
2. **Click the "Settings" tab** (at the top of the repository page)
3. **Scroll down** in the left sidebar
4. **Click "Pages"** (under "Code and automation" section)
5. **Under "Source"**, select: **"GitHub Actions"**
6. **Don't click anything else** - just leave it on "GitHub Actions"
7. The page will save automatically

---

## ✅ Step 4: Check GitHub Actions Workflow

1. **Click the "Actions" tab** (at the top of your repository)
2. You should see a workflow called **"Deploy to GitHub Pages"**
3. **Click on it** to see if it's running
4. **Wait for it to complete** (it will show a green checkmark ✅ when done)
   - This usually takes 2-3 minutes
   - You'll see it building and deploying your site

---

## ✅ Step 5: Get Your Live Website Link

Once the workflow completes successfully:

1. **Go back to**: Settings → Pages
2. **You'll see your site URL** at the top:
   ```
   https://mohamedfarouksalah400-ops.github.io/fake-store-app/
   ```
3. **Click the link** or copy it - this is your live website!

---

## 🎉 Your Links

After deployment, you'll have:

- **GitHub Repository**: https://github.com/mohamedfarouksalah400-ops/fake-store-app
- **Live Website**: https://mohamedfarouksalah400-ops.github.io/fake-store-app/

---

## ⚠️ Troubleshooting

### If the workflow fails:
- Check the "Actions" tab to see the error message
- Make sure your token has both `repo` and `workflow` scopes
- Try running the workflow again by going to Actions → "Deploy to GitHub Pages" → "Run workflow"

### If you see a 404 error:
- Wait 5-10 minutes (GitHub Pages can take time to update)
- Make sure the workflow completed successfully (green checkmark)
- Check that the repository name in the URL matches exactly: `fake-store-app`

### If the site shows but routes don't work:
- The `public/404.html` file should handle this automatically
- Make sure you pushed all files including `public/404.html`

---

## 🔄 Future Updates

Whenever you make changes to your code:

1. Make your changes
2. Run:
   ```bash
   git add .
   git commit -m "Your changes"
   git push
   ```
3. The GitHub Actions workflow will **automatically rebuild and redeploy** your site!
4. Wait 2-3 minutes for the new version to go live

---

## ✅ Summary Checklist

- [ ] Created new token with `repo` and `workflow` scopes
- [ ] Pushed workflow file to GitHub
- [ ] Enabled GitHub Pages (Settings → Pages → Source: GitHub Actions)
- [ ] Workflow completed successfully (green checkmark in Actions)
- [ ] Got live website link: `https://mohamedfarouksalah400-ops.github.io/fake-store-app/`

---

**You're all set!** 🎉

