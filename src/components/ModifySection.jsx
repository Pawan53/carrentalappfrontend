import { useState } from 'react';
import { modifyReservation } from '../services/api';

export default function ModifySection() {
  const [reservationId, setReservationId] = useState('');
  const [form, setForm] = useState({ days: '', dailyMileage: '', licenseYears: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: parseInt(e.target.value) || '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!reservationId) {
      setMessage({ type: 'error', text: 'Reservation ID is required.' });
      return;
    }
    setIsLoading(true);
    setMessage(null);
    try {
      const res = await modifyReservation(reservationId, form);
      setMessage({ type: 'success', text: `Reservation ${reservationId} updated. New total: $${res.data.data.totalPrice}` });
      setReservationId('');
      setForm({ days: '', dailyMileage: '', licenseYears: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Modification failed.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">✏️ Modify Reservation</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Reservation ID</label>
          <input
            type="number"
            value={reservationId}
            onChange={(e) => setReservationId(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="number"
            name="days"
            placeholder="New Days"
            value={form.days}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2"
          />
          <input
            type="number"
            name="dailyMileage"
            placeholder="New Daily Mileage"
            value={form.dailyMileage}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2"
          />
          <input
            type="number"
            name="licenseYears"
            placeholder="New License Years"
            value={form.licenseYears}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2 px-6 rounded-lg transition"
        >
          {isLoading ? 'Updating...' : 'Update Reservation'}
        </button>
      </form>
      {message && (
        <div className={`mt-4 p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}