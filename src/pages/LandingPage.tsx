import { ArrowRight, Calendar, CreditCard, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-slate-950 font-sans text-slate-100">
            {/* Navbar */}
            <nav className="fixed w-full z-50 glass-panel">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-brand-500/50">
                                C
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-brand-500">
                                CommunityConnect
                            </span>
                        </div>
                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#features" className="text-slate-300 hover:text-brand-400 transition-colors font-medium">Features</a>
                            <a href="#testimonials" className="text-slate-300 hover:text-brand-400 transition-colors font-medium">Testimonials</a>
                            <button className="text-brand-400 font-semibold hover:text-brand-300 transition-colors">
                                Login
                            </button>
                            <button className="btn-primary py-2 px-4 text-sm">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden relative">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-950/95 z-10"></div>
                    <img
                        src="/images/apartment_hero_dark_1764215024088.png"
                        alt="Background"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>

                {/* Animated Gradient Blobs */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-brand-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute top-40 right-10 w-96 h-96 bg-amber-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000"></div>
                    <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-orange-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-block py-2 px-5 rounded-full bg-gradient-to-r from-brand-500/20 to-amber-500/20 backdrop-blur-xl text-brand-400 text-sm font-bold mb-6 border border-brand-500/30 shadow-lg shadow-brand-500/20">
                            ✨ For Forward-Thinking Communities
                        </span>
                        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-8 leading-tight">
                            Streamline your <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-brand-500 to-amber-500 animate-gradient" style={{ backgroundSize: '200% 200%' }}>
                                community classes
                            </span>
                        </h1>
                        <p className="mt-6 max-w-3xl mx-auto text-2xl text-slate-200 mb-12 leading-relaxed font-medium">
                            The all-in-one platform for Facility Managers to onboard vendors, schedule classes, and track payments effortlessly.
                        </p>
                        <div className="flex justify-center gap-6">
                            <a href="/onboarding" className="btn-primary flex items-center gap-3 text-xl px-10 py-5">
                                Start for Free <ArrowRight className="w-6 h-6" />
                            </a>
                            <button className="btn-secondary text-xl px-10 py-5">
                                Book a Demo
                            </button>
                        </div>
                    </motion.div>

                    {/* Hero Image / Dashboard Preview with Images */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="mt-20 relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-500/20 border border-slate-700/50 bg-slate-900/50 backdrop-blur-xl max-w-6xl mx-auto transform hover:scale-105 transition-transform duration-500">
                            {/* Browser Chrome */}
                            <div className="absolute top-0 w-full h-14 bg-slate-800/80 backdrop-blur-xl border-b border-slate-700/50 flex items-center px-6 space-x-2 z-10">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <div className="ml-4 flex-1 bg-slate-900/50 rounded-md px-4 py-1.5 text-sm text-slate-400">
                                    communityconnect.app/dashboard
                                </div>
                            </div>

                            {/* Dashboard Preview with Class Images */}
                            <div className="pt-14 pb-8 px-8 bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl min-h-[500px]">
                                <div className="grid grid-cols-3 gap-6 mt-8">
                                    {/* Yoga Class Card */}
                                    <div className="premium-card overflow-hidden transform hover:scale-105 transition-all">
                                        <img src="/images/yoga_class_hero_1764211226583.png" alt="Yoga Class" className="w-full h-40 object-cover opacity-80" />
                                        <div className="p-4">
                                            <h3 className="font-bold text-white mb-1">Morning Yoga</h3>
                                            <p className="text-sm text-slate-400">Mon, Wed, Fri</p>
                                        </div>
                                    </div>

                                    {/* Karate Class Card */}
                                    <div className="premium-card overflow-hidden transform hover:scale-105 transition-all">
                                        <img src="/images/karate_class_hero_1764211245631.png" alt="Karate Class" className="w-full h-40 object-cover opacity-80" />
                                        <div className="p-4">
                                            <h3 className="font-bold text-white mb-1">Kids Karate</h3>
                                            <p className="text-sm text-slate-400">Tue, Thu</p>
                                        </div>
                                    </div>

                                    {/* Swimming Class Card */}
                                    <div className="premium-card overflow-hidden transform hover:scale-105 transition-all">
                                        <img src="/images/swimming_class_hero_1764211262449.png" alt="Swimming Class" className="w-full h-40 object-cover opacity-80" />
                                        <div className="p-4">
                                            <h3 className="font-bold text-white mb-1">Swimming</h3>
                                            <p className="text-sm text-slate-400">Saturday</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Glow Elements */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-500 rounded-full opacity-15 blur-3xl animate-pulse animation-delay-2000"></div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <img
                        src="/images/community_facilities_dark_1764215037995.png"
                        alt="Pattern"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="inline-block py-2 px-5 rounded-full bg-gradient-to-r from-brand-500/20 to-amber-500/20 backdrop-blur-xl border border-brand-500/30 text-brand-400 text-sm font-bold mb-4 shadow-lg shadow-brand-500/20">
                                POWERFUL FEATURES
                            </span>
                            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                                Everything you need to <br />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-amber-500">
                                    run classes
                                </span>
                            </h2>
                            <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed font-medium">
                                From vendor verification to monthly invoicing, we handle the heavy lifting so you can focus on your community.
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<ShieldCheck className="w-10 h-10" />}
                            title="Vendor Verification"
                            description="Onboard vendors securely. Collect ID proofs, insurance, and certifications before they start teaching."
                            gradient="from-brand-500 to-brand-600"
                        />
                        <FeatureCard
                            icon={<Calendar className="w-10 h-10" />}
                            title="Smart Scheduling"
                            description="Book specific slots at specific locations. Avoid conflicts and manage facility usage efficiently."
                            gradient="from-amber-500 to-orange-600"
                        />
                        <FeatureCard
                            icon={<CreditCard className="w-10 h-10" />}
                            title="Payment Tracking"
                            description="Track monthly usage charges. Generate invoices and mark payments as collected with a single click."
                            gradient="from-orange-500 to-brand-600"
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-brand-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-2000"></div>
                    <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-orange-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
                </div>

                <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                            Ready to transform <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-amber-500">
                                your community?
                            </span>
                        </h2>
                        <p className="text-2xl text-slate-300 mb-12 leading-relaxed">
                            Join hundreds of facility managers who are saving time and increasing resident satisfaction.
                        </p>
                        <button className="btn-primary px-12 py-5 text-xl">
                            Get Started Now
                        </button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, description, gradient }: {
    icon: React.ReactNode,
    title: string,
    description: string,
    gradient: string
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="premium-card p-8 group"
        >
            <div className={`mb-6 bg-gradient-to-br ${gradient} w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:scale-110 transition-transform duration-300 text-white`}>
                {icon}
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-400 transition-colors">{title}</h3>
            <p className="text-slate-200 leading-relaxed text-lg">
                {description}
            </p>
        </motion.div>
    );
}
