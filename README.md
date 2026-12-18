# 🚀 PrepAI Studio – AI-Powered Career Development Platform

<p align="center">
  <strong>Your AI-Powered Companion for Career Growth and Placement Preparation</strong>
</p>

<p align="center">
  An intelligent career preparation platform that brings resume analysis, aptitude practice, interview preparation, portfolio development and personalized career guidance into one place.
</p>

---

## 📌 About the Project

**PrepAI Studio** is a full-stack AI-powered career development platform designed to help students and fresh graduates prepare for internships, placements and professional opportunities.

The platform combines modern web technologies with Generative AI to provide a centralized and personalized career preparation experience.

Instead of using multiple applications for resume building, aptitude practice, interview preparation, skill management and career guidance, students can access these functionalities through a single platform.

PrepAI Studio integrates Google's Gemini API to generate intelligent responses, analyse resume information and create practice questions. It also maintains user-specific academic and professional information using MongoDB, allowing information to be reused across different modules.

**The main goal is to make career preparation smarter, more organized and personalized.**

---

## ✨ Key Features

### 🤖 1. AI Resume Analyzer
- Upload and analyse resumes.
- Generate AI-powered resume feedback.
- Identify strengths and weaknesses.
- Evaluate resume content using ATS-style analysis.
- Receive suggestions for improving resume quality.
- Identify missing skills and improvement opportunities.

### 💬 2. AI Career Assistant
- Conversational AI-based career guidance.
- Ask questions about internships, placements and career paths.
- Get resume and interview preparation suggestions.
- Receive guidance on technical skills and professional development.
- Designed to incorporate user profile context for personalized responses.

### 🎯 3. AI Interview Preparation
- Generate interview questions using Gemini.
- Generate questions based on resume content.
- Support technical and general interview preparation.
- Help students practise commonly relevant interview topics.

### 🧠 4. AI-Powered Aptitude Practice
- Generate questions dynamically using Gemini.
- Select a target company.
- Choose a question category.
- Select difficulty levels: Easy, Medium and Hard.
- Generate 5, 10 or 15 questions.
- Get four multiple-choice options per question.
- View correct answers and explanations.
- Track quiz scores and accuracy.

**Supported company practice selections:**
- Google
- Microsoft
- Amazon
- TCS
- Infosys
- Wipro
- Cognizant
- Accenture
- All Companies

*Questions are AI-generated practice questions inspired by common placement-test patterns, not verified actual company examination questions.*

### 🌐 5. Portfolio Development
- Generate a structured professional portfolio using stored profile information.
- Display educational qualifications.
- Showcase CGPA and academic details.
- Display technical skills and projects.
- Integrate GitHub, LinkedIn and portfolio links.
- Maintain synchronized profile information.

### 💻 6. Skills Management
- Add and remove technical skills.
- Organize skills into categories.
- Maintain proficiency levels.
- Store skills in the database.
- Reuse skill information in the portfolio.

### 📂 7. Projects Management
- Maintain personal and academic projects.
- Store project descriptions and technology stacks.
- Organize project information.
- Display projects in the professional portfolio.

### 📊 8. CGPA Calculator
- Calculate semester SGPA and overall CGPA.
- Maintain academic performance information.
- Support academic progress tracking.

### 🗺️ 9. Career Roadmap
- Explore career preparation paths.
- Identify skills required for desired job roles.
- Organize learning activities and milestones.
- Support structured career development.

### 💼 10. Job Finder
- Designed to help students discover relevant job and internship opportunities.
- Intended to support career-oriented opportunity discovery.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Communication | Axios |
| AI Integration | Google Gemini API |
| AI SDK | @google/generative-ai |
| Authentication | JWT |
| File Management | Cloudinary |
| API Testing | Postman |
| Development | VS Code, Git, GitHub |

---

## 🧠 Artificial Intelligence Integration

PrepAI Studio uses Generative AI to provide intelligent career preparation features.

### Google Gemini API

The application integrates Google's Gemini API through the backend.

The Gemini model used in the existing question-generation service is:

`gemini-2.5-flash-lite`

The AI integration supports functionalities such as:

- Resume analysis.
- Interview question generation.
- Aptitude question generation.
- Conversational career assistance.

The application uses a pre-trained Gemini model through API integration rather than training a Large Language Model from scratch.

### Large Language Models (LLMs)

Large Language Models are AI models capable of understanding natural-language input and generating human-like responses.

In PrepAI Studio, Gemini acts as the language-generation engine for AI-powered functionalities.

### Retrieval-Augmented Generation (RAG)

RAG is an architectural enhancement intended for the AI Career Assistant.

The proposed RAG pipeline consists of:

1. Collecting career-related documents and knowledge resources.
2. Dividing documents into smaller chunks.
3. Generating embeddings using an embedding model.
4. Storing embeddings in a vector database.
5. Converting user queries into embeddings.
6. Retrieving relevant information through similarity search.
7. Combining retrieved information with user context.
8. Sending the augmented prompt to Gemini for response generation.

RAG can help provide relevant external information and improve context-aware career assistance without retraining the LLM.

**Note:** The complete embedding, vector storage and retrieval pipeline is a planned enhancement unless separately implemented and tested.

---

## 🏗️ System Architecture

PrepAI Studio follows a client-server architecture.

```text
                 USER
                   |
                   v
          REACT FRONTEND
           + TYPESCRIPT
                   |
                   v
                AXIOS
                   |
                   v
          EXPRESS.JS BACKEND
                   |
          NODE.JS APPLICATION
                   |
          +--------+--------+
          |                 |
          v                 v
     MONGODB ATLAS      GEMINI API
          |                 |
          v                 v
    USER DATA         AI GENERATED
    PROFILE           RESPONSES
    SKILLS            RESUME ANALYSIS
    PROJECTS          INTERVIEW QUESTIONS
    EDUCATION         APTITUDE QUESTIONS
          |                 |
          +--------+--------+
                   |
                   v
           BACKEND RESPONSE
                   |
                   v
            REACT FRONTEND
                   |
                   v
             USER OUTPUT
```

### Application Workflow

1. The user registers or logs into the platform.
2. The user maintains personal, academic and professional information.
3. React sends API requests through Axios.
4. Express routes receive and process requests.
5. MongoDB stores and retrieves application data.
6. For AI-related features, the backend sends prompts to Gemini.
7. The generated responses are returned to the frontend.
8. Users interact with the generated content through the application interface.

---

## 👤 User Profile and Personalization

The profile module maintains important user information.

Example profile fields include:

- Name
- Email
- Phone
- Bio
- Target Role
- Experience
- College
- Degree
- CGPA
- Graduation Year
- Location
- LinkedIn
- GitHub
- Portfolio

This information is stored in MongoDB and retrieved through backend APIs.

The profile information is also used by the portfolio module.

The AI Career Assistant can be enhanced to retrieve relevant profile information and include it as context when sending prompts to Gemini.

---

## 📁 Project Structure

### Frontend

```text
frontend/
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── chat/
│   │   └── ui/
│   │
│   ├── pages/
│   │
│   ├── services/
│   │
│   ├── contexts/
│   │
│   ├── hooks/
│   │
│   ├── lib/
│   │
│   └── App.tsx
│
├── public/
├── package.json
└── vite.config.ts
```

### Backend

```text
backend/
│
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   ├── gemini.ts
│   │   └── cloudinary.ts
│   │
│   ├── controllers/
│   │   ├── authcontroller.ts
│   │   ├── interviewcontroller.ts
│   │   ├── resumecontroller.ts
│   │   ├── usercontroller.ts
│   │   └── aptitudecontroller.ts
│   │
│   ├── middleware/
│   │
│   ├── models/
│   │
│   ├── routes/
│   │   ├── authroutes.ts
│   │   ├── interviewroute.ts
│   │   ├── resum eroutes.ts
│   │   ├── userroutes.ts
│   │   └── aptituderoute.ts
│   │
│   ├── services/
│   │   ├── atsscore.ts
│   │   ├── care erchatservice.ts
│   │   ├── geminiservices.ts
│   │   ├── interviewgenerator.ts
│   │   ├── interviewservice.ts
│   │   ├── resumeparser.ts
│   │   └── aptitudegenerator.ts
│   │
│   ├── utils/
│   │
│   ├── app.ts
│   └── server.ts
│
├── package.json
└── .env
```

*The structure above is illustrative. Adjust file names and folders to match the actual repository before publishing.*

---

## ⚙️ Installation and Setup

Follow these steps to run PrepAI Studio locally.

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account
- Google Gemini API key
- Git
- Visual Studio Code

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd prepai-studio
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Configure frontend environment variables

Create a `.env` file inside the frontend directory.

```env
VITE_API_BASE_URL=http://localhost:5000
```

Change the URL according to your backend configuration.

### 4. Install backend dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 5. Configure backend environment variables

Create a `.env` file inside the backend directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

GEMINI_API_KEY=your_gemini_api_key

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Use the exact environment variable names required by your existing backend configuration.

### 6. Start the backend

```bash
npm run dev
```

If your `package.json` uses a different development script, use that script instead.

### 7. Start the frontend

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## 🔐 Environment Variables and Security

Never upload API keys, passwords or database credentials to GitHub.

Add the following entries to `.gitignore`:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
build/
coverage/
```

Create `.env.example` files containing placeholder values so other developers know which environment variables are required.

---

## 🧪 Testing

The application can be tested using:

**Postman**
- Authentication API testing.
- User profile API testing.
- Profile update verification.
- Resume analysis API testing.
- Gemini-powered question generation testing.

**Frontend Testing**
- User registration and login.
- Profile information updates.
- Skills and projects management.
- Portfolio information display.
- Aptitude question generation.
- AI response display.

---

## 📸 Screenshots

Add screenshots of your actual application to a `screenshots/` directory.

Suggested screenshots:

| Screenshot | Description |
|---|---|
| dashboard.png | Main application dashboard |
| resume-analysis.png | AI resume analysis |
| aptitude.png | AI aptitude practice |
| interview.png | Interview preparation |
| ai-career-chat.png | AI Career Assistant |
| portfolio.png | Professional portfolio |
| cgpa.png | CGPA calculator |
| roadmap.png | Career roadmap |
| profile.png | User profile management |

Example Markdown:

```md
## Application Preview

![PrepAI Dashboard](screenshots/dashboard.png)

![AI Resume Analysis](screenshots/resume-analysis.png)

![AI Aptitude Practice](screenshots/aptitude.png)

![AI Career Assistant](screenshots/ai-career-chat.png)
```

---

## 🚀 Future Enhancements

- Complete RAG pipeline with embedding generation and vector search.
- Context-aware
- 
