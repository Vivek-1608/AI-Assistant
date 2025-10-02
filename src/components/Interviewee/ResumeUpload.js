// src/components/Interviewee/ResumeUpload.js
import React, { useState } from "react";
import { Button, Input, Modal, Upload, message, Card } from "antd";
import { parsePDF, parseDOCX, extractFields } from "../../utils/resumeParser";
import { UploadOutlined } from "@ant-design/icons";

const ResumeUpload = ({ onProfileReady }) => {
  const [file, setFile] = useState(null);
  const [missingFields, setMissingFields] = useState({});
  const [profile, setProfile] = useState({ name: "", email: "", phone: "" });

  const handleFileChange = (file) => {
    setFile(file);
    return false; // prevent auto upload
  };

  const handleParse = async () => {
    if (!file) return message.error("Please upload a resume file.");

    let text = "";
    try {
      if (file.type === "application/pdf") text = await parsePDF(file);
      else if (
        file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        text = await parseDOCX(file);
      } else {
        return message.error("Unsupported file format.");
      }

      const fields = extractFields(text);
      const missing = {};
      if (!fields.name) missing.name = "";
      if (!fields.email) missing.email = "";
      if (!fields.phone) missing.phone = "";

      setProfile(fields);
      setMissingFields(missing);

      if (Object.keys(missing).length === 0) onProfileReady(fields);
    } catch (err) {
      console.error(err);
      message.error("Failed to parse the resume.");
    }
  };

  const handleMissingSubmit = () => {
    const updatedProfile = { ...profile, ...missingFields };
    setProfile(updatedProfile);
    onProfileReady(updatedProfile);
  };

  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        backgroundColor: "#fffbea",
        minHeight: "80vh",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "600px",
          backgroundColor: "#fff9e6",
          border: "1px solid #d4b483",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            color: "#8b6d3b",
            marginBottom: "20px",
            textAlign: "center",
            fontWeight: "600",
          }}
        >
          Upload Your Resume
        </h2>

        <Upload beforeUpload={handleFileChange} maxCount={1}>
          <Button
            icon={<UploadOutlined />}
            style={{
              backgroundColor: "#f5e1a4",
              color: "#000",
              border: "1px solid #d4b483",
              width: "100%",
              borderRadius: "8px",
              marginBottom: "15px",
            }}
          >
            Upload Resume (PDF/DOCX)
          </Button>
        </Upload>

        <Button
          type="primary"
          onClick={handleParse}
          style={{
            backgroundColor: "#f5e1a4",
            borderColor: "#d4b483",
            color: "#000",
            width: "100%",
            borderRadius: "8px",
          }}
        >
          Parse Resume
        </Button>

        {Object.keys(missingFields).length > 0 && (
          <Modal
            open={true}
            title="Missing Fields"
            onOk={handleMissingSubmit}
            closable={false}
            okButtonProps={{
              style: {
                backgroundColor: "#f5e1a4",
                borderColor: "#d4b483",
                color: "#000",
              },
            }}
          >
            {missingFields.name !== undefined && (
              <Input
                placeholder="Enter Name"
                value={missingFields.name}
                onChange={(e) =>
                  setMissingFields({ ...missingFields, name: e.target.value })
                }
                style={{
                  marginBottom: "10px",
                  borderRadius: "6px",
                  borderColor: "#d4b483",
                }}
              />
            )}
            {missingFields.email !== undefined && (
              <Input
                placeholder="Enter Email"
                value={missingFields.email}
                onChange={(e) =>
                  setMissingFields({ ...missingFields, email: e.target.value })
                }
                style={{
                  marginBottom: "10px",
                  borderRadius: "6px",
                  borderColor: "#d4b483",
                }}
              />
            )}
            {missingFields.phone !== undefined && (
              <Input
                placeholder="Enter Phone"
                value={missingFields.phone}
                onChange={(e) =>
                  setMissingFields({ ...missingFields, phone: e.target.value })
                }
                style={{
                  borderRadius: "6px",
                  borderColor: "#d4b483",
                }}
              />
            )}
          </Modal>
        )}
      </Card>
    </div>
  );
};

export default ResumeUpload;
