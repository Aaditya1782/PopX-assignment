import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h1>Create your PopX account</h1>

        <input type="text" placeholder="Full Name" />
        <input type="text" placeholder="Phone Number" />
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />
        <input type="text" placeholder="Company Name" />

        <p style={{ marginTop: "10px" }}>Are you an Agency?</p>

        <div className="radio-group">
          <label>
            <input type="radio" name="agency" /> Yes
          </label>

          <label>
            <input type="radio" name="agency" /> No
          </label>
        </div>

        <button
          className="primary-btn"
          onClick={() => navigate("/profile")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;