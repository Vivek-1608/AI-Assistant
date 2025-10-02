// src/App.js
import React, { useState, useEffect } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./redux/store";
import ResumeUpload from "./components/Interviewee/ResumeUpload";
import Chat from "./components/Interviewee/Chat";
import { startInterview, finishInterview, resetInterview } from "./redux/interviewSlice";
import { addCandidate } from "./redux/candidatesSlice";
import Dashboard from "./components/Interviewer/Dashboard";
import CandidateDetail from "./components/Interviewer/CandidateDetail";
import WelcomeBackModal from "./components/Interviewee/WelcomeBackModel";
import Navbar from "./components/Shared/Navbar";
import { calculateScore, generateSummary } from "./utils/scoring";

const AppContent = () => {
  const dispatch = useDispatch();
  const { currentProfile, inProgress } = useSelector((state) => state.interview);
  const [showChat, setShowChat] = useState(false);
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);
  const [activeTab, setActiveTab] = useState("interviewee"); // control tab via Navbar
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  // Show WelcomeBackModal only if an interview is already in progress
  useEffect(() => {
    if (inProgress) setShowWelcomeBack(true);
  }, [inProgress]);

  const handleResume = () => {
    setShowChat(true);
    setShowWelcomeBack(false);
  };

  const handleRestart = () => {
    dispatch(resetInterview());
    setShowChat(false);
    setShowWelcomeBack(false);
  };

  const handleProfileReady = (profile) => {
    dispatch(startInterview(profile));
    setShowChat(true);
  };

  // Navbar tab change
  const handleTabChange = (key) => {
    setActiveTab(key);
    setSelectedCandidate(null); // reset candidate detail if switching tab
  };

  // Candidate detail handlers
  const handleSelectCandidate = (candidate) => {
    setSelectedCandidate(candidate);
  };

  const handleBackToDashboard = () => {
    setSelectedCandidate(null);
  };

  const handleChatComplete = (answers) => {
    dispatch(finishInterview());
    const score = calculateScore(answers);
    const summary = generateSummary(answers, score);
    dispatch(addCandidate({ profile: currentProfile, answers, score, summary }));
    setShowChat(false);
  };

  return (
    <div style={{ backgroundColor: "#FFF8E1", minHeight: "100vh" }}>
      <Navbar setActiveTab={handleTabChange} activeTab={activeTab} />
      <div style={{ padding: "20px" }}>
        {/* Interviewee Tab */}
        {activeTab === "interviewee" &&
          (!showChat ? (
            <ResumeUpload onProfileReady={handleProfileReady} />
          ) : (
            <Chat profile={currentProfile} onComplete={handleChatComplete} />
          ))}

        {/* Interviewer Tab */}
        {activeTab === "interviewer" &&
          (selectedCandidate ? (
            <CandidateDetail
              candidate={selectedCandidate.profile}
              onBack={handleBackToDashboard}
            />
          ) : (
            <Dashboard onSelectCandidate={handleSelectCandidate} />
          ))}
      </div>

      {/* Welcome Back Modal */}
      {showWelcomeBack && (
        <WelcomeBackModal
          visible={showWelcomeBack}
          onResume={handleResume}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
};

const App = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <AppContent />
    </PersistGate>
  </Provider>
);

export default App;
