import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page" style={{
      flexDirection: "column",
      textAlign: "center",
      position: "relative",
      overflow: "hidden"
    }}>

      <div style={{
        position: "absolute",
        width: "200%",
        height: "200%",
        background: "radial-gradient(circle, rgba(74,144,226,0.18), transparent 60%)",
        animation: "moveGlow 10s linear infinite"
      }}></div>

      <h1 style={{
        fontSize: "3.2rem",
        textShadow: "0 0 18px rgba(74,144,226,0.8), 0 0 30px rgba(74,144,226,0.6)",
        color: "#ffffff",
        zIndex: 1,
        animation: "pulse 2s infinite"
      }}>
        IWACU Arts
      </h1>

      <p style={{
        maxWidth: "500px",
        marginTop: "1rem",
        opacity: 0.9,
        zIndex: 1,
        color: "#cccccc"
      }}>
        Where artists express creativity and collectors discover masterpieces period  A Hub of creators and collectors for breathtaking masterpieces.
      </p>

      <button
        onClick={() => navigate("/register")}
        className="home-cta"
      >
        Get Started
      </button>

      <div className="home-dashboard-buttons">
        <button className="dashboard-button" onClick={() => navigate("/artist-dashboard")}>Artist Dashboard</button>
        <button className="dashboard-button" onClick={() => navigate("/collector-dashboard")}>Collector Dashboard</button>
      </div>

      <style>
        {`
          @keyframes moveGlow {
            0% { transform: translate(0,0); }
            50% { transform: translate(-25%, -25%); }
            100% { transform: translate(0,0); }
          }

          @keyframes pulse {
            0% { text-shadow: 0 0 10px rgba(74,144,226,0.6); }
            50% { text-shadow: 0 0 30px rgba(74,144,226,0.5), 0 0 60px rgba(74,144,226,0.35); }
            100% { text-shadow: 0 0 10px rgba(74,144,226,0.6); }
          }
        `}
      </style>

    </div>
  );
}
