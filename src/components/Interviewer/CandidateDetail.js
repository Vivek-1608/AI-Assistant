// src/components/Interviewer/CandidateDetail.js
import React from "react";
import { Card, List, Button } from "antd";

const CandidateDetail = ({ candidate, onBack }) => {
  if (!candidate)
    return <div style={{ padding: "20px" }}>Select a candidate from the dashboard.</div>;

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#FFF9E6",
        minHeight: "100vh",
      }}
    >
      <Button onClick={onBack} style={{ marginBottom: "20px" }}>
        ← Back to Dashboard
      </Button>

      <Card
        title="Candidate Profile"
        style={{
          marginBottom: "20px",
          backgroundColor: "#FFF3CC",
          borderRadius: "10px",
        }}
      >
        <p>
          <b>Name:</b> {candidate.name || "N/A"}
        </p>
        <p>
          <b>Email:</b> {candidate.email || "N/A"}
        </p>
        <p>
          <b>Phone:</b> {candidate.phone || "N/A"}
        </p>
      </Card>

      <Card
        title="Interview Q&A"
        style={{
          marginBottom: "20px",
          backgroundColor: "#FFF3CC",
          borderRadius: "10px",
        }}
      >
        {candidate.answers && candidate.answers.length > 0 ? (
          <List
            dataSource={candidate.answers}
            renderItem={(item, index) => (
              <List.Item style={{ flexDirection: "column", alignItems: "flex-start" }}>
                <p>
                  <b>Q{index + 1} ({item.difficulty}):</b> {item.question}
                </p>
                <p>
                  <b>Answer:</b> {item.answer}
                </p>
              </List.Item>
            )}
          />
        ) : (
          <p>No answers recorded.</p>
        )}
      </Card>

      {candidate.summary && (
        <Card
          title="Summary / Score"
          style={{ backgroundColor: "#FFF3CC", borderRadius: "10px" }}
        >
          <p>{candidate.summary}</p>
        </Card>
      )}
    </div>
  );
};

export default CandidateDetail;
