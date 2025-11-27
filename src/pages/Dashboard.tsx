import { TrendingUp, Users, Calendar, DollarSign, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Welcome back!</h1>
                <p className="text-slate-300">Here's what's happening at Sunshine Apartments</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Active Vendors"
                    value="3"
                    change="+1 this month"
                    icon={<Users className="w-6 h-6 text-brand-400" />}
                    trend="up"
                />
                <StatCard
                    title="Classes This Week"
                    value="12"
                    change="4 upcoming"
                    icon={<Calendar className="w-6 h-6 text-amber-400" />}
                    trend="neutral"
                />
                <StatCard
                    title="Revenue (Oct)"
                    value="$2,450"
                    change="+12% vs Sept"
                    icon={<DollarSign className="w-6 h-6 text-green-400" />}
                    trend="up"
                />
                <StatCard
                    title="Pending Approvals"
                    value="1"
                    change="Vendor verification"
                    icon={<AlertCircle className="w-6 h-6 text-yellow-400" />}
                    trend="neutral"
                />
            </div>

            {/* Quick Actions */}
            <div className="premium-card p-6">
                <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
                <div className="grid md:grid-cols-3 gap-4">
                    <QuickActionCard
                        title="Add New Vendor"
                        description="Onboard a new class provider"
                        icon="👥"
                        link="/dashboard/vendors"
                    />
                    <QuickActionCard
                        title="Schedule Class"
                        description="Book a new time slot"
                        icon="📅"
                        link="/dashboard/classes"
                    />
                    <QuickActionCard
                        title="Process Payments"
                        description="Review pending invoices"
                        icon="💰"
                        link="/dashboard/payments"
                    />
                </div>
            </div>

            {/* Recent Activity */}
            <div className="premium-card p-6">
                <h2 className="text-lg font-bold text-white mb-4">Recent Activity</h2>
                <div className="space-y-4">
                    <ActivityItem
                        icon={<CheckCircle className="w-5 h-5 text-green-400" />}
                        title="Payment received from Zen Yoga Studio"
                        time="2 hours ago"
                    />
                    <ActivityItem
                        icon={<Calendar className="w-5 h-5 text-brand-400" />}
                        title="New class scheduled: Kids Karate Basics"
                        time="5 hours ago"
                    />
                    <ActivityItem
                        icon={<Users className="w-5 h-5 text-amber-400" />}
                        title="Vendor approved: Splash Swim School"
                        time="1 day ago"
                    />
                    <ActivityItem
                        icon={<AlertCircle className="w-5 h-5 text-yellow-400" />}
                        title="Pending verification for Chess Masters"
                        time="2 days ago"
                    />
                </div>
            </div>

            {/* Upcoming Classes */}
            <div className="premium-card p-6">
                <h2 className="text-lg font-bold text-white mb-4">This Week's Classes</h2>
                <div className="space-y-3">
                    <ClassPreview day="Monday" time="7:00 AM" title="Morning Hatha Yoga" location="Yoga Studio" />
                    <ClassPreview day="Tuesday" time="4:00 PM" title="Kids Karate Basics" location="Main Hall" />
                    <ClassPreview day="Wednesday" time="6:00 PM" title="Evening Vinyasa Flow" location="Yoga Studio" />
                    <ClassPreview day="Saturday" time="10:00 AM" title="Beginner Swimming" location="Community Pool" />
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, change, icon, trend }: {
    title: string;
    value: string;
    change: string;
    icon: React.ReactNode;
    trend: 'up' | 'down' | 'neutral';
}) {
    const trendColors = {
        up: 'text-green-400',
        down: 'text-red-400',
        neutral: 'text-slate-400',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="premium-card p-6 hover:border-brand-500/50 transition-all"
        >
            <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center">
                    {icon}
                </div>
                <TrendingUp className={`w-5 h-5 ${trend === 'up' ? 'text-green-400' : 'text-slate-600'}`} />
            </div>
            <div>
                <p className="text-sm text-slate-400 font-medium mb-1">{title}</p>
                <p className="text-3xl font-bold text-white mb-1">{value}</p>
                <p className={`text-sm font-medium ${trendColors[trend]}`}>{change}</p>
            </div>
        </motion.div>
    );
}

function QuickActionCard({ title, description, icon, link }: {
    title: string;
    description: string;
    icon: string;
    link: string;
}) {
    return (
        <a
            href={link}
            className="block p-4 border-2 border-slate-700 rounded-xl hover:border-brand-500 hover:bg-brand-500/10 transition-all group bg-slate-800/30"
        >
            <div className="text-4xl mb-3">{icon}</div>
            <h3 className="font-bold text-white mb-1 group-hover:text-brand-400">{title}</h3>
            <p className="text-sm text-slate-300">{description}</p>
        </a>
    );
}

function ActivityItem({ icon, title, time }: {
    icon: React.ReactNode;
    title: string;
    time: string;
}) {
    return (
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
            <div className="mt-0.5">{icon}</div>
            <div className="flex-1">
                <p className="text-sm font-medium text-slate-200">{title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{time}</p>
            </div>
        </div>
    );
}

function ClassPreview({ day, time, title, location }: {
    day: string;
    time: string;
    title: string;
    location: string;
}) {
    return (
        <div className="flex items-center justify-between p-3 border border-slate-700 rounded-lg hover:bg-slate-800/50 transition-colors bg-slate-800/30">
            <div className="flex items-center gap-4">
                <div className="text-center">
                    <div className="text-xs font-semibold text-brand-400 uppercase">{day}</div>
                    <div className="text-sm text-slate-300">{time}</div>
                </div>
                <div>
                    <p className="font-semibold text-white">{title}</p>
                    <p className="text-sm text-slate-400">{location}</p>
                </div>
            </div>
            <button className="text-brand-400 hover:text-brand-300 font-medium text-sm">View</button>
        </div>
    );
}
