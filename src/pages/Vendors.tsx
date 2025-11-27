import { useState } from 'react';
import { Plus, Search, MoreVertical, CheckCircle, XCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

// Mock Data
const MOCK_VENDORS = [
    { id: 1, name: 'Zen Yoga Studio', contact: 'Sarah Smith', email: 'sarah@zenyoga.com', status: 'Active', category: 'Wellness' },
    { id: 2, name: 'Kickstart Karate', contact: 'Mike Jones', email: 'mike@kickstart.com', status: 'Active', category: 'Sports' },
    { id: 3, name: 'Splash Swim School', contact: 'Emily Davis', email: 'emily@splash.com', status: 'Pending', category: 'Sports' },
    { id: 4, name: 'Chess Masters', contact: 'Robert Brown', email: 'rob@chess.com', status: 'Inactive', category: 'Education' },
];

export default function Vendors() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-white">Vendors</h1>
                    <p className="text-slate-300">Manage external vendors and instructors.</p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Add Vendor
                </button>
            </div>

            {/* Filters & Search */}
            <div className="flex gap-4 premium-card p-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search vendors..."
                        className="w-full pl-10 pr-4 py-2 border border-slate-700 rounded-lg bg-slate-800/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-slate-800"
                    />
                </div>
                <select className="px-4 py-2 border border-slate-700 rounded-lg bg-slate-800/50 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500">
                    <option>All Categories</option>
                    <option>Wellness</option>
                    <option>Sports</option>
                    <option>Education</option>
                </select>
                <select className="px-4 py-2 border border-slate-700 rounded-lg bg-slate-800/50 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500">
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Pending</option>
                    <option>Inactive</option>
                </select>
            </div>

            {/* Vendors Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_VENDORS.map((vendor) => (
                    <VendorCard key={vendor.id} vendor={vendor} />
                ))}
            </div>

            {/* Add Vendor Modal (Placeholder) */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="premium-card w-full max-w-lg p-6 m-4"
                    >
                        <h2 className="text-xl font-bold text-white mb-4">Onboard New Vendor</h2>
                        <p className="text-slate-300 mb-6">Send an invite or manually add vendor details.</p>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-200 mb-1">Business Name</label>
                                <input type="text" className="w-full px-3 py-2 border border-slate-700 rounded-lg bg-slate-800/50 text-slate-100 focus:ring-2 focus:ring-brand-500 focus:bg-slate-800" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-200 mb-1">Email Address</label>
                                <input type="email" className="w-full px-3 py-2 border border-slate-700 rounded-lg bg-slate-800/50 text-slate-100 focus:ring-2 focus:ring-brand-500 focus:bg-slate-800" />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-8">
                            <button
                                onClick={() => setIsAddModalOpen(false)}
                                className="px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg font-medium"
                            >
                                Cancel
                            </button>
                            <button className="btn-primary px-4 py-2">
                                Send Invite
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}

function VendorCard({ vendor }: { vendor: any }) {
    const statusColors = {
        Active: 'bg-green-500/20 text-green-400 border-green-500/30',
        Pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        Inactive: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
    };

    const StatusIcon = {
        Active: CheckCircle,
        Pending: Clock,
        Inactive: XCircle,
    }[vendor.status as keyof typeof statusColors] || Clock;

    return (
        <div className="premium-card p-6 group relative">
            <div className="absolute top-4 right-4">
                <button className="p-2 text-slate-500 hover:text-brand-400 rounded-full hover:bg-slate-800 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                </button>
            </div>

            <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-600/20 border border-brand-500/30 text-brand-400 flex items-center justify-center font-bold text-lg">
                    {vendor.name.charAt(0)}
                </div>
                <div>
                    <h3 className="font-bold text-white">{vendor.name}</h3>
                    <p className="text-sm text-slate-400">{vendor.category}</p>
                </div>
            </div>

            <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Contact</span>
                    <span className="font-medium text-slate-200">{vendor.contact}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Email</span>
                    <span className="font-medium text-slate-200 truncate max-w-[150px]">{vendor.email}</span>
                </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 border", statusColors[vendor.status as keyof typeof statusColors])}>
                    <StatusIcon className="w-3.5 h-3.5" />
                    {vendor.status}
                </span>
                <button className="text-sm font-semibold text-brand-400 hover:text-brand-300">
                    View Details
                </button>
            </div>
        </div>
    );
}
