import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Trash2, RefreshCw, ShieldCheck } from 'lucide-react';
import {
    useGetSlotsByStatusQuery,
    useClearAllBookedSlotsMutation,
} from '../features/slots/slotsApi';

export default function Admin() {
    const {
        data: availableData,
        isLoading: loadingAvailable,
        isError: errorAvailable,
        refetch: refetchAvailable,
    } = useGetSlotsByStatusQuery('available');

    const {
        data: bookedData,
        isLoading: loadingBooked,
        isError: errorBooked,
        refetch: refetchBooked,
    } = useGetSlotsByStatusQuery('booked');

    const [clearAllBookedSlots, { isLoading: isClearing }] =
        useClearAllBookedSlotsMutation();

    const [feedback, setFeedback] = useState(null);

    const availableSlots = availableData?.slots ?? [];
    const bookedSlots = bookedData?.slots ?? [];

    const handleClearBooked = async () => {
        setFeedback(null);
        try {
            const res = await clearAllBookedSlots().unwrap();
            setFeedback({
                type: 'success',
                text: res?.message || 'All booked slots cleared.',
            });
        } catch (err) {
            setFeedback({
                type: 'error',
                text: err?.data?.message || 'Failed to clear booked slots.',
            });
        }
    };

    const handleRefreshAll = () => {
        refetchAvailable();
        refetchBooked();
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Top Bar */}
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-6 h-6 text-teal-600" />
                    <div>
                        <h1 className="text-xl font-bold text-slate-800">Clinic Admin</h1>
                        <p className="text-xs text-slate-500">
                            Public slot overview &amp; booking cleanup
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleRefreshAll}
                        className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Refresh
                    </button>

                    <button
                        onClick={handleClearBooked}
                        disabled={isClearing || bookedSlots.length === 0}
                        className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition disabled:opacity-50 cursor-pointer"
                    >
                        <Trash2 className="w-4 h-4" />
                        {isClearing
                            ? 'Clearing...'
                            : `Clear Booked Slots (${bookedSlots.length})`}
                    </button>

                    <Link
                        to="/login"
                        className="px-3.5 py-2 text-sm font-medium text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg"
                    >
                        Patient Login
                    </Link>
                </div>
            </header>

            <main className="max-w-6xl mx-auto p-6 space-y-8">
                {feedback && (
                    <div
                        className={`p-3.5 rounded-lg text-sm border ${feedback.type === 'success'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-red-50 text-red-700 border-red-200'
                            }`}
                    >
                        {feedback.text}
                    </div>
                )}

                {/* Booked Slots Section */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Booked Slots ({bookedData?.count ?? bookedSlots.length})
                        </h2>
                    </div>

                    {loadingBooked && (
                        <div className="bg-white p-5 rounded-xl border border-slate-200 text-slate-500 text-sm">
                            Loading booked slots...
                        </div>
                    )}

                    {errorBooked && (
                        <div className="bg-red-50 p-4 rounded-xl border border-red-200 text-red-700 text-sm">
                            Failed to load booked slots.
                        </div>
                    )}

                    {!loadingBooked && !errorBooked && bookedSlots.length === 0 && (
                        <div className="bg-white p-5 rounded-xl border border-slate-200 text-slate-500 text-sm">
                            No booked slots right now.
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {bookedSlots.map((slot) => (
                            <div
                                key={slot.id}
                                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
                            >
                                <div className="flex items-center justify-between gap-2 mb-1">
                                    <h3 className="font-semibold text-slate-800">
                                        {slot.doctorName}
                                    </h3>
                                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 capitalize">
                                        {slot.status}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500">
                                    {slot.specialization}
                                    {slot.patientId ? ` · Patient ID: ${slot.patientId}` : ''}
                                </p>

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
                        ))}
                    </div>
                </section>

                {/* Available Slots Section */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Available Slots ({availableData?.count ?? availableSlots.length})
                        </h2>
                    </div>

                    {loadingAvailable && (
                        <div className="bg-white p-5 rounded-xl border border-slate-200 text-slate-500 text-sm">
                            Loading available slots...
                        </div>
                    )}

                    {errorAvailable && (
                        <div className="bg-red-50 p-4 rounded-xl border border-red-200 text-red-700 text-sm">
                            Failed to load available slots.
                        </div>
                    )}

                    {!loadingAvailable && !errorAvailable && availableSlots.length === 0 && (
                        <div className="bg-white p-5 rounded-xl border border-slate-200 text-slate-500 text-sm">
                            No available slots right now.
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {availableSlots.map((slot) => (
                            <div
                                key={slot.id}
                                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
                            >
                                <div className="flex items-center justify-between gap-2 mb-1">
                                    <h3 className="font-semibold text-slate-800">
                                        {slot.doctorName}
                                    </h3>
                                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 capitalize">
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
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}