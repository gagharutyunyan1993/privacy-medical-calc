#!/bin/bash

# 1. Build the project
echo "Building project..."
npm run build

# 2. Instructions for deployment
echo ""
echo "Build complete! The 'dist' folder is ready to be deployed."
echo ""
echo "To deploy to GitHub Pages manually:"
echo "1. Initialize git if not done: git init"
echo "2. Add remote: git remote add origin <your-repo-url>"
echo "3. Commit: git add . && git commit -m 'Initial commit'"
echo "4. Push 'dist' subtree: git subtree push --prefix dist origin gh-pages"
echo ""
echo "OR simply drag-and-drop the 'dist' folder to Netlify Drop."
