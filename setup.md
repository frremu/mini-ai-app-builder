# Quick Setup Guide

## 🚀 Get Started in 5 Minutes

### 1. Prerequisites
- Node.js (v14+)
- MongoDB Atlas account
- Hugging Face API key

### 2. Clone and Install
```bash
git clone <your-repo-url>
cd mini-ai-app-builder
npm run install-all
```

### 3. Configure Environment

#### Backend Configuration
Create `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mini-ai-app-builder
HUGGING_FACE_API_KEY=your_hugging_face_api_key_here
NODE_ENV=development
```

#### Frontend Configuration
Create `client/.env` (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start Development Servers
```bash
npm run dev
```

This will start:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

### 5. Test the Application
1. Open http://localhost:3000
2. Enter an app description like:
   ```
   I want an app to manage student courses and grades. 
   Teachers can add courses, students can enroll, and admins can manage reports.
   ```
3. Review the extracted requirements
4. Generate the UI prototype

## 🔧 Production Deployment

### Deploy to Render

#### Backend (Web Service)
1. Connect GitHub repo to Render
2. Build Command: `cd server && npm install`
3. Start Command: `cd server && npm start`
4. Environment Variables:
   - `MONGODB_URI`
   - `HUGGING_FACE_API_KEY`
   - `NODE_ENV=production`

#### Frontend (Static Site)
1. Build Command: `cd client && npm install && npm run build`
2. Publish Directory: `client/build`
3. Environment Variable:
   - `REACT_APP_API_URL=https://your-backend-url.onrender.com/api`

## 🆘 Troubleshooting

### Common Issues

**Port 5000 already in use:**
```bash
# Kill process on port 5000
npx kill-port 5000
```

**MongoDB connection failed:**
- Check your connection string
- Whitelist your IP in MongoDB Atlas
- Verify database user permissions

**Hugging Face API errors:**
- Verify API key is correct
- Check API usage limits
- The app includes fallback parsing if AI fails

**CORS errors:**
- Ensure backend is running on port 5000
- Check if frontend is making requests to correct URL

## 📞 Need Help?

1. Check the main README.md for detailed documentation
2. Review the troubleshooting section
3. Open an issue on GitHub
4. Contact the development team

---

**Ready to build amazing apps with AI! 🚀**
