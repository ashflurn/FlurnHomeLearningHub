import { useState } from 'react';
import { Calendar, Filter, MapPin, Clock, Users, ExternalLink, MessageSquare, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { MOCK_CLASSES } from '../lib/mockData';

export default function CommunityTimetable() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedDay, setSelectedDay] = useState('All');
    const [showRequestModal, setShowRequestModal] = useState(false);

    const categories = ['All', 'Wellness', 'Sports', 'Education'];
    const days = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    const filteredClasses = MOCK_CLASSES.filter(cls => {
        const categoryMatch = selectedCategory === 'All' || cls.category === selectedCategory;
        const dayMatch = selectedDay === 'All' || cls.day === selectedDay;
        return categoryMatch && dayMatch;
    });

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <div className="premium-card border-b border-slate-700 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-white">Sunshine Apartments</h1>
                            <p className="text-slate-300 mt-1">Community Class Schedule</p>
                        </div>
                        <button
                            onClick={() => setShowRequestModal(true)}
                            className="btn-primary flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" />
                            Request New Class
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Filters */}
                <div className="premium-card rounded-2xl border border-slate-700 shadow-sm p-6 mb-8">
                    <div className="flex items-center gap-2 mb-4">
                        <Filter className="w-5 h-5 text-brand-400" />
                        <h2 className="font-semibold text-white">Filter Classes</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-200 mb-2">Category</label>
                            <div className="flex flex-wrap gap-2">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={cn(
                                            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                            selectedCategory === cat
                                                ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30"
                                                : "bg-slate-100 text-slate-200 hover:bg-slate-200"
                                        )}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-200 mb-2">Day of Week</label>
                            <select
                                value={selectedDay}
                                onChange={(e) => setSelectedDay(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 premium-card"
                            >
                                {days.map(day => (
                                    <option key={day} value={day}>{day}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Classes Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredClasses.map((cls) => (
                        <ClassCard key={cls.id} classData={cls} />
                    ))}
                </div>

                {filteredClasses.length === 0 && (
                    <div className="text-center py-16">
                        <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <p className="text-slate-500 text-lg">No classes found for the selected filters.</p>
                    </div>
                )}
            </div>

            {/* Request New Class Modal */}
            {showRequestModal && (
                <RequestClassModal onClose={() => setShowRequestModal(false)} />
            )}
        </div>
    );
}

function ClassCard({ classData }: { classData: any }) {
    const handleEnquire = () => {
        if (classData.externalLink) {
            window.open(classData.externalLink, '_blank');
        } else {
            // SMS fallback
            window.location.href = `sms:${classData.phone || '555-0000'}?body=Hi, I'm interested in ${classData.title}`;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="premium-card rounded-2xl border border-slate-700 shadow-sm hover:shadow-lg transition-all overflow-hidden"
        >
            <div className="bg-gradient-to-br from-brand-500 to-brand-600 p-6 text-white">
                <div className="flex justify-between items-start mb-2">
                    <span className="px-2.5 py-1 premium-card/20 rounded-full text-xs font-semibold">
                        {classData.category}
                    </span>
                    <span className="text-sm font-medium">{classData.day}</span>
                </div>
                <h3 className="text-xl font-bold mt-3">{classData.title}</h3>
                <p className="text-brand-50 text-sm mt-1">{classData.vendorName}</p>
            </div>

            <div className="p-6 space-y-4">
                <p className="text-slate-300 text-sm">{classData.description}</p>

                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-200">
                        <Clock className="w-4 h-4 text-brand-400" />
                        <span>{classData.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-200">
                        <MapPin className="w-4 h-4 text-brand-400" />
                        <span>{classData.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-200">
                        <Users className="w-4 h-4 text-brand-400" />
                        <span>{classData.ageGroup}</span>
                    </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-lg font-bold text-white">{classData.price}</span>
                    <button
                        onClick={handleEnquire}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-500 to-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors text-sm"
                    >
                        {classData.externalLink ? (
                            <>
                                Book Now <ExternalLink className="w-4 h-4" />
                            </>
                        ) : (
                            <>
                                Enquire <MessageSquare className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </div>

                <div className="text-xs text-slate-500">
                    Instructor: {classData.instructorName}
                </div>
            </div>
        </motion.div>
    );
}

function RequestClassModal({ onClose }: { onClose: () => void }) {
    const popularPrograms = [
        { name: 'Zumba', icon: '💃' },
        { name: 'Chess', icon: '♟️' },
        { name: 'Art & Craft', icon: '🎨' },
        { name: 'Dance', icon: '🩰' },
        { name: 'Cooking', icon: '👨‍🍳' },
        { name: 'Music', icon: '🎵' },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="premium-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-2xl font-bold text-white">Request a New Class</h2>
                    <p className="text-slate-300 mt-1">Tell us what you'd like to see at Sunshine Apartments</p>
                </div>

                <div className="p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-200 mb-3">Popular Programs</label>
                        <div className="grid grid-cols-3 gap-3">
                            {popularPrograms.map((program) => (
                                <button
                                    key={program.name}
                                    className="p-4 border-2 border-slate-700 rounded-xl hover:border-brand-500 hover:bg-brand-500/20 transition-all text-center"
                                >
                                    <div className="text-3xl mb-2">{program.icon}</div>
                                    <div className="text-sm font-medium text-slate-200">{program.name}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-200 mb-2">Or describe your request</label>
                        <textarea
                            rows={4}
                            className="w-full px-4 py-3 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                            placeholder="E.g., I'd love to see a pottery class for adults on weekends..."
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-200 mb-2">Your Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-200 mb-2">Email</label>
                            <input
                                type="email"
                                className="w-full px-4 py-2 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
                            />
                        </div>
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
                        Submit Request
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
