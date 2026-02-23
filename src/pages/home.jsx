import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg">
      <div className="card">
        <h1>Welcome to Homepage </h1>
        <p>Your journey begins here.</p>

        <button onClick={() => navigate("/login")}>Login</button>
        <br /><br />
        <button onClick={() => navigate("/signup")}>Signup</button>
      </div>
    </div>
  );
}

export default Home;