import { useState } from 'react';
import { Calendar as CalendarIcon, Plus, MapPin, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { MOCK_CLASSES, MOCK_VENDORS, MOCK_INSTRUCTORS } from '../lib/mockData';

export default function Classes() {
    const [view, setView] = useState<'calendar' | 'list'>('calendar');
    const [showAddModal, setShowAddModal] = useState(false);

    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const timeSlots = [
        '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
        '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
        '6:00 PM', '7:00 PM', '8:00 PM'
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-white">Class Schedule</h1>
                    <p className="text-slate-300">Manage class bookings and time slots</p>
                </div>
                <div className="flex gap-3">
                    <div className="flex premium-card p-1 rounded-xl border border-slate-700 shadow-sm">
                        <button
                            onClick={() => setView('calendar')}
                            className={cn(
                                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                view === 'calendar' ? "bg-brand-500/20 text-brand-400 shadow-sm" : "text-slate-300"
                            )}
                        >
                            Calendar
                        </button>
                        <button
                            onClick={() => setView('list')}
                            className={cn(
                                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                view === 'list' ? "bg-brand-500/20 text-brand-400 shadow-sm" : "text-slate-300"
                            )}
                        >
                            List
                        </button>
                    </div>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Schedule Class
                    </button>
                </div>
            </div>

            {view === 'calendar' ? (
                <div className="premium-card rounded-2xl border border-slate-700 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-800/50 border-b border-slate-700">
                                <tr>
                                    <th className="px-4 py-3 text-left font-semibold text-slate-200 w-24">Time</th>
                                    {daysOfWeek.map(day => (
                                        <th key={day} className="px-4 py-3 text-center font-semibold text-slate-200 min-w-[140px]">
                                            {day}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {timeSlots.map((time) => (
                                    <tr key={time} className="hover:bg-slate-800/50">
                                        <td className="px-4 py-3 text-slate-300 font-medium">{time}</td>
                                        {daysOfWeek.map(day => {
                                            const classInSlot = MOCK_CLASSES.find(
                                                cls => cls.day === day && cls.time.startsWith(time)
                                            );
                                            return (
                                                <td key={`${day}-${time}`} className="px-2 py-2">
                                                    {classInSlot ? (
                                                        <div className="bg-brand-500/20 border border-brand-200 rounded-lg p-2 cursor-pointer hover:bg-brand-100 transition-colors">
                                                            <div className="font-semibold text-brand-900 text-xs mb-1">
                                                                {classInSlot.title}
                                                            </div>
                                                            <div className="text-xs text-brand-400 flex items-center gap-1">
                                                                <MapPin className="w-3 h-3" />
                                                                {classInSlot.location}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <button
                                                            onClick={() => setShowAddModal(true)}
                                                            className="w-full h-16 border-2 border-dashed border-slate-700 rounded-lg hover:border-brand-400 hover:bg-brand-500/20 transition-colors text-slate-400 hover:text-brand-400"
                                                        >
                                                            <Plus className="w-4 h-4 mx-auto" />
                                                        </button>
                                                    )}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    {MOCK_CLASSES.map((cls) => (
                        <div
                            key={cls.id}
                            className="premium-card rounded-2xl border border-slate-700 shadow-sm p-6 hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-white">{cls.title}</h3>
                                        <span className="px-2.5 py-1 bg-brand-500/20 text-brand-400 rounded-full text-xs font-semibold">
                                            {cls.category}
                                        </span>
                                    </div>
                                    <p className="text-slate-300 text-sm mb-4">{cls.description}</p>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                        <div className="flex items-center gap-2 text-slate-200">
                                            <CalendarIcon className="w-4 h-4 text-brand-400" />
                                            <span>{cls.day}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-200">
                                            <Clock className="w-4 h-4 text-brand-400" />
                                            <span>{cls.time}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-200">
                                            <MapPin className="w-4 h-4 text-brand-400" />
                                            <span>{cls.location}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-200">
                                            <Users className="w-4 h-4 text-brand-400" />
                                            <span>{cls.instructorName}</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="text-brand-400 hover:text-brand-400 font-medium text-sm">
                                    Edit
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showAddModal && (
                <AddClassModal onClose={() => setShowAddModal(false)} />
            )}
        </div>
    );
}

function AddClassModal({ onClose }: { onClose: () => void }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="premium-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-2xl font-bold text-white">Schedule New Class</h2>
                    <p className="text-slate-300 mt-1">Book a time slot for a vendor's class</p>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-200 mb-2">Vendor</label>
                            <select className="w-full px-4 py-2 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 premium-card">
                                <option value="">Select vendor...</option>
                                {MOCK_VENDORS.filter(v => v.status === 'Active').map(vendor => (
                                    <option key={vendor.id} value={vendor.id}>{vendor.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-200 mb-2">Instructor</label>
                            <select className="w-full px-4 py-2 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 premium-card">
                                <option value="">Select instructor...</option>
                                {MOCK_INSTRUCTORS.map(instructor => (
                                    <option key={instructor.id} value={instructor.id}>{instructor.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-200 mb-2">Class Title</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                            placeholder="e.g., Morning Yoga Flow"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-200 mb-2">Day</label>
                            <select className="w-full px-4 py-2 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 premium-card">
                                <option value="">Select day...</option>
                                <option>Monday</option>
                                <option>Tuesday</option>
                                <option>Wednesday</option>
                                <option>Thursday</option>
                                <option>Friday</option>
                                <option>Saturday</option>
                                <option>Sunday</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-200 mb-2">Time</label>
                            <input
                                type="time"
                                className="w-full px-4 py-2 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-200 mb-2">Location</label>
                        <select className="w-full px-4 py-2 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 premium-card">
                            <option value="">Select location...</option>
                            <option>Yoga Studio</option>
                            <option>Main Hall</option>
                            <option>Community Pool</option>
                            <option>Tennis Court</option>
                            <option>Clubhouse</option>
                        </select>
                    </div>
                </div>

                <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 text-slate-300 hover:bg-slate-100 rounded-lg font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-gradient-to-r from-brand-500 to-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors"
                    >
                        Schedule Class
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
