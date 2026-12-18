# 🚀 PrepAI Studio
### AI-Powered Career Development & Placement Preparation Platform

<p align="center">
  <strong>Prepare Smarter. Build Better. Grow Faster.</strong>
</p>

PrepAI Studio is a full-stack AI-powered career development platform designed to help students and fresh graduates prepare for internships, placements and professional opportunities.

It brings multiple career preparation tools into one centralized platform, including AI resume analysis, aptitude practice, interview preparation, portfolio development, skill management, CGPA calculation and personalized career guidance.

The platform integrates Google's Gemini API to provide intelligent content generation and AI-powered assistance while MongoDB maintains persistent user and professional information.

---

## 🌟 Key Features

### 🤖 1. AI Resume Analyzer
- Upload and analyse resumes.
- AI-powered resume evaluation.
- Identify strengths and weaknesses.
- ATS-style resume scoring.
- Receive suggestions for improving resume quality.
- Identify missing skills and improvement opportunities.

### 💬 2. AI Career Assistant
- Conversational AI-based career guidance.
- Ask questions about placements, internships and career paths.
- Get resume and interview preparation suggestions.
- Receive technical skill-development recommendations.
- Designed to support personalized responses using user profile context.

### 🎯 3. AI Interview Preparation
- Generate interview questions using Google Gemini.
- Generate questions based on resume content.
- Support technical and general interview preparation.
- Help students practise relevant interview topics.

### 🧠 4. AI-Powered Aptitude Practice
- Dynamically generate aptitude questions using Gemini.
- Select a target company.
- Choose a question category.
- Select Easy, Medium or Hard difficulty.
- Generate 5, 10 or 15 questions.
- Four multiple-choice options per question.
- Display correct answers and explanations.
- Calculate quiz scores and accuracy.

**Company practice options:**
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
- Build a structured professional portfolio.
- Display personal and educational information.
- Showcase CGPA, technical skills and projects.
- Integrate GitHub, LinkedIn and portfolio links.
- Retrieve information from the user's stored profile.

### 💻 6. Skills Management
- Add and remove technical skills.
- Organize skills into categories.
- Maintain proficiency levels.
- Store skills in MongoDB.
- Reuse skill information in the portfolio.

### 📂 7. Projects Management
- Maintain academic and personal projects.
- Store project descriptions.
- Maintain technology stack information.
- Display projects in the professional portfolio.

### 📊 8. CGPA Calculator
- Calculate semester SGPA and overall CGPA.
- Maintain academic performance information.
- Track academic progress.

### 🗺️ 9. Career Roadmap
- Explore career preparation paths.
- Identify skills required for desired job roles.
- Organize learning activities and milestones.
- Support structured career development.

### 💼 10. Job Finder
- Career-oriented job and internship discovery.
- Designed to help students explore relevant opportunities.

---

## 🛠️ Technology Stack

| Category | Technologies |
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
| Gemini SDK | @google/generative-ai |
| Authentication | JSON Web Token (JWT) |
| File Management | Cloudinary |
| API Testing | Postman |
| Development Tools | VS Code, Git, GitHub |

---

## 🧠 Artificial Intelligence Integration

### Google Gemini API

PrepAI Studio integrates Google's Gemini API to provide Generative AI capabilities.

The existing interview-generation service uses:

**Model:** `gemini-2.5-flash-lite`

Gemini is used as the AI generation engine for functionalities such as:
- Resume analysis.
- Interview question generation.
- Aptitude question generation.
- Career-related conversational assistance.

The application uses a pre-trained Large Language Model through API integration rather than training a model from scratch.

### Large Language Models (LLMs)

Large Language Models are advanced AI models trained on large amounts of textual data. They can understand natural-language queries, process contextual information and generate human-like responses.

In PrepAI Studio, Gemini acts as the language-generation engine for AI-powered functionalities.

### Retrieval-Augmented Generation (RAG)

Retrieval-Augmented Generation is an architecture that combines information retrieval with Large Language Models.

The proposed RAG architecture for PrepAI Studio aims to retrieve relevant career-related information from external knowledge sources and provide it to Gemini as additional context.

The RAG workflow consists of:

1. Collecting career-related documents and resources.
2. Dividing documents into smaller chunks.
3. Generating embeddings using an embedding model.
4. Storing embeddings in a vector database.
5. Converting user queries into embeddings.
6. Retrieving relevant information through similarity search.
7. Combining retrieved information with user-specific context.
8. Sending the augmented prompt to Gemini.
9. Generating a context-aware response.

**Important:** RAG is an architectural enhancement for the platform. The complete embedding generation, vector storage and retrieval pipeline should be considered under development until implemented and tested.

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
             NODE.JS SERVER
                    |
           +--------+--------+
           |                 |
           v                 v
      MONGODB ATLAS      GEMINI API
           |                 |
           v                 v
      USER PROFILES       AI RESPONSES
      EDUCATION           RESUME ANALYSIS
      SKILLS              INTERVIEW QUESTIONS
      PROJECTS            APTITUDE QUESTIONS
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

1. Users register and log in.
2. Users maintain personal, academic and professional information.
3. React sends API requests using Axios.
4. Express routes receive and process requests.
5. MongoDB stores and retrieves application information.
6. For AI-related requests, the backend communicates with Gemini.
7. The generated response is returned to the frontend.
8. Users interact with the results through the application.

---

## 👤 User Profile and Personalization

The profile module stores important user information in MongoDB.

Profile information includes:

- Name and email.
- Phone number.
- Bio.
- Target role.
- Experience.
- College and degree.
- CGPA.
- Graduation year.
- Location.
- LinkedIn profile.
- GitHub profile.
- Portfolio URL.

This information is retrieved through backend APIs and reused in the portfolio module.

The AI Career Assistant is designed to use relevant profile information as contextual input for personalized career guidance.

### Example

A student has the following profile:

| Field | Information |
|---|---|
| Degree | B.Tech CSE |
| Target Role | Full Stack Developer |
| Skills | React, Node.js, MongoDB |
| Experience | Fresher |
| Projects | AI Career Platform |

If the student asks, "What should I learn next?", the backend can retrieve relevant profile information from MongoDB and include it in the prompt sent to Gemini.

This allows the AI to generate a response based on the student's existing skills and career objectives.

---

## 🔄 Frontend and Backend Communication

The application uses REST APIs to connect the frontend and backend.

**Frontend:** React and TypeScript.

**Backend:** Node.js and Express.js.

**Communication:** Axios and HTTP requests.

**Database:** MongoDB Atlas.

**AI Service:** Google Gemini API.

### Example Communication Flow

```text
React Component
      |
      v
Axios HTTP Request
      |
      v
Express API Route
      |
      v
Controller
      |
      v
Service Layer
      |
      +-------> MongoDB
      |
      +-------> Gemini API
      |
      v
JSON Response
      |
      v
React Interface
```

The Gemini API key is maintained on the backend using environment variables instead of being exposed in the frontend.

---

## 📁 Backend Project Structure

```text
backend/
│
├── src/
│   ├── config/
│   │   ├── cloudinary.ts
│   │   ├── db.ts
│   │   └── gemini.ts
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
│   │   ├── resumeroutes.ts
│   │   ├── userroutes.ts
│   │   └── aptituderoute.ts
│   │
│   ├── services/
│   │   ├── atsscore.ts
│   │   ├── careerchatservice.ts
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

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB Atlas account
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd prepai-studio
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Backend Environment Variables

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

Use the exact variable names configured in your backend.

### 4. Start the Backend

```bash
npm run dev
```

### 5. Configure the Frontend

Set the backend URL in the frontend environment configuration:

```env
VITE_API_BASE_URL=http://localhost:5000
```

### 6. Install Frontend Dependencies

Open a separate terminal in the frontend project directory and run:

```bash
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## 🔐 Security

- Keep API keys in backend environment variables.
- Never expose Gemini API keys in frontend code.
- Never upload `.env` files to GitHub.
- Use secure authentication and protected API routes.
- Validate incoming API requests.
- Protect user information and uploaded documents.

---

## 🧪 Testing

The application can be tested using Postman and the frontend interface.

| Test Case | Expected Behaviour |
|---|---|
| User Registration | Account creation |
| User Login | Authentication |
| Profile Retrieval | Stored information displayed |
| Profile Update | Updated data saved |
| Skills Management | Skills added or removed |
| Portfolio Display | Profile information displayed |
| Resume Analysis | AI-generated feedback |
| Interview Generation | AI-generated questions |
| Aptitude Generation | AI-generated MCQs |
| CGPA Calculation | Academic calculation |

---

## 🚀 Future Enhancements

- Complete RAG pipeline with embedding generation and vector search.
- Personalized AI Career Assistant using profile context and external knowledge.
- Multi-agent AI architecture for specialized career assistance.
- Real-time job and internship recommendations.
- AI-powered mock interviews with answer evaluation.
- Voice-based interview practice.
- Advanced skill-gap analysis.
- Personalized learning roadmaps.
- Portfolio PDF export and sharing.
- Advanced placement preparation analytics.

---

## 🎯 Project Impact

PrepAI Studio aims to simplify career preparation by combining traditional placement preparation tools with Generative AI.

It provides a unified environment where students can manage professional information, evaluate resumes, practise aptitude questions, prepare for interviews and explore career opportunities.

The project demonstrates the practical integration of full-stack web development, database management and Artificial Intelligence in a real-world career development application.

---

## 👨‍💻 Developer

**Bhumik Desai**

Computer Science and Engineering – AI/ML

Veer Surendra Sai University of Technology (VSSUT), Burla

**Project:** PrepAI Studio

---

## 📄 License

This project is developed for educational and career development purposes.

---

<p align="center">
  <strong>PrepAI Studio</strong>
  <br/>
  Prepare Smarter. Build Better. Grow Faster. 🚀
</p>
