import React, { useEffect, useState } from "react";
import { API } from "../api";
import { useParams, useNavigate } from "react-router-dom";
import Loader from "./Loader";

export default function TestDetail() {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [testStatus, setTestStatus] = useState("Passed");
  const [remarks, setRemarks] = useState("");
  const [bugReport, setBugReport] = useState("");
  const [snapshot, setSnapshot] = useState(null);

  useEffect(() => {
    fetch(API.taskDetails(taskId))
      .then((res) => res.json())
      .then((data) => setTask(data));
  }, [taskId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("task", taskId);
    fd.append("tested_by", 1);
    fd.append("test_status", testStatus);
    fd.append("remarks", remarks);
    fd.append("bug_report", bugReport);
    if (snapshot) fd.append("snapshot", snapshot);

    const res = await fetch(API.submitTest, {
      method: "POST",
      body: fd,
    });

    if (res.ok) {
      alert("Test result submitted!");
      navigate("/");
    }
  };

  if (!task) return <Loader />;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <h2>{task.title}</h2>
        <p>{task.description}</p>

        {task.employee_snapshot && (
          <p>
            Employee Snapshot:{" "}
            <a className="link" href={task.employee_snapshot} target="_blank" rel="noreferrer">View Image</a>
          </p>
        )}

        <form className="form" onSubmit={handleSubmit}>
          <label>Status</label>
          <select value={testStatus} onChange={(e) => setTestStatus(e.target.value)}>
            <option value="Passed">Passed</option>
            <option value="Failed">Failed</option>
          </select>

          <label>Remarks</label>
          <textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} />

          <label>Bug Report</label>
          <textarea value={bugReport} onChange={(e) => setBugReport(e.target.value)} />

          <label>Upload Snapshot</label>
          <input type="file" onChange={(e) => setSnapshot(e.target.files[0])} />

          <button className="btn submit-btn" type="submit">Submit Test</button>
        </form>
      </div>
    </div>
  );
}