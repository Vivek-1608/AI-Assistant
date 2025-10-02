import React from "react";
import { Modal, Button } from "antd";

const WelcomeBackModal = ({ visible, onResume, onRestart }) => {
  if (!visible) return null; // don't render if not visible

  return (
    <Modal
      open={visible}
      title="Welcome Back!"
      closable={false}
      footer={null}
      bodyStyle={{
        backgroundColor: "#fff8e1", // light cream
        borderRadius: "8px",
        padding: "20px",
      }}
    >
      <p>You have an unfinished interview. Would you like to resume or restart?</p>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
        <Button onClick={onRestart}>Restart</Button>
        <Button type="primary" onClick={onResume}>Resume</Button>
      </div>
    </Modal>
  );
};

export default WelcomeBackModal;
