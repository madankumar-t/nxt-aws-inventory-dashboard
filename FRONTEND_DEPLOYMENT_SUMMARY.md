# Frontend Deployment Summary - S3 + CloudFront

## Quick Start

### 1. Create `.env.local` File

**Location**: `frontend/.env.local`

```env
NEXT_PUBLIC_API_URL=https://x8jz28ttug.execute-api.us-east-2.amazonaws.com/prod
NEXT_PUBLIC_COGNITO_USER_POOL_ID=us-east-2_Cb4IW3we4
NEXT_PUBLIC_COGNITO_CLIENT_ID=776457erti67mcbdlffj8idon6
NEXT_PUBLIC_COGNITO_REGION=us-east-2
NEXT_PUBLIC_COGNITO_DOMAIN=<get-from-cognito-console>
```

### 2. Build & Deploy

**Windows (PowerShell):**
```powershell
cd frontend
.\deploy.ps1 -BucketName "aws-inventory-dashboard-frontend"
```

**Linux/Mac:**
```bash
cd frontend
chmod +x deploy-s3-cloudfront.sh
./deploy-s3-cloudfront.sh
```

**Manual:**
```bash
cd frontend
npm install
npm run build:static
aws s3 sync out/ s3://aws-inventory-dashboard-frontend --delete
```

## Files to Update

### ✅ REQUIRED: `frontend/.env.local`

Create this file with your backend values (see above).

### ✅ Already Configured

- `frontend/next.config.js` - Static export enabled
- `frontend/package.json` - Build scripts added
- All source code - No changes needed

## Complete Deployment Guide

See **[frontend/FRONTEND_S3_CLOUDFRONT_DEPLOYMENT.md](./frontend/FRONTEND_S3_CLOUDFRONT_DEPLOYMENT.md)** for:
- Detailed step-by-step instructions
- CloudFront configuration
- Custom domain setup
- CI/CD integration
- Troubleshooting

## Quick Reference

See **[frontend/QUICK_DEPLOY_S3.md](./frontend/QUICK_DEPLOY_S3.md)** for quick commands.

## Checklist

See **[frontend/DEPLOYMENT_CHECKLIST.md](./frontend/DEPLOYMENT_CHECKLIST.md)** for deployment checklist.

