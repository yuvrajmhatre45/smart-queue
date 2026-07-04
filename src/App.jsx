import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [service, setService] = useState("");
  const [userToken, setUserToken] = useState(null);

  const currentServing = 100;
  const nextToken = 106;

  const generateToken = () => {
    if (!name || !branch || !service) {
      alert("Please fill all details!");
      return;
    }

    setUserToken(nextToken);
  };

  const peopleAhead = userToken
    ? Math.max(userToken - currentServing - 1, 0)
    : 0;

  const waitTime = peopleAhead * 5;

  return (
    <div className="container">
      <h1 className="title">🏢 Smart Queue System</h1>
      <p className="subtitle">
        Skip the line and get your virtual token
      </p>

      <input
        type="text"
        placeholder="Enter Your Name"
        className="input-field"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        className="select-field"
        value={branch}
        onChange={(e) => setBranch(e.target.value)}
      >
        <option value="">Select Branch</option>
        <option>Virar Branch</option>
        <option>Vasai Branch</option>
        <option>Nallasopara Branch</option>
      </select>

      <select
        className="select-field"
        value={service}
        onChange={(e) => setService(e.target.value)}
      >
        <option value="">Select Service</option>
        <option>Account Opening</option>
        <option>Cash Deposit</option>
        <option>Cash Withdrawal</option>
        <option>Document Verification</option>
      </select>

      <button className="btn" onClick={generateToken}>
        Generate Token
      </button>

      {userToken && (
        <div className="token-card">
          <h2>🎫 Queue Details</h2>

          <div className="info">
            <strong>Name:</strong> {name}
          </div>

          <div className="info">
            <strong>Branch:</strong> {branch}
          </div>

          <div className="info">
            <strong>Service:</strong> {service}
          </div>

          <div className="info">
            <strong>Token Number:</strong> {userToken}
          </div>

          <div className="info">
            <strong>Currently Serving:</strong> {currentServing}
          </div>

          <div className="info">
            <strong>People Ahead:</strong> {peopleAhead}
          </div>

          <div className="info">
            <strong>Queue Position:</strong> {peopleAhead + 1}
          </div>

          <div className="info">
            <strong>Estimated Wait Time:</strong> {waitTime} Minutes
          </div>

          <div
            className={`status ${
              peopleAhead === 0 ? "turn" : "waiting"
            }`}
          >
            {peopleAhead === 0
              ? "✅ It's Your Turn"
              : "⌛ Waiting in Queue"}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;