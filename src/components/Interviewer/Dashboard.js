// src/components/Interviewer/Dashboard.js
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Table, Input, Button, Space, Card } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { deleteCandidate } from "../../redux/candidatesSlice"; // Import delete action

const InterviewerDashboard = ({ onSelectCandidate }) => {
  const dispatch = useDispatch();
  const candidates = useSelector((state) => state.candidates.list);
  const [searchText, setSearchText] = useState("");
  const [searchedColumn, setSearchedColumn] = useState("");

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters) => {
    clearFilters();
    setSearchText("");
  };

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{ marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Search
          </Button>
          <Button
            onClick={() => clearFilters && handleReset(clearFilters)}
            size="small"
            style={{ width: 90 }}
          >
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
        : "",
  });

  const handleDelete = (key) => {
    dispatch(deleteCandidate(key));
  };

  const columns = [
    {
      title: "Name",
      dataIndex: ["profile", "name"],
      key: "name",
      sorter: (a, b) => a.profile.name.localeCompare(b.profile.name),
      ...getColumnSearchProps("profile.name"),
    },
    {
      title: "Email",
      dataIndex: ["profile", "email"],
      key: "email",
      ...getColumnSearchProps("profile.email"),
    },
    {
      title: "Phone",
      dataIndex: ["profile", "phone"],
      key: "phone",
    },
    {
      title: "Score",
      dataIndex: "score",
      key: "score",
      sorter: (a, b) => a.score - b.score,
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => onSelectCandidate(record)}>
            View Details
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record.key)}>
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: "20px", backgroundColor: "#FFF9E6", minHeight: "100vh" }}>
      <Card
        title="Candidate Dashboard"
        style={{ backgroundColor: "#FFF3CC", borderRadius: "10px", marginBottom: "20px" }}
      >
        <Table
          columns={columns}
          dataSource={candidates.map((c, i) => ({ ...c, key: i }))}
          pagination={{ pageSize: 5 }}
          rowKey="key"
        />
      </Card>
    </div>
  );
};

export default InterviewerDashboard;
