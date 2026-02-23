import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
  });

  const handleSignup = () => {
    if (form.name && form.mobile && form.email && form.password) {
      alert("Signup Successful!");
      navigate("/login");
    } else {
      alert("Please fill all fields!");
    }
  };

  return (
    <div className="bg">
      <div className="card">
        <h2>Create Account ✨</h2>

        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="text"
          placeholder="Mobile Number"
          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button onClick={handleSignup}>Signup</button>

        <p>
          Already have account?{" "}
          <span className="link" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;