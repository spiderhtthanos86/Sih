import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [score, setScore] = useState(122);
  const [progress, setProgress] = useState(60); // Example module completion %
  const [tasks, setTasks] = useState([]); // ✅ Replaces leaderboard
  const [showEmergencyForm, setShowEmergencyForm] = useState(false);
  const [message, setMessage] = useState("🚨 I need help, please contact me!");
  const [contacts, setContacts] = useState(["+911234567890"]);
  const [newContact, setNewContact] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) {
      setEmail(storedEmail);

      // Load scores from localStorage
      const scores = JSON.parse(localStorage.getItem("scores")) || {};
      const userScore = scores[storedEmail] || 78;
      setScore(userScore);

      // Load tasks from localStorage or create defaults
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

  // ✅ Toggle Task Completion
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
        () => {
          alert("Unable to fetch your location. Please enable GPS.");
        }
      );
    }
  };

  const sendEmergencyMessage = () => {
    contacts.forEach((contact) => {
      console.log(`Sending to ${contact}: ${message}`);
    });
    alert("✅ Emergency message sent to contacts!");
    setShowEmergencyForm(false);
  };

  const addContact = () => {
    if (newContact.trim() !== "") {
      setContacts([...contacts, newContact]);
      setNewContact("");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#0f223d] p-6">
      <div className="bg-[#112b45] p-8 rounded-2xl shadow-lg w-full max-w-3xl border border-gray-700">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl text-white">
            Welcome, <span className="text-orange-400">{email}</span>
          </h2>
          <button
            onClick={handleLogout}
            className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-md text-white font-semibold transition"
          >
            Logout
          </button>
        </div>

       {/* Progress Section */}
<div className="bg-[#0f223d] p-6 rounded-xl mb-6">
  <h3 className="text-lg text-white mb-2">Your Progress</h3>

  {/* Module Completion */}
  <p className="text-sm text-gray-300">Module Completion</p>
  <div className="w-full bg-gray-700 rounded-full h-2.5 mb-4">
    <div
      className="bg-blue-500 h-2.5 rounded-full"
      style={{ width: `${progress}%` }}
    ></div>
  </div>

  {/* Score */}
  <p className="text-sm text-gray-300">Preparedness Score</p>
  <p className="text-3xl font-bold text-green-400 mb-4">{score}</p>

  {/* Improve Score Button */}
  <button
    onClick={() => navigate("/quiz")}
    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-md text-lg transition"
  >
    🚀 Improve Your Score
  </button>
</div>


        {/* ✅ Activity Section */}
        <div className="bg-[#0f223d] p-6 rounded-xl mb-6">
          <h3 className="text-lg text-white mb-3">📋 Your Activities</h3>
          <ul>
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex justify-between items-center text-white py-2 border-b border-gray-700 last:border-0"
              >
                <span
                  className={`${
                    task.done ? "line-through text-green-400" : ""
                  }`}
                >
                  {task.title}
                </span>
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`px-3 py-1 rounded-md text-sm font-semibold ${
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
        <div className="bg-[#0f223d] p-6 rounded-xl">
          <h3 className="text-lg text-white mb-3">🚨 Emergency Check-in</h3>
          {!showEmergencyForm ? (
            <button
              onClick={handleEmergency}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-md text-white font-semibold text-lg w-full transition"
            >
              Send Emergency Alert
            </button>
          ) : (
            <div className="space-y-4">
              <textarea
                className="w-full p-3 rounded-md bg-[#112b45] text-white border border-gray-600"
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <div>
                <label className="block text-white mb-2">Emergency Contacts</label>
                <ul className="mb-2">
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
                    className="flex-1 p-2 rounded-md bg-[#112b45] text-white border border-gray-600"
                  />
                  <button
                    onClick={addContact}
                    className="bg-blue-500 px-3 py-2 rounded-md text-white"
                  >
                    Add
                  </button>
                </div>
              </div>
              <button
                onClick={sendEmergencyMessage}
                className="w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-white font-semibold"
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
