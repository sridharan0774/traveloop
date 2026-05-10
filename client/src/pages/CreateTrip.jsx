import { useState } from "react";
import axios from "axios";

export default function CreateTrip() {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("");

  const handleCreate = async () => {
    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/trips",
        {
          name,
          description,
          start_date: startDate,
          end_date: endDate,
          budget,
        },
        {
          headers: {
            authorization: token,
          },
        }
      );

      alert("Trip Created!");

    } catch (err) {
      alert(err.response?.data?.error || "Failed");
    }
  };

  return (
    <div className="auth-page">

      <div className="login-box">

        <h1>Create Trip</h1>

        <input
          className="input"
          placeholder="Trip Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          className="input"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          className="input"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <input
          type="date"
          className="input"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <input
          type="number"
          className="input"
          placeholder="Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />

        <button className="button" onClick={handleCreate}>
          Save Trip
        </button>

      </div>

    </div>
  );
}