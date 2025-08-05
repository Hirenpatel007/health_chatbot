# Quick Deployment Guide

## Essential Files for Upload (from `dist/` folder after build)

1. **index.html** - Main HTML file
2. **assets/** - Contains all CSS and JavaScript files
3. **favicon.svg** - Website icon

## Quick Steps

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Upload to your server:**
   - Upload contents of `dist/` folder to your web server
   - Common server folders: `public_html`, `www`, `htdocs`

3. **Configure server (if needed):**
   - Add `.htaccess` for Apache servers
   - Configure nginx for Nginx servers

## Files NOT to Upload

❌ **node_modules/** - Development dependencies  
❌ **src/** - Source code (already compiled)  
❌ **package.json** - Development configuration  
❌ **vite.config.ts** - Build tool configuration  
❌ **tailwind.config.js** - CSS framework config  
❌ **tsconfig.json** - TypeScript configuration  

## Server Requirements

✅ **Any static web server** (Apache, Nginx, IIS)  
✅ **No backend required** - Pure frontend application  
✅ **HTTPS recommended** for production  

---
*Created by Bug Busters Group*
