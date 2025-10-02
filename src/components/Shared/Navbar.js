// src/components/Shared/Navbar.js
import React from "react";
import { Menu, Layout } from "antd";
import { UserOutlined, TeamOutlined } from "@ant-design/icons";

const { Header } = Layout;

const Navbar = ({ activeTab, setActiveTab }) => {
  return (
    <Header
      style={{
        display: "flex",
        alignItems: "center",
        backgroundColor: "#FFF3CC", // light cream
        padding: "0 20px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "20px", marginRight: "50px" }}>
        AI Interview Assistant
      </div>
      <Menu
        theme="light"
        mode="horizontal"
        selectedKeys={[activeTab]}
        style={{ backgroundColor: "#FFF3CC", flex: 1 }}
      >
        <Menu.Item
          key="interviewee"
          icon={<UserOutlined />}
          onClick={() => setActiveTab("interviewee")}
        >
          Interviewee
        </Menu.Item>
        <Menu.Item
          key="interviewer"
          icon={<TeamOutlined />}
          onClick={() => setActiveTab("interviewer")}
        >
          Interviewer
        </Menu.Item>
      </Menu>
    </Header>
  );
};

export default Navbar;
