import { useState, useEffect } from 'react';
import { db, auth } from '../hook/fireBase';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function EventCreate() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    ownerName: '',
    eventName: '',
    date: '',
    phoneNumber: ''
  });

  // Redirect to sign-up page if not logged in
  useEffect(() => {
    if (!auth.currentUser) {
      navigate('/signup'); // Redirect to sign-up page if not logged in
    } else {
      fetchEvents(); // Fetch events if the user is authenticated
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'events'), {
        ...formData,
        userId: auth.currentUser.uid,
        createdAt: new Date()
      });
      toast.success('Event created successfully!');
      fetchEvents();
      setFormData({ ownerName: '', eventName: '', date: '', phoneNumber: '' });
    } catch (error) {
      toast.error('Failed to create event');
    }
  };

  const fetchEvents = async () => {
    try {
      const q = query(
        collection(db, 'events'),
        where('userId', '==', auth.currentUser.uid)
      );
      const querySnapshot = await getDocs(q);
      const eventsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEvents(eventsList);
    } catch (error) {
      toast.error('Failed to fetch events');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Create New Event</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Owner Name
              </label>
              <input
                type="text"
                required
                value={formData.ownerName}
                onChange={(e) => setFormData({...formData, ownerName: e.target.value})}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Event Name
              </label>
              <input
                type="text"
                required
                value={formData.eventName}
                onChange={(e) => setFormData({...formData, eventName: e.target.value})}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Date
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={formData.phoneNumber}
                onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Create Event
            </button>
          </form>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Your Events</h2>
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="border rounded-lg p-4 flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-medium">{event.eventName}</h3>
                  <p className="text-sm text-gray-500">Owner: {event.ownerName}</p>
                  <p className="text-sm text-gray-500">Date: {new Date(event.date).toLocaleDateString()}</p>
                  <p className="text-sm text-gray-500">Phone: {event.phoneNumber}</p>
                </div>
                <button
                  onClick={() => navigate(`/moi/add/${event.id}`)}
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                >
                  Add Moi
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
