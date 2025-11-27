
import React, { useState } from 'react';
import { DollarSign, CheckCircle, Clock, FileText, ArrowUpRight, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { MOCK_PAYMENTS } from '../lib/mockData';

export default function Payments() {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'reports'>('dashboard');

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-white">Financial Overview</h1>
                    <p className="text-slate-300">Track vendor payments and generate invoices.</p>
                </div>
                <div className="flex glass-panel p-1 rounded-xl border border-slate-700/50">
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={cn(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                            activeTab === 'dashboard' ? "bg-gradient-to-r from-brand-500/20 to-amber-500/20 text-brand-400 border border-brand-500/30" : "text-slate-400 hover:text-slate-200"
                        )}
                    >
                        Dashboard
                    </button>
                    <button
                        onClick={() => setActiveTab('reports')}
                        className={cn(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                            activeTab === 'reports' ? "bg-gradient-to-r from-brand-500/20 to-amber-500/20 text-brand-400 border border-brand-500/30" : "text-slate-400 hover:text-slate-200"
                        )}
                    >
                        Reports
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'dashboard' ? (
                    <motion.div
                        key="dashboard"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-8"
                    >
                        {/* Summary Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard title="Total Due (Oct)" value="$1,250" icon={<Clock className="w-6 h-6 text-yellow-400" />} color="yellow" />
                            <StatCard title="Paid (Oct)" value="$1,200" icon={<CheckCircle className="w-6 h-6 text-green-400" />} color="green" />
                            <StatCard title="Projected (Nov)" value="$2,450" icon={<ArrowUpRight className="w-6 h-6 text-brand-400" />} color="brand" />
                        </div>

                        {/* Vendor Payment Cards */}
                        <div>
                            <h2 className="text-lg font-bold text-white mb-4">Pending Payments</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {MOCK_PAYMENTS.filter(p => p.status === 'Pending').map((payment) => (
                                    <PaymentCard key={payment.id} payment={payment} />
                                ))}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-white mb-4">Recently Paid</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {MOCK_PAYMENTS.filter(p => p.status === 'Paid').map((payment) => (
                                    <PaymentCard key={payment.id} payment={payment} />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="reports"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="premium-card overflow-hidden"
                    >
                        <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
                            <h2 className="text-lg font-bold text-white">Payment History</h2>
                            <button className="btn-secondary py-2 px-4 flex items-center gap-2 text-sm">
                                <Download className="w-4 h-4" /> Export CSV
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-slate-300">
                                <thead className="bg-slate-800/50 text-slate-200 font-semibold">
                                    <tr>
                                        <th className="px-6 py-4">Vendor</th>
                                        <th className="px-6 py-4">Month</th>
                                        <th className="px-6 py-4">Classes</th>
                                        <th className="px-6 py-4">Amount</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700/50">
                                    {MOCK_PAYMENTS.map((payment) => (
                                        <tr key={payment.id} className="hover:bg-slate-800/30 transition-colors">
                                            <td className="px-6 py-4 font-medium text-white">{payment.vendorName}</td>
                                            <td className="px-6 py-4">{payment.month}</td>
                                            <td className="px-6 py-4">{payment.classesCount}</td>
                                            <td className="px-6 py-4 font-medium text-white">${payment.amount}</td>
                                            <td className="px-6 py-4">
                                                <span className={cn(
                                                    "px-2.5 py-1 rounded-full text-xs font-semibold border",
                                                    payment.status === 'Paid' ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                                                )}>
                                                    {payment.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-brand-400 hover:text-brand-300 font-medium">View Invoice</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function StatCard({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: 'brand' | 'green' | 'yellow' }) {
    const bgColors = {
        brand: 'from-brand-500/20 to-brand-600/20 border-brand-500/30',
        green: 'from-green-500/20 to-green-600/20 border-green-500/30',
        yellow: 'from-yellow-500/20 to-yellow-600/20 border-yellow-500/30',
    };

    return (
        <div className="premium-card p-6 flex items-center gap-4">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br border", bgColors[color])}>
                {icon}
            </div>
            <div>
                <p className="text-sm text-slate-400 font-medium">{title}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
            </div>
        </div>
    );
}

function PaymentCard({ payment }: { payment: any }) {
    return (
        <div className="premium-card p-6 hover:border-brand-500/50 transition-all relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="font-bold text-white text-lg">{payment.vendorName}</h3>
                    <p className="text-sm text-slate-400">{payment.month}</p>
                </div>
                <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    payment.status === 'Paid' ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                )}>
                    <DollarSign className="w-5 h-5" />
                </div>
            </div>

            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Total Classes</span>
                    <span className="font-medium text-slate-200">{payment.classesCount}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Amount Due</span>
                    <span className="font-bold text-white text-lg">${payment.amount}</span>
                </div>
            </div>

            {payment.status === 'Pending' ? (
                <button className="btn-primary w-full py-2.5">
                    Mark as Paid
                </button>
            ) : (
                <button className="w-full py-2.5 bg-slate-800/50 text-slate-300 border border-slate-700 rounded-xl font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                    <FileText className="w-4 h-4" /> View Invoice
                </button>
            )}
        </div>
    );
}
