import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios.js";
import RiskBadge from "../components/RiskBadge.jsx";

function ResidentDetails() {
  const { id } = useParams();

  const [resident, setResident] = useState(null);
  const [notes, setNotes] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [carePlan, setCarePlan] = useState(null);
  const [noteForm, setNoteForm] = useState({
    note: "",
    category: "General"
  });

  const loadData = async () => {
    const residentRes = await api.get(`/residents/${id}`);
    const notesRes = await api.get(`/care-notes/resident/${id}`);
    const predictionsRes = await api.get(`/predictions/resident/${id}`);
    const carePlanRes = await api.get(`/care-plans/resident/${id}`);

    setResident(residentRes.data);
    setNotes(notesRes.data);
    setPredictions(predictionsRes.data);
    setCarePlan(carePlanRes.data);
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const addNote = async (e) => {
    e.preventDefault();

    await api.post("/care-notes", {
      resident: id,
      ...noteForm
    });

    setNoteForm({ note: "", category: "General" });
    loadData();
  };

  const runPrediction = async () => {
    await api.post(`/predictions/${id}`);
    loadData();
  };

  const generateCarePlan = async () => {
    const { data } = await api.post(`/care-plans/generate/${id}`);
    setCarePlan(data);
  };

  if (!resident) {
    return <p className="text-slate-300">Loading resident...</p>;
  }

  const latestPrediction = predictions[0];

  const PlanList = ({ title, items }) => (
    <div className="rounded-2xl bg-slate-900 p-4">
      <h3 className="font-bold text-cyan-200">{title}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
        {(items || []).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <div>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-slate-900 p-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Resident 360</p>
            <h1 className="mt-3 text-4xl font-bold">{resident.fullName}</h1>
            <p className="mt-2 text-slate-400">
              Room {resident.roomNumber} • Age {resident.age} • {resident.gender}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={runPrediction}
              className="rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300"
            >
              Run AI Prediction
            </button>

            <button
              onClick={generateCarePlan}
              className="rounded-2xl bg-emerald-400 px-5 py-3 font-bold text-slate-950 hover:bg-emerald-300"
            >
              Generate Care Plan
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-sm text-slate-400">Mobility</p>
            <p className="text-2xl font-bold">{resident.mobilityScore}/10</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-sm text-slate-400">Sleep</p>
            <p className="text-2xl font-bold">{resident.sleepHours}h</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-sm text-slate-400">Pain</p>
            <p className="text-2xl font-bold">{resident.painLevel}/10</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-sm text-slate-400">Latest Risk</p>
            <div className="mt-2">
              {latestPrediction ? (
                <RiskBadge risk={latestPrediction.riskLevel} />
              ) : (
                <span className="text-slate-400">Not predicted</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {latestPrediction && (
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold">Latest AI Recommendation</h2>
              <p className="mt-2 text-sm text-slate-400">
                Confidence: {latestPrediction.confidence}
              </p>
            </div>
            <RiskBadge risk={latestPrediction.riskLevel} />
          </div>

          <p className="mt-4 text-slate-300">{latestPrediction.recommendation}</p>

          <div className="mt-6 rounded-2xl bg-slate-900 p-4">
            <h3 className="font-bold text-cyan-200">Why this risk level?</h3>

            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
              {(latestPrediction.reasons || []).map((reason, index) => (
                <li key={index}>{reason}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {carePlan && (
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold">Personalized Care Plan</h2>
              <p className="mt-2 text-sm text-slate-400">
                Review Frequency: {carePlan.reviewFrequency}
              </p>
            </div>

            <button
              onClick={generateCarePlan}
              className="rounded-2xl bg-emerald-400 px-5 py-3 font-bold text-slate-950 hover:bg-emerald-300"
            >
              Regenerate
            </button>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <PlanList title="Care Goals" items={carePlan.goals} />
            <PlanList title="Daily Tasks" items={carePlan.dailyTasks} />
            <PlanList title="Medication Plan" items={carePlan.medicationPlan} />
            <PlanList title="Nutrition Plan" items={carePlan.nutritionPlan} />
            <PlanList title="Mobility Plan" items={carePlan.mobilityPlan} />
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-bold">Add Care Note</h2>

          <form onSubmit={addNote} className="mt-5 space-y-4">
            <select
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 outline-none"
              value={noteForm.category}
              onChange={(e) => setNoteForm({ ...noteForm, category: e.target.value })}
            >
              <option>General</option>
              <option>Medication</option>
              <option>Mood</option>
              <option>Food</option>
              <option>Mobility</option>
              <option>Incident</option>
            </select>

            <textarea
              className="h-36 w-full rounded-2xl bg-slate-900 px-4 py-3 outline-none"
              placeholder="Example: Resident looked tired and skipped breakfast..."
              value={noteForm.note}
              onChange={(e) => setNoteForm({ ...noteForm, note: e.target.value })}
            />

            <button className="rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950">
              Save Note
            </button>
          </form>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-bold">Recent Care Notes</h2>

          <div className="mt-5 space-y-4">
            {notes.map((item) => (
              <div key={item._id} className="rounded-2xl bg-slate-900 p-4">
                <p className="text-xs text-cyan-300">{item.category}</p>
                <p className="mt-2 text-slate-200">{item.note}</p>
                <p className="mt-2 text-xs text-slate-500">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResidentDetails;
