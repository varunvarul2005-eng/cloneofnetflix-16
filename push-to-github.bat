@echo off
echo Initializing Git repository...
git init

echo Adding remote repository...
git remote add origin https://github.com/varunvarul2005-eng/cloneofnetflix-16.git

echo Adding all files...
git add .

echo Committing changes...
git commit -m "Initial commit: Netflix Clone Frontend with React, Vite, Tailwind CSS"

echo Pushing to GitHub...
git branch -M main
git push -u origin main

echo Done! Check your repository at: https://github.com/varunvarul2005-eng/cloneofnetflix-16

pause
