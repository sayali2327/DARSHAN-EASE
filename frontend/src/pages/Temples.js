import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Temples() {
  const [temples, setTemples] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/temples")
      .then((res) => setTemples(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Temple Listings 🛕</h2>

      <div className="row">
        {temples.map((temple) => (
          <div key={temple._id} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">{temple.templeName}</h5>
                <p className="card-text">
                  📍 {temple.location}
                </p>
                <p>
                  ⏰ {temple.darshanStartTime} - {temple.darshanEndTime}
                </p>

                <Link
                  to={`/slots/${temple._id}`}
                  className="btn btn-warning w-100"
                >
                  View Slots
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Temples;