import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    studentId: "",
    location: "",
    password: "",
  });

  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1 = register form, 2 = otp form
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    setTimeout(() => {
    navigate("/homepage"); // replace with your route for HopePage
}, 1500);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", form);
      setMessage(res.data.msg);
      setStep(2); // move to OTP step
    } catch (err) {
      setMessage(err.response?.data?.msg || "Registration failed");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", {
        email: form.email,
        otp,
      });
      setMessage(res.data.msg);
      setStep(1);
      setForm({ name: "", email: "", phone: "", studentId: "", location: "", password: "" });
      setOtp("");
    } catch (err) {
      setMessage(err.response?.data?.msg || "OTP verification failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>Register</h2>

      {step === 1 && (
        <form onSubmit={handleRegister}>
          <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required /><br /><br />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required /><br /><br />
          <input type="text" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required /><br /><br />
          <input type="text" name="studentId" placeholder="Student ID" value={form.studentId} onChange={handleChange} required /><br /><br />
          <input type="text" name="location" placeholder="Location" value={form.location} onChange={handleChange} required /><br /><br />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required /><br /><br />
          <button type="submit">Send Verification Code</button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOtp}>
          <p>Enter the code sent to your email:</p>
          <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} required /><br /><br />
          <button type="submit">Verify & Register</button>
        </form>
      )}

      {message && <p style={{ marginTop: "20px" }}>{message}</p>}
    </div>
  );
}
