---
description: How to deploy the Thai Tax Calculator PWA to Vercel
---

Follow these steps to deploy your application to Vercel:

### 1. Prepare for Git
Initialize a git repository in your project folder if you haven't already:
```bash
git init
git add .
git commit -m "Initial commit for Thai Tax Calculator PWA"
```

### 2. Push to GitHub
1. Create a new repository on [GitHub](https://github.com/new).
2. Follow the instructions to push your local changes to GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 3. Deploy to Vercel
1. Go to [Vercel](https://vercel.com/new).
2. Import your GitHub repository.
3. Vercel should automatically detect **Vite** as the framework.
4. Click **Deploy**.

### 4. Verify PWA
Once deployed, open your Vercel URL (e.g., `https://your-project.vercel.app`) in a browser and check for the "Install" prompt.
