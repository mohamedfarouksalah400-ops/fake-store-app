# 🔐 How to Push to GitHub - Authentication Guide

Your repository is connected, but you need to authenticate. Here's how:

## Option 1: Use Personal Access Token (Recommended)

### Step 1: Create a Personal Access Token

1. Go to GitHub → Click your profile picture (top right) → **Settings**
2. Scroll down to **Developer settings** (bottom left)
3. Click **Personal access tokens** → **Tokens (classic)**
4. Click **Generate new token** → **Generate new token (classic)**
5. Fill in:
   - **Note**: "Fake Store App Push"
   - **Expiration**: Choose 30, 60, or 90 days (or no expiration)
   - **Scopes**: Check **`repo`** (this gives full repository access)
6. Click **Generate token** at the bottom
7. **COPY THE TOKEN IMMEDIATELY** - you won't see it again! It looks like: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### Step 2: Push Using the Token

Run this command in your terminal:

```bash
git push -u origin main
```

When prompted:
- **Username**: `mohamedfarouksalah400-ops`
- **Password**: Paste your Personal Access Token (NOT your GitHub password)

---

## Option 2: Update Remote URL with Token (Alternative)

You can embed the token in the URL (less secure but convenient):

1. Get your Personal Access Token (follow Step 1 above)
2. Run this command (replace `YOUR_TOKEN` with your actual token):

```bash
git remote set-url origin https://YOUR_TOKEN@github.com/mohamedfarouksalah400-ops/fake-store-app.git
git push -u origin main
```

---

## Option 3: Use GitHub CLI (If Installed)

If you have GitHub CLI installed:

```bash
gh auth login
```

Then follow the prompts, and run:
```bash
git push -u origin main
```

---

## ✅ After Successful Push

Once the push succeeds, your project will be live at:
**https://github.com/mohamedfarouksalah400-ops/fake-store-app**

You can share this link with anyone!

---

## 🔍 Troubleshooting

### "Permission denied" error
- Make sure you're using a Personal Access Token, not your password
- Verify the token has `repo` scope checked
- Make sure you're logged into the correct GitHub account

### "Repository not found" error
- Verify the repository URL is correct
- Make sure you have access to the repository
- Check that the repository exists and isn't deleted

### Clear cached credentials (Windows)
```bash
git credential-manager-core erase
```
Then try pushing again.

