import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../hook/fireBase';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import toast from 'react-hot-toast';
import { getAuth, onAuthStateChanged } from 'firebase/auth'; // Import Firebase Authentication

export default function AddMoi() {
  const { eventId } = useParams();
  const navigate = useNavigate();  // Initialize the useNavigate hook
  const [moiList, setMoiList] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    place: '',
    relation: '',
    designation: '',  // Add designation to form data
    amount: 0,  // Ensure it's a number here
  });
  const [user, setUser] = useState(null); // Track the logged-in user

  // Firebase Auth instance
  const auth = getAuth();

  // Check if the user is logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user); // If logged in, store the user
      } else {
        navigate('/login'); // If not logged in, redirect to login
      }
    });
    return () => unsubscribe(); // Clean up the listener when the component unmounts
  }, [auth, navigate]);

  // Fetch the existing Moi list for the event
  const fetchMoiList = async () => {
    try {
      const q = query(collection(db, 'moi'), where('eventId', '==', eventId));
      const querySnapshot = await getDocs(q);
      const mois = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Sort the Moi list in LIFO (Last-In-First-Out) order based on the 'createdAt' field
      const sortedMois = mois.sort((a, b) => b.createdAt.seconds - a.createdAt.seconds);  // Ensure sorting by date
      setMoiList(sortedMois);
    } catch (error) {
      toast.error('Failed to fetch moi list');
    }
  };

  // Handle form submission for adding a new Moi
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Convert form data's amount to a number before submitting it
      const amount = Number(formData.amount) || 0; // Ensure amount is a number

      // Add the new Moi to the database
      await addDoc(collection(db, 'moi'), {
        ...formData,
        amount, // Ensure amount is a number here as well
        eventId,
        createdAt: new Date(),
      });

      // Clear form data
      setFormData({ name: '', place: '', relation: '', designation: '', amount: 0 });

      // Refetch the list and update total amount
      fetchMoiList();  // Re-fetch the updated list

      toast.success('Moi added successfully!');
    } catch (error) {
      toast.error('Failed to add moi');
    }
  };

  useEffect(() => {
    if (user) {
      fetchMoiList(); // Fetch the initial list when the component mounts
    }
  }, [eventId, user]);

  if (!user) {
    // If the user is not logged in, show a loading or redirect message
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Button Group for Navigation */}
        <div className="text-center mb-8 space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center sm:items-center">
          {/* Button to Navigate to Moi List */}
          <button
            onClick={() => navigate(`/moi/list/${eventId}`)}
            className="w-full sm:w-auto py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            Go to Moi List
          </button>

          {/* Button to Navigate to QR Code Page */}
          <button
            onClick={() => navigate(`/event/qrcode/${eventId}`)}  // Navigate to QR code page
            className="w-full sm:w-auto py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Go to QR Code Page
          </button>

          {/* Button to Navigate to Event Create Page */}
          <button
            onClick={() => navigate('/events')}  // Navigate to event create page
            className="w-full sm:w-auto py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Create an Event
          </button>
        </div>

        {/* Form to Add Moi */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Add Moi</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-1 block w-full sm:w-96 md:w-1/2 lg:w-1/3 xl:w-1/4 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-4"  // Adjusted size
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Place</label>
              <input
                type="text"
                required
                value={formData.place}
                onChange={(e) => setFormData({ ...formData, place: e.target.value })}
                className="mt-1 block w-full sm:w-96 md:w-1/2 lg:w-1/3 xl:w-1/4 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-4"  // Adjusted size
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Relation</label>
              <input
                type="text"
                required
                value={formData.relation}
                onChange={(e) => setFormData({ ...formData, relation: e.target.value })}
                className="mt-1 block w-full sm:w-96 md:w-1/2 lg:w-1/3 xl:w-1/4 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-4"  // Adjusted size
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Designation</label>
              <input
                type="text"
                required
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                className="mt-1 block w-full sm:w-96 md:w-1/2 lg:w-1/3 xl:w-1/4 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-4"  // Adjusted size
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Amount</label>
              <input
                type="number"
                required
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="mt-1 block w-full sm:w-96 md:w-1/2 lg:w-1/3 xl:w-1/4 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-4"  // Adjusted size
              />
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Add Moi
            </button>
          </form>
        </div>

        {/* Display Moi List */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Moi List</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Place</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Relation</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Designation</th> {/* New column */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {moiList.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">No contributions found.</td>
                  </tr>
                ) : (
                  moiList.map((moi) => (
                    <tr key={moi.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{moi.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{moi.place}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{moi.relation}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{moi.designation}</td> {/* Display designation */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{moi.amount}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
