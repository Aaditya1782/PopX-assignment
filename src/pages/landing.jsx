import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card" style={{display:"flex",flexDirection:"column",justifyContent:"flex-end"}}>
        <h1>Welcome to PopX</h1>
        <p style={{margin:"10px 0 20px"}}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <button
          className="primary-btn"
          onClick={() => navigate("/signup")}
        >
          Create Account
        </button>

        <button
          className="secondary-btn"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Landing;