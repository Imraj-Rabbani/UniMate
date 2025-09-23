import React, { useState } from "react";

const CGPACalculator = () => {
  const [creditsCompleted, setCreditsCompleted] = useState("");
  const [currentCg, setCurrentCg] = useState("");
  const [numCourses, setNumCourses] = useState("");
  const [courses, setCourses] = useState([]);
  const [newCg, setNewCg] = useState(null);

  // handle number of courses input
const handleNumCourses = (e) => {
  setNumCourses(e.target.value);
  const n = parseInt(e.target.value);
  if (!isNaN(n) && n > 0) {
    // create separate objects for each course
    setCourses(Array.from({ length: n }, () => ({ grade: "", credit: "" })));
  } else {
    setCourses([]);
  }
};


  const handleCourseChange = (index, field, value) => {
    const updated = [...courses];
    updated[index][field] = value;
    setCourses(updated);
  };

  const calculateCgpa = () => {
    let totalGradePoints = 0;
    let totalNewCredits = 0;

    courses.forEach((c) => {
      const credit = parseFloat(c.credit);
      const grade = parseFloat(c.grade);
      if (!isNaN(credit) && !isNaN(grade)) {
        totalGradePoints += grade * credit;
        totalNewCredits += credit;
      }
    });

    const completedCredits = parseFloat(creditsCompleted);
    const currentCG = parseFloat(currentCg);

    if (isNaN(completedCredits) || isNaN(currentCG)) {
      alert("Enter valid completed credits and current CGPA");
      return;
    }

    const newCG = ((currentCG * completedCredits) + totalGradePoints) / (completedCredits + totalNewCredits);
    setNewCg(newCG.toFixed(2));
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", textAlign: "center" }}>
      <h2>CGPA Calculator</h2>

      <div>
        <input
          type="number"
          placeholder="Credits Completed"
          value={creditsCompleted}
          onChange={(e) => setCreditsCompleted(e.target.value)}
        />{" "}
        <br /><br />
        <input
          type="number"
          placeholder="Current CGPA"
          step="0.01"
          value={currentCg}
          onChange={(e) => setCurrentCg(e.target.value)}
        />{" "}
        <br /><br />
        <input
          type="number"
          placeholder="Number of new courses"
          value={numCourses}
          onChange={handleNumCourses}
        />{" "}
        <br /><br />
      </div>

      {courses.map((c, i) => (
        <div key={i}>
          <h4>Course {i + 1}</h4>
          <input
            type="number"
            placeholder="Course Credit"
            value={c.credit}
            onChange={(e) => handleCourseChange(i, "credit", e.target.value)}
          />{" "}
          <input
            type="number"
            placeholder="Course Grade/CG"
            step="0.01"
            value={c.grade}
            onChange={(e) => handleCourseChange(i, "grade", e.target.value)}
          />
          <br /><br />
        </div>
      ))}

      <button onClick={calculateCgpa}>Calculate New CGPA</button>

      {newCg && (
        <h3 style={{ marginTop: "20px" }}>Your New CGPA: {newCg}</h3>
      )}
    </div>
  );
};

export default CGPACalculator;
