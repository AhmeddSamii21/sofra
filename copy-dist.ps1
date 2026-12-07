# Copy dist folder to gh-pages branch
Write-Host "Checking out gh-pages branch..."
git checkout gh-pages

Write-Host "Removing existing files..."
Remove-Item -Path "index.html" -Force -ErrorAction SilentlyContinue
Remove-Item -Path "favicon.svg" -Force -ErrorAction SilentlyContinue
Remove-Item -Path "icons.svg" -Force -ErrorAction SilentlyContinue
Remove-Item -Path "logo.svg" -Force -ErrorAction SilentlyContinue
Remove-Item -Path "assets" -Recurse -Force -ErrorAction SilentlyContinue

Write-Host "Copying dist files..."
Copy-Item -Path "dist\*" -Destination "." -Recurse -Force

Write-Host "Adding files to git..."
git add .

Write-Host "Committing changes..."
git commit -m "Update gh-pages with latest build"

Write-Host "Pushing to GitHub..."
git push origin gh-pages

Write-Host "Done!"