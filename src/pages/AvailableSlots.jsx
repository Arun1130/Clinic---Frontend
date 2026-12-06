import { useState } from 'react';
import { Calendar, Clock, UserCheck } from 'lucide-react';
import {
    useGetAvailableSlotsQuery,
    useBookSlotMutation,
} from '../features/slots/slotsApi';

export default function AvailableSlots() {
    const { data, isLoading, isError, error, refetch } = useGetAvailableSlotsQuery();
    const [bookSlot, { isLoading: isBooking }] = useBookSlotMutation();
    const [bookingId, setBookingId] = useState(null);
    const [feedback, setFeedback] = useState(null);

    const slots = data?.slots ?? [];

    const handleBook = async (slotId) => {
        setFeedback(null);
        setBookingId(slotId);
        try {
            await bookSlot(slotId).unwrap();
            setFeedback({ type: 'success', text: 'Slot booked successfully.' });
        } catch (err) {
            setFeedback({
                type: 'error',
                text: err?.data?.message || 'Could not book slot.',
            });
        } finally {
            setBookingId(null);
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Available Slots</h1>
                    <p className="text-slate-600 text-sm">
                        {data?.count ?? 0} open appointment slot(s)
                    </p>
                </div>
                <button
                    onClick={() => refetch()}
                    className="px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                    Refresh
                </button>
            </div>

            {feedback && (
                <div
                    className={`mb-4 p-3 rounded-lg text-sm border ${feedback.type === 'success'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                >
                    {feedback.text}
                </div>
            )}

            {isLoading && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 text-slate-500">
                    Loading available slots...
                </div>
            )}

            {isError && (
                <div className="bg-red-50 p-4 rounded-xl border border-red-200 text-red-700 text-sm">
                    {error?.data?.message || 'Failed to load available slots.'}
                </div>
            )}

            {!isLoading && !isError && slots.length === 0 && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 text-slate-500">
                    No available slots right now.
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {slots.map((slot) => (
                    <div
                        key={slot.id}
                        className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
                    >
                        <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                                <h2 className="font-semibold text-slate-800">{slot.doctorName}</h2>
                                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700">
                                    {slot.specialization}
                                </span>
                            </div>

                            <div className="mt-3 space-y-1.5 text-sm text-slate-600">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-slate-400" />
                                    <span>{slot.slotDate}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-slate-400" />
                                    <span>
                                        {slot.startTime} - {slot.endTime}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => handleBook(slot.id)}
                            disabled={isBooking && bookingId === slot.id}
                            className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium py-2.5 rounded-lg transition disabled:opacity-50 cursor-pointer"
                        >
                            <UserCheck className="w-4 h-4" />
                            {isBooking && bookingId === slot.id ? 'Booking...' : 'Book Slot'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}