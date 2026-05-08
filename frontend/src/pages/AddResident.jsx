import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";

const initialForm = {
  fullName: "",
  age: 70,
  roomNumber: "",
  gender: "Other",
  chronicCondition: "None",
  mobilityScore: 5,
  medicationMissedCount: 0,
  sleepHours: 7,
  fallHistory: 0,
  moodScore: 5,
  appetiteScore: 5,
  heartRate: 80,
  systolicBp: 120,
  painLevel: 0,
  emergencyContact: {
    name: "",
    phone: "",
    relationship: ""
  }
};

function AddResident() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);

  const submitHandler = async (e) => {
    e.preventDefault();
    await api.post("/residents", form);
    navigate("/residents");
  };

  const update = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  return (
    <div>
      <h1 className="text-4xl font-bold">Add Resident</h1>
      <p className="mt-2 text-slate-400">Enter resident profile and health indicators.</p>

      <form onSubmit={submitHandler} className="mt-8 grid gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-2">
        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" placeholder="Full Name" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} />
        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" placeholder="Room Number" value={form.roomNumber} onChange={(e) => update("roomNumber", e.target.value)} />

        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" type="number" placeholder="Age" value={form.age} onChange={(e) => update("age", Number(e.target.value))} />

        <select className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" value={form.gender} onChange={(e) => update("gender", e.target.value)}>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" placeholder="Chronic Condition" value={form.chronicCondition} onChange={(e) => update("chronicCondition", e.target.value)} />

        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" type="number" placeholder="Mobility Score 1-10" value={form.mobilityScore} onChange={(e) => update("mobilityScore", Number(e.target.value))} />

        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" type="number" placeholder="Medication Missed Count" value={form.medicationMissedCount} onChange={(e) => update("medicationMissedCount", Number(e.target.value))} />

        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" type="number" step="0.1" placeholder="Sleep Hours" value={form.sleepHours} onChange={(e) => update("sleepHours", Number(e.target.value))} />

        <select className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" value={form.fallHistory} onChange={(e) => update("fallHistory", Number(e.target.value))}>
          <option value={0}>No fall history</option>
          <option value={1}>Has fall history</option>
        </select>

        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" type="number" placeholder="Mood Score 1-10" value={form.moodScore} onChange={(e) => update("moodScore", Number(e.target.value))} />
        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" type="number" placeholder="Appetite Score 1-10" value={form.appetiteScore} onChange={(e) => update("appetiteScore", Number(e.target.value))} />
        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" type="number" placeholder="Heart Rate" value={form.heartRate} onChange={(e) => update("heartRate", Number(e.target.value))} />
        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" type="number" placeholder="Systolic BP" value={form.systolicBp} onChange={(e) => update("systolicBp", Number(e.target.value))} />
        <input className="rounded-2xl bg-slate-900 px-4 py-3 outline-none" type="number" placeholder="Pain Level 0-10" value={form.painLevel} onChange={(e) => update("painLevel", Number(e.target.value))} />

        <button className="rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 md:col-span-2">
          Save Resident
        </button>
      </form>
    </div>
  );
}

export default AddResident;
