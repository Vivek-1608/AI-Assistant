# 🤖 AI Interview Assistant

An AI-powered interview assistant built with **React**, **Redux**, and **Render Deployment**.  
It allows candidates to upload resumes, take automated AI interviews, and provides interviewers with a dashboard to view and manage candidate performance.

---

## 🚀 Features
- 📝 **Resume Upload** – Candidates can upload their profile/resume to begin.
- 💬 **AI Chat Interview** – Automated Q&A chat session for candidates.
- 📊 **Scoring & Summary** – Automatic evaluation of candidate answers with a summary.
- 👤 **Interviewer Dashboard** – View candidate details, scores, and summaries.
- 🔍 **View Details** – Inspect candidate responses in detail.
- ❌ **Delete Candidates** – Remove candidates from the dashboard.
- 💾 **Persistent State** – State is stored using Redux Persist (survives refresh).
- 🌐 **Deployed on Render** – Live frontend hosted on Render.

---

## 🛠️ Tech Stack
- **Frontend:** React, Redux Toolkit, Redux Persist  
- **UI:** Ant Design + Custom Styling  
- **Deployment:** Render 

---

## 📂 Project Structure  
AI-Assistant/  
│── src/   
│ ├── components/  
│ │ ├── Interviewee/ # Resume Upload + Chat  
│ │ ├── Interviewer/ # Dashboard, View Details  
│ │ └── Shared/ # Navbar, Common UI  
│ ├── redux/ # Redux slices and store  
│ ├── App.js # Main app with Interviewee/Interviewer tabs  
│ └── index.js # Entry point  
│── public/  
│── package.json  
│── README.md  

---

## ⚡ Getting Started  

1. Clone the Repository  
git clone https://github.com/Vivek-1608/AI-Assistant.git  
cd AI-Assistant  

2. Install Dependencies  
npm install  

4. Run Locally  
npm start  
The app will be available at http://localhost:3000  

5. Build for Production  
npm run build  

🌍 Deployment  
The app is deployed on Render.  
👉 Live Link: https://ai-assistant4.onrender.com/  

📌 Future Improvements  
AI-based question generation  
Advanced analytics for interviewers  
Authentication (separate interviewer & candidate login)  
Backend integration for storing results in a database  
