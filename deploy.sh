#!/bin/bash
# ==========================================================================
# Synexis Technologies — Deployment Script
# Supports: GitHub Pages, Netlify, Vercel, or any static host
# ==========================================================================

set -e

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}╔══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║         Synexis Technologies — Deploy Script                 ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
  echo -e "${RED}Error: index.html not found. Run from project root.${NC}"
  exit 1
fi

# Check for .nojekyll (needed for GitHub Pages)
if [ ! -f ".nojekyll" ]; then
  touch .nojekyll
  echo -e "${GREEN}✓ Created .nojekyll for GitHub Pages${NC}"
fi

# Validate required files
REQUIRED_FILES=("index.html" "styles.css" "script.js" "favicon.svg" "manifest.json" "robots.txt" "sitemap.xml" "sw.js")
for file in "${REQUIRED_FILES[@]}"; do
  if [ ! -f "$file" ]; then
    echo -e "${RED}Error: Missing required file: $file${NC}"
    exit 1
  fi
done

echo -e "${GREEN}✓ All required files present${NC}"

# Check assets
if [ ! -d "assets/img/showcase" ] || [ -z "$(ls -A assets/img/showcase)" ]; then
  echo -e "${YELLOW}⚠ Warning: assets/img/showcase is empty${NC}"
fi

if [ ! -d "assets/video/reels" ] || [ -z "$(ls -A assets/video/reels)" ]; then
  echo -e "${YELLOW}⚠ Warning: assets/video/reels is empty${NC}"
fi

# Git status check
if [ -d ".git" ]; then
  echo ""
  echo -e "${BLUE}Git status:${NC}"
  git status --short
  echo ""
fi

# Deployment target selection
echo -e "${BLUE}Select deployment target:${NC}"
echo "  1) GitHub Pages (push to gh-pages branch)"
echo "  2) Netlify (drag & drop or CLI)"
echo "  3) Vercel (CLI)"
echo "  4) Generic ZIP for any static host"
echo "  5) Just validate - don't deploy"
echo ""
read -p "Enter choice [1-5]: " DEPLOY_TARGET

case $DEPLOY_TARGET in
  1)
    echo -e "${BLUE}Deploying to GitHub Pages...${NC}"
    if [ ! -d ".git" ]; then
      echo -e "${RED}Error: Not a git repository. Run 'git init' first.${NC}"
      exit 1
    fi

    # Check if gh-pages branch exists
    if git show-ref --verify --quiet refs/heads/gh-pages; then
      git branch -D gh-pages
    fi

    # Create orphan gh-pages branch
    git checkout --orphan gh-pages
    git add -A
    git commit -m "Deploy: $(date '+%Y-%m-%d %H:%M:%S')"
    git push origin gh-pages --force
    git checkout main

    echo -e "${GREEN}✓ Deployed to GitHub Pages${NC}"
    echo -e "${BLUE}Your site will be at: https://<username>.github.io/<repo>/${NC}"
    ;;

  2)
    echo -e "${BLUE}Netlify Deployment${NC}"
    if command -v netlify &> /dev/null; then
      echo "Using Netlify CLI..."
      netlify deploy --prod --dir=.
    else
      echo -e "${YELLOW}Netlify CLI not found. Install with: npm i -g netlify-cli${NC}"
      echo "Or drag the project folder to https://app.netlify.com/drop"
    fi
    ;;

  3)
    echo -e "${BLUE}Vercel Deployment${NC}"
    if command -v vercel &> /dev/null; then
      vercel --prod
    else
      echo -e "${YELLOW}Vercel CLI not found. Install with: npm i -g vercel${NC}"
      echo "Or connect your repo at https://vercel.com/new"
    fi
    ;;

  4)
    echo -e "${BLUE}Creating deployment ZIP...${NC}"
    ZIP_NAME="synexis-deploy-$(date '+%Y%m%d-%H%M%S').zip"
    zip -r "$ZIP_NAME" . -x "*.git*" "*.DS_Store" "node_modules/*" "deploy.sh" "README.md" ".nojekyll"
    echo -e "${GREEN}✓ Created $ZIP_NAME${NC}"
    echo "Upload this ZIP to your static host."
    ;;

  5)
    echo -e "${GREEN}✓ Validation complete - all files present${NC}"
    ;;

  *)
    echo -e "${RED}Invalid choice${NC}"
    exit 1
    ;;
esac

echo ""
echo -e "${BLUE}╔══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  Deployment complete!                                         ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════════════════════════╝${NC}"