import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/register.jsx";
import HomePage from "./pages/homepage.jsx";
import CGPACalculator from "./pages/cgpa.jsx";
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/cgpa" element={<CGPACalculator />} />
      </Routes>
    </Router>
  );
}

