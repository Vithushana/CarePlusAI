import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";

function Residents() {
  const [residents, setResidents] = useState([]);

  const fetchResidents = async () => {
    const { data } = await api.get("/residents");
    setResidents(data);
  };

  useEffect(() => {
    fetchResidents();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-4xl font-bold">Residents</h1>
          <p className="mt-2 text-slate-400">Manage elder profiles and health indicators.</p>
        </div>

        <Link
          to="/residents/add"
          className="rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300"
        >
          Add Resident
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {residents.map((resident) => (
          <Link
            key={resident._id}
            to={`/residents/${resident._id}`}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{resident.fullName}</h2>
                <p className="text-sm text-slate-400">Room {resident.roomNumber}</p>
              </div>
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                Age {resident.age}
              </span>
            </div>

            <div className="mt-5 space-y-2 text-sm text-slate-300">
              <p>Condition: {resident.chronicCondition}</p>
              <p>Mobility Score: {resident.mobilityScore}/10</p>
              <p>Sleep: {resident.sleepHours} hrs</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Residents;
