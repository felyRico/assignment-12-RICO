import React from "react";
import { Table } from "antd";
import "antd/dist/reset.css";


export default function TablePaginationPage() {
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Class",
      dataIndex: "class",
      key: "class",
    },
    {
      title: "Score",
      dataIndex: "score",
      key: "score",
      sorter: (a, b) => a.score - b.score,
    },
  ];

  const dataSource = [
    { key: "1", name: "John Ant (D)", class: "10A", score: 88 },
    { key: "2", name: "John Book", class: "10B", score: 76 },
    { key: "3", name: "John Cook", class: "10A", score: 92 },
    { key: "4", name: "John Dafoe", class: "10C", score: 65 },
    { key: "5", name: "John Egg", class: "10B", score: 81 },
    { key: "6", name: "John Foo", class: "10A", score: 74 },
    { key: "7", name: "John Gag", class: "10C", score: 95 },
    { key: "8", name: "John He (Man)", class: "10B", score: 69 },
    { key: "9", name: "John Intelligent", class: "10A", score: 83 },
    { key: "10", name: "John Johnson", class: "10C", score: 78 },
  ];

  return (
    <div style={{ padding: "1.5rem" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "600", marginBottom: "16px" }}>
        Student Scores — Pagination Example
      </h1>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{ pageSize: 5 }}
        rowKey={(record) => record.key}
      />
    </div>
  );
}