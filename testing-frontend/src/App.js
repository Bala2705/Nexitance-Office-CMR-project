import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PendingTests from "./components/PendingTests";
import TestDetail from "./components/TestDetail";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<PendingTests />} />
          <Route path="/test/:taskId" element={<TestDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;