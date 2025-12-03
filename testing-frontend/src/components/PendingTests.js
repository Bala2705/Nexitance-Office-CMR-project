import React, { useEffect, useState } from "react";
import { API } from "../api";
import { Link } from "react-router-dom";
import Loader from "./Loader";

export default function PendingTests() {
  const [tasks, setTasks] = useState(null);

  useEffect(() => {
    fetch(API.pending)
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  if (!tasks) return <Loader />;

  return (
    <div>
      <h2 className="page-title">Pending Tests</h2>
      <div className="grid">
        {tasks.length === 0 ? (
          <p className="empty">No pending tasks 🎉</p>
        ) : (
          tasks.map((task) => (
            <div className="card" key={task.task_id}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <p className="status approved">Approved</p>
              <Link to={`/test/${task.task_id}`} className="btn">Test Now →</Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}