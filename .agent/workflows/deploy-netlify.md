---
description: How to deploy the Thai Tax Calculator PWA to Netlify
---

Follow these steps to deploy your application to Netlify:

### Method 1: Netlify Drop (Easiest - Drag & Drop)
1.  In your project terminal, run the build command:
    ```bash
    npm install
    npm run build
    ```
2.  Locate the `dist` folder created in your project directory.
3.  Go to [Netlify Drop](https://app.netlify.com/drop).
4.  Drag and drop the entire `dist` folder into the upload area.
5.  Your site will be live instantly!

### Method 2: Git Integration (Recommended for updates)
1.  Push your code to **GitHub/GitLab/Bitbucket**.
2.  Log in to [Netlify](https://app.netlify.com/).
3.  Click **"Add new site"** -> **"Import an existing project"**.
4.  Select your repository.
5.  Netlify will automatically detect settings:
    - **Build command**: `npm run build`
    - **Publish directory**: `dist`
6.  Click **"Deploy site"**.

### Important: Handling SPA Routing
If you add multiple pages later, create a file named `public/_redirects` with the following content to prevent 404 errors on refresh:
```text
/*    /index.html   200
```
