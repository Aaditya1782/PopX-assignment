import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h1>Signin to your PopX account</h1>

        <p style={{ margin: "10px 0 20px" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <button
          className="primary-btn"
          onClick={() => navigate("/profile")}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;