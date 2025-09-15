import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [score, setScore] = useState(122);
  const [progress, setProgress] = useState(60); 
  const [tasks, setTasks] = useState([]);
  const [showEmergencyForm, setShowEmergencyForm] = useState(false);
  const [message, setMessage] = useState("🚨 I need help, please contact me!");
  const [contacts, setContacts] = useState(["+911234567890"]);
  const [newContact, setNewContact] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) {
      setEmail(storedEmail);

      const scores = JSON.parse(localStorage.getItem("scores")) || {};
      const userScore = scores[storedEmail] || 78;
      setScore(userScore);

      const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [
        { id: 1, title: "Complete Fire Drill Training", done: false },
        { id: 2, title: "Upload Disaster Preparedness Plan", done: false },
        { id: 3, title: "Attend First Aid Workshop", done: true },
      ];
      setTasks(storedTasks);
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const handleEmergency = () => {
    setShowEmergencyForm(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = `Lat: ${position.coords.latitude}, Lng: ${position.coords.longitude}`;
          setMessage(`🚨 Emergency! I need help.\nMy location: ${location}`);
        },
        () => alert("Unable to fetch your location. Please enable GPS.")
      );
    }
  };

  const sendEmergencyMessage = () => {
    contacts.forEach((contact) => console.log(`Sending to ${contact}: ${message}`));
    alert("✅ Emergency message sent!");
    setShowEmergencyForm(false);
  };

  const addContact = () => {
    if (newContact.trim() !== "") {
      setContacts([...contacts, newContact]);
      setNewContact("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] p-4 sm:p-6">
      <div className="max-w-xl mx-auto bg-[#1f2a44] rounded-3xl shadow-lg p-6 sm:p-8 space-y-6 border border-gray-700">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Welcome, <span className="text-orange-400">{email}</span>
          </h2>
          <button
            onClick={handleLogout}
            className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg text-white font-semibold transition"
          >
            Logout
          </button>
        </div>

        {/* Progress Section */}
        <div className="bg-[#112b45] p-4 sm:p-5 rounded-2xl space-y-3">
          <h3 className="text-white font-semibold text-lg">Your Progress</h3>
          <p className="text-gray-300 text-sm">Module Completion</p>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div
              className="bg-blue-500 h-3 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-gray-300 text-sm mt-2">Preparedness Score</p>
          <p className="text-2xl sm:text-3xl font-bold text-green-400">{score}</p>
          <button
            onClick={() => navigate("/testyourknowledge")}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold mt-2 transition"
          >
            🚀 Improve Your Score
          </button>
        </div>

        {/* Activity Section */}
        <div className="bg-[#112b45] p-4 sm:p-5 rounded-2xl space-y-3">
          <h3 className="text-white font-semibold text-lg">📋 Your Activities</h3>
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex justify-between items-center bg-[#1f2a44] px-3 py-2 rounded-lg border border-gray-600"
              >
                <span className={`${task.done ? "line-through text-green-400" : "text-white"}`}>
                  {task.title}
                </span>
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`px-3 py-1 rounded-lg text-sm font-semibold transition ${
                    task.done
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-gray-600 hover:bg-gray-700"
                  }`}
                >
                  {task.done ? "✅ Done" : "❌ Pending"}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Emergency Section */}
        <div className="bg-[#112b45] p-4 sm:p-5 rounded-2xl space-y-3">
          <h3 className="text-white font-semibold text-lg">🚨 Emergency Check-in</h3>
          {!showEmergencyForm ? (
            <button
              onClick={handleEmergency}
              className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-xl font-semibold text-white transition"
            >
              Send Emergency Alert
            </button>
          ) : (
            <div className="space-y-3">
              <textarea
                className="w-full p-3 rounded-xl bg-[#1f2a44] text-white border border-gray-600 resize-none"
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <div>
                <label className="text-white font-medium mb-1 block">Emergency Contacts</label>
                <ul className="mb-2 space-y-1">
                  {contacts.map((c, i) => (
                    <li key={i} className="text-green-400">{c}</li>
                  ))}
                </ul>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newContact}
                    onChange={(e) => setNewContact(e.target.value)}
                    placeholder="Add contact number"
                    className="flex-1 p-2 rounded-xl bg-[#1f2a44] text-white border border-gray-600"
                  />
                  <button
                    onClick={addContact}
                    className="bg-blue-500 hover:bg-blue-600 px-3 py-2 rounded-xl text-white font-semibold transition"
                  >
                    Add
                  </button>
                </div>
              </div>
              <button
                onClick={sendEmergencyMessage}
                className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold text-white transition"
              >
                ✅ Send Alert
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
