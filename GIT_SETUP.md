# Git Setup & Push Guide

Follow these steps to push your portfolio to GitHub.

## 📋 Prerequisites

- Git installed on your system
- GitHub account created
- Repository created on GitHub (if not, create one at github.com/new)

---

## 🚀 Step-by-Step Guide

### 1. Initialize Git (if not already done)

```bash
cd abdul-portfolio
git init
```

### 2. Check Git Status

```bash
git status
```

This shows all files that will be committed.

### 3. Add All Files

```bash
git add .
```

### 4. Commit Your Changes

```bash
git commit -m "Initial commit: Portfolio website with Next.js, TypeScript, and Tailwind CSS"
```

### 5. Create Main Branch

```bash
git branch -M main
```

### 6. Add Remote Repository

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/introxxzz/abdul-portfolio.git
```

Or if you already have a different repository name:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### 7. Push to GitHub

```bash
git push -u origin main
```

If prompted, enter your GitHub credentials or use a Personal Access Token.

---

## 🔑 GitHub Authentication

### Using Personal Access Token (Recommended)

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select scopes: `repo` (full control)
4. Copy the token
5. Use it as password when pushing

### Using SSH (Alternative)

1. Generate SSH key:
   ```bash
   ssh-keygen -t ed25519 -C "abdulrahmanrizwan7@gmail.com"
   ```

2. Add to SSH agent:
   ```bash
   eval "$(ssh-agent -s)"
   ssh-add ~/.ssh/id_ed25519
   ```

3. Copy public key:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

4. Add to GitHub: Settings → SSH and GPG keys → New SSH key

5. Change remote to SSH:
   ```bash
   git remote set-url origin git@github.com:introxxzz/abdul-portfolio.git
   ```

---

## 📝 Common Git Commands

### Check Status
```bash
git status
```

### View Changes
```bash
git diff
```

### Add Specific Files
```bash
git add src/components/Contact.tsx
```

### Commit with Message
```bash
git commit -m "Update contact form with Formspree integration"
```

### Push Changes
```bash
git push
```

### Pull Latest Changes
```bash
git pull
```

### View Commit History
```bash
git log --oneline
```

### Create New Branch
```bash
git checkout -b feature/new-feature
```

### Switch Branch
```bash
git checkout main
```

### Merge Branch
```bash
git merge feature/new-feature
```

---

## 🔄 Making Updates

After making changes to your code:

```bash
# 1. Check what changed
git status

# 2. Add changes
git add .

# 3. Commit with descriptive message
git commit -m "Add new feature or fix bug"

# 4. Push to GitHub
git push
```

---

## 🌿 Branch Strategy

### Main Branch
- Production-ready code
- Always deployable
- Protected branch

### Development Branch (Optional)
```bash
git checkout -b develop
# Make changes
git push -u origin develop
```

### Feature Branches
```bash
git checkout -b feature/contact-form
# Work on feature
git push -u origin feature/contact-form
# Create Pull Request on GitHub
```

---

## 🐛 Troubleshooting

### Error: Remote Already Exists
```bash
git remote remove origin
git remote add origin https://github.com/introxxzz/abdul-portfolio.git
```

### Error: Failed to Push
```bash
git pull origin main --rebase
git push
```

### Undo Last Commit (Keep Changes)
```bash
git reset --soft HEAD~1
```

### Undo Last Commit (Discard Changes)
```bash
git reset --hard HEAD~1
```

### Discard All Local Changes
```bash
git reset --hard origin/main
```

### View Remote URL
```bash
git remote -v
```

---

## 📦 .gitignore

Your `.gitignore` file already excludes:
- `node_modules/` - Dependencies
- `.next/` - Build files
- `.env*.local` - Environment variables
- `*.log` - Log files

---

## ✅ Verification

After pushing, verify on GitHub:

1. Go to https://github.com/introxxzz/abdul-portfolio
2. Check all files are present
3. Verify README.md displays correctly
4. Check that `.env` files are NOT visible (security)

---

## 🚀 Next Steps

After pushing to GitHub:

1. **Enable GitHub Pages** (optional):
   - Settings → Pages → Source: main branch

2. **Deploy to Vercel**:
   - Import repository on vercel.com
   - Automatic deployment on every push

3. **Add Repository Description**:
   - Add description and tags on GitHub
   - Add website URL

4. **Create Releases**:
   - Tag versions: `git tag v1.0.0`
   - Push tags: `git push --tags`

---

## 📞 Need Help?

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

---

**Ready to push! 🎉**
