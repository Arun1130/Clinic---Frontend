import { useState } from 'react';
import { Calendar, Clock, XCircle } from 'lucide-react';
import {
    useGetMyBookingsQuery,
    useCancelSlotMutation,
} from '../features/slots/slotsApi';

export default function BookedSlots() {
    const { data, isLoading, isError, error } = useGetMyBookingsQuery();
    const [cancelSlot, { isLoading: isCancelling }] = useCancelSlotMutation();
    const [cancellingId, setCancellingId] = useState(null);
    const [feedback, setFeedback] = useState(null);

    const bookings = data?.slots ?? [];

    const handleCancel = async (slotId) => {
        setFeedback(null);
        setCancellingId(slotId);
        try {
            await cancelSlot(slotId).unwrap();
            setFeedback({ type: 'success', text: 'Booking cancelled.' });
        } catch (err) {
            setFeedback({
                type: 'error',
                text: err?.data?.message || 'Could not cancel slot.',
            });
        } finally {
            setCancellingId(null);
        }
    };

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">Booked Slots</h1>
                <p className="text-slate-600 text-sm">
                    {data?.count ?? 0} scheduled appointment(s)
                </p>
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
                    Loading your booked slots...
                </div>
            )}

            {isError && (
                <div className="bg-red-50 p-4 rounded-xl border border-red-200 text-red-700 text-sm">
                    {error?.data?.message || 'Failed to load booked slots.'}
                </div>
            )}

            {!isLoading && !isError && bookings.length === 0 && (
                <div className="bg-white p-6 rounded-xl border border-slate-200 text-slate-500">
                    You have no booked slots.
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bookings.map((slot) => (
                    <div
                        key={slot.id}
                        className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
                    >
                        <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                                <h2 className="font-semibold text-slate-800">{slot.doctorName}</h2>
                                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 capitalize">
                                    {slot.status}
                                </span>
                            </div>
                            <p className="text-xs text-slate-500">{slot.specialization}</p>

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
                            onClick={() => handleCancel(slot.id)}
                            disabled={isCancelling && cancellingId === slot.id}
                            className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-600 hover:bg-red-50 text-sm font-medium py-2.5 rounded-lg transition disabled:opacity-50 cursor-pointer"
                        >
                            <XCircle className="w-4 h-4" />
                            {isCancelling && cancellingId === slot.id ? 'Cancelling...' : 'Cancel Slot'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}