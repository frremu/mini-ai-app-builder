# Mini AI App Builder

A web portal that uses AI to analyze app requirements and generate dynamic UI prototypes. Users describe their app idea in natural language, and the system extracts structured requirements to create a working mock interface.

## 🚀 Features

- **Requirement Capture**: Natural language input for app descriptions
- **AI-Powered Analysis**: Extracts app name, entities, roles, and features using Hugging Face AI
- **Dynamic UI Generation**: Creates forms, tables, and navigation based on requirements
- **Role-Based Interface**: Different views for different user roles
- **Modern UI**: Clean, responsive design with React components

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client for API calls
- **CSS3** - Custom styling with modern design

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database for storing requirements and UI configs
- **Mongoose** - MongoDB ODM
- **Hugging Face API** - AI service for requirement analysis

### Database
- **MongoDB Atlas** - Cloud database service

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier)
- Hugging Face account and API key
- Git

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd mini-ai-app-builder
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mini-ai-app-builder
HUGGING_FACE_API_KEY=your_hugging_face_api_key_here
NODE_ENV=development
```

Start the backend server:

```bash
npm start
# or for development with auto-reload
npm run dev
```

### 3. Frontend Setup

```bash
cd client
npm install
```

Start the React development server:

```bash
npm start
```

The application will be available at `http://localhost:3000`

## 🔧 Configuration

### MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in your `.env` file

### Hugging Face API Setup

1. Create an account at [Hugging Face](https://huggingface.co/)
2. Go to your profile settings and create an API token
3. Update the `HUGGING_FACE_API_KEY` in your `.env` file

## 📱 Usage

### Step 1: Describe Your App
Enter a detailed description of your app idea. For example:
```
I want an app to manage student courses and grades. Teachers can add courses, 
students can enroll, and admins can manage reports and analytics.
```

### Step 2: Review Extracted Requirements
The AI will analyze your description and extract:
- **App Name**: Suggested name for your application
- **Entities**: Data models with fields (Student, Course, Grade)
- **Roles**: User types (Teacher, Student, Admin)
- **Features**: Key functionality (Add Course, View Reports, etc.)

### Step 3: Generate UI
The system creates a mock interface with:
- Role-based navigation tabs
- Forms for each entity
- Data tables for viewing records
- Feature buttons for actions

## 🏗️ Project Structure

```
mini-ai-app-builder/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   └── styles/         # CSS files
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

### Requirements
- `POST /api/requirements/analyze` - Analyze app description
- `GET /api/requirements/:id` - Get specific requirement
- `GET /api/requirements` - List all requirements

### UI Generation
- `POST /api/ui/generate` - Generate UI from requirements
- `GET /api/ui/:requirementId` - Get generated UI

### Health Check
- `GET /api/health` - Server health status

## 🚀 Deployment

### Deploy to Render

#### Backend Deployment
1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Set build command: `cd server && npm install`
4. Set start command: `cd server && npm start`
5. Add environment variables:
   - `MONGODB_URI`
   - `HUGGING_FACE_API_KEY`
   - `NODE_ENV=production`

#### Frontend Deployment
1. Create a new Static Site on Render
2. Set build command: `cd client && npm install && npm run build`
3. Set publish directory: `client/build`
4. Add environment variable:
   - `REACT_APP_API_URL=https://your-backend-url.onrender.com/api`

## 🧪 Testing

### Manual Testing
1. Start both frontend and backend servers
2. Navigate to `http://localhost:3000`
3. Enter an app description
4. Verify requirement extraction
5. Generate and review the UI

### API Testing
Use tools like Postman or curl to test endpoints:

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test requirement analysis
curl -X POST http://localhost:5000/api/requirements/analyze \
  -H "Content-Type: application/json" \
  -d '{"description": "I want a task management app"}'
```

## 🔍 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Verify your MongoDB Atlas connection string
   - Check if your IP is whitelisted in MongoDB Atlas
   - Ensure the database user has proper permissions

2. **Hugging Face API Error**
   - Verify your API key is correct
   - Check if you have sufficient API credits
   - The service includes fallback parsing if AI fails

3. **CORS Issues**
   - Ensure the backend CORS is properly configured
   - Check if the frontend is making requests to the correct backend URL

4. **Port Conflicts**
   - Backend runs on port 5000 by default
   - Frontend runs on port 3000 by default
   - Change ports in respective `.env` files if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit your changes: `git commit -m 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) for the frontend framework
- [Express.js](https://expressjs.com/) for the backend framework
- [MongoDB](https://www.mongodb.com/) for the database
- [Hugging Face](https://huggingface.co/) for AI services
- [Lucide](https://lucide.dev/) for beautiful icons

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the API documentation
3. Open an issue on GitHub
4. Contact the development team

---

**Happy Building! 🚀**
