import { useNavigate } from "react-router-dom";
import Budget from "./Budget";
import PackingChecklist from "./PackingChecklist";
import Notes from "./Notes";
import CitySearch from "./CitySearch";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>

      {/* NAVBAR */}
      <div className="navbar">
        <h2>TravelLoop</h2>

        <button className="logout-btn">
          Logout
        </button>
      </div>

      {/* MAIN DASHBOARD */}
      <div className="dashboard">

        {/* HEADER */}
        <div className="dashboard-header">

          <div>
            <h1>Welcome back</h1>
            <p>Manage your trips and itineraries</p>
          </div>

          <button
            className="create-btn"
            onClick={() => navigate("/create-trip")}
          >
            + Plan New Trip
          </button>

        </div>

        {/* UPCOMING TRIPS */}
        <div className="section">

          <h2>Upcoming Trips</h2>

          <div className="trip-row">

            <div>
              <h3>Japan Tour</h3>
              <p>Tokyo • Kyoto • Osaka</p>
            </div>

            <div>
              <p>12 Days</p>
              <h3>₹1,20,000</h3>
            </div>

          </div>

          <div className="trip-row">

            <div>
              <h3>Bali Vacation</h3>
              <p>Ubud • Kuta</p>
            </div>

            <div>
              <p>6 Days</p>
              <h3>₹60,000</h3>
            </div>

          </div>

          <div className="trip-row">

            <div>
              <h3>Europe Plan</h3>
              <p>Paris • Rome</p>
            </div>

            <div>
              <p>15 Days</p>
              <h3>₹2,00,000</h3>
            </div>

          </div>

        </div>

        {/* BUDGET */}
        <Budget />

        {/* CITY SEARCH */}
        <CitySearch />

        {/* PACKING CHECKLIST */}
        <PackingChecklist />

        {/* NOTES */}
        <Notes />

      </div>

    </div>
  );
}