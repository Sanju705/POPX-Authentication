import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Welcome to POPX</h1>
      <p>Create an account or login to continue.</p>

      <button onClick={() => navigate("/register")}>
        Register
      </button>

      <button onClick={() => navigate("/login")}>
        Login
      </button>
    </div>
  );
}

export default Home;