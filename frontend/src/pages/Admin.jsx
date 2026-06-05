import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const Admin = () => {
  const [reservations, setReservations] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [tab, setTab] = useState("reservations");

  useEffect(() => {
    fetchReservations();
    fetchContacts();
  }, []);

  const fetchReservations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reservations");
      setReservations(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchContacts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/contacts");
      setContacts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteReservation = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/reservations/${id}`);
      toast.success("Reservation deleted");
      fetchReservations();
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  const deleteContact = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/contacts/${id}`);
      toast.success("Contact deleted");
      fetchContacts();
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="min-h-screen bg-black px-8 py-12">
      <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4 text-center">
        Admin Dashboard
      </h1>
      {/* <p className="text-gray-400 text-center mb-10">Elite Flavors Management Panel</p> */}

      <div className="flex justify-center gap-6 mb-10">
        {["reservations", "contacts"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-8 py-3 rounded-full font-bold capitalize transition-all duration-300 ${
              tab === t
                ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                : "border border-cyan-500/30 text-cyan-400 hover:border-cyan-400"
            }`}
          >
            {t} ({t === "reservations" ? reservations.length : contacts.length})
          </button>
        ))}
      </div>

      {tab === "reservations" && (
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-cyan-400 mb-6">All Reservations</h2>
          {reservations.length === 0 ? (
            <p className="text-gray-400 text-center py-20">No reservations yet.</p>
          ) : (
            <div className="grid gap-6">
              {reservations.map((r, i) => (
                <div key={i} className="bg-white/5 border border-cyan-500/20 rounded-3xl p-6 flex justify-between items-start">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
                    <div><p className="text-cyan-400 text-xs uppercase mb-1">Name</p><p className="text-white font-semibold">{r.name}</p></div>
                    <div><p className="text-cyan-400 text-xs uppercase mb-1">Email</p><p className="text-gray-300 text-sm">{r.email}</p></div>
                    <div><p className="text-cyan-400 text-xs uppercase mb-1">Date and Time</p><p className="text-gray-300 text-sm">{r.date} at {r.time}</p></div>
                    <div><p className="text-cyan-400 text-xs uppercase mb-1">Guests</p><p className="text-gray-300">{r.guests}</p></div>
                    {r.request && <div className="col-span-4"><p className="text-cyan-400 text-xs uppercase mb-1">Request</p><p className="text-gray-300 text-sm">{r.request}</p></div>}
                  </div>
                  <button onClick={() => deleteReservation(r.id)} className="ml-4 bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/30 transition text-sm font-bold">
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "contacts" && (
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-cyan-400 mb-6">All Contact Messages</h2>
          {contacts.length === 0 ? (
            <p className="text-gray-400 text-center py-20">No messages yet.</p>
          ) : (
            <div className="grid gap-6">
              {contacts.map((c, i) => (
                <div key={i} className="bg-white/5 border border-cyan-500/20 rounded-3xl p-6 flex justify-between items-start">
                  <div className="flex-1">
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div><p className="text-cyan-400 text-xs uppercase mb-1">Name</p><p className="text-white font-semibold">{c.name}</p></div>
                      <div><p className="text-cyan-400 text-xs uppercase mb-1">Email</p><p className="text-gray-300 text-sm">{c.email}</p></div>
                    </div>
                    <div><p className="text-cyan-400 text-xs uppercase mb-1">Message</p><p className="text-gray-300">{c.message}</p></div>
                  </div>
                  <button onClick={() => deleteContact(c.id)} className="ml-4 bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/30 transition text-sm font-bold">
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Admin;
