# Deployment Guide

## Quick Deploy to Railway (Recommended)

### Step 1: Prepare Repository

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 2: Deploy Backend to Railway

1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Connect your GitHub account
5. Select your booking-system repository
6. Add environment variables:
   - MONGODB_URI
   - JWT_SECRET
   - STRIPE_SECRET_KEY
   - NODE_ENV=production
7. Railway will auto-detect and deploy

### Step 3: Deploy Frontend to Vercel

```bash
cd client
npm run build
vercel --prod
```

Or connect GitHub to Vercel:
1. Go to https://vercel.com
2. Import repository
3. Set root directory to `client`
4. Add environment variable:
   - REACT_APP_STRIPE_PUBLIC_KEY=your_key
5. Deploy

### Step 4: Update API URLs

After deployment, update `client/package.json` proxy:
```json
"proxy": "https://your-railway-backend.railway.app"
```

## Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

Deploy:
```bash
docker build -t booking-system .
docker run -p 5000:5000 --env-file .env booking-system
```

## Environment Variables Production

Never commit `.env` files. Store in:
- Railway Dashboard
- Vercel Dashboard
- Environment variable manager

## Database Backup

Mongoose with MongoDB Atlas includes automatic daily backups.

## Monitoring

- Railway: Built-in logs and metrics
- Vercel: Analytics and error tracking
- Set up email alerts for failures

## SSL/HTTPS

Both Railway and Vercel provide free SSL certificates automatically.

## Performance Tips

1. Enable MongoDB indexing
2. Use CDN for static assets
3. Implement caching headers
4. Compress API responses
5. Monitor API response times

## Scaling

As traffic grows:
- Upgrade MongoDB cluster
- Add more backend instances
- Use load balancing
- Implement caching layer (Redis)

## Health Checks

Add health check endpoint:

```javascript
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});
```
