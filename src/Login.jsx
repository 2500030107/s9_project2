import { useState } from "react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    if (password === "admin123") {
      setMessage(`Welcome ${username}, Login Successful`);
    } else {
      setMessage("Invalid Password. Login Failed");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.heading}>User Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleLogin} style={styles.button}>
          Login
        </button>

        <p style={styles.message}>{message}</p>
      </div>
    </div>
  );
};

const styles = {
  
  page: {
   
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  container: {
    width: "320px",
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    boxShadow: "0 0 15px rgba(0,0,0,0.2)",
    textAlign: "center",
    fontFamily: "Arial, sans-serif"
  },

  heading: {
    marginBottom: "20px",
    color: "#333"
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    border: "1px solid #ccc",
    borderRadius: "5px"
  },

  button: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },

  message: {
    marginTop: "15px",
    fontWeight: "bold",
    color: "#333"
  }
};

export default Login;
