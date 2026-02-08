import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTrials } from '../hooks/useTrials';
import StatCard from '../components/StatCard';
import TrialTable from '../components/TrialTable';
import FilterPanel from '../components/FilterPanel';
import ThreatBreakdown from '../components/ThreatBreakdown';
import FeatureCards from '../components/FeatureCards';
import LoadingSkeleton from '../components/LoadingSkeleton';
import EmptyState from '../components/EmptyState';
import { Activity, AlertTriangle, FileText, TrendingUp, ArrowRight, Play, ChevronDown, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

const Dashboard = () => {
    const { trials, loading, error } = useTrials();
    const [filters, setFilters] = useState({ search: '', status: '', phase: '' });
    const [visibleCount, setVisibleCount] = useState(20);
    const navigate = useNavigate();

    const filteredTrials = useMemo(() => {
        return trials.filter(trial => {
            const matchesSearch = trial.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                trial.id.toLowerCase().includes(filters.search.toLowerCase());
            const matchesStatus = !filters.status || trial.status === filters.status;
            const matchesPhase = !filters.phase || trial.phase === filters.phase;
            return matchesSearch && matchesStatus && matchesPhase;
        });
    }, [trials, filters]);

    // Reset visible count when filters change
    React.useEffect(() => {
        setVisibleCount(20);
    }, [filters]);

    const stats = useMemo(() => {
        const total = trials.length;
        const highRisk = trials.filter(t => t.threatLevel === 'High').length;
        const active = trials.filter(t => t.status === 'Active' || t.status === 'Recruiting').length;
        const avgScore = total ? Math.round(trials.reduce((acc, t) => acc + t.threatScore, 0) / total) : 0;

        return [
            { title: 'Total Trials', value: total, icon: FileText, trend: 'up', trendValue: '+12%' },
            { title: 'High Risk Trials', value: highRisk, icon: AlertTriangle, trend: highRisk > 2 ? 'down' : 'neutral', trendValue: '2' },
            { title: 'Active Studies', value: active, icon: Activity, trend: 'up', trendValue: '+5%' },
            { title: 'Avg Threat Score', value: avgScore, icon: TrendingUp, trend: avgScore > 50 ? 'up' : 'down', trendValue: '-3%' },
        ];
    }, [trials]);

    const videoRef = React.useRef(null);

    React.useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.6;
        }
    }, []);

    if (error) throw error;

    return (
        <motion.div
            className="space-y-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Hero Section - Mankind Pharma Style */}
            <section className="relative overflow-hidden min-h-[80vh] flex items-center" aria-label="Dashboard hero">
                {/* Background Video */}
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 w-full h-full object-cover"
                    aria-hidden="true"
                >
                    <source src="/Corporate_Tech_Data_Visualization_Video.mp4" type="video/mp4" />
                </video>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#004d4d]/90 via-[#006666]/80 to-[#008080]/70" />

                {/* Decorative Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        className="absolute top-1/4 -right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"
                        animate={{
                            y: [0, -30, 0],
                            scale: [1, 1.1, 1]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                    <motion.div
                        className="absolute -bottom-32 -left-20 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl"
                        animate={{
                            y: [0, 20, 0],
                            scale: [1, 1.05, 1]
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1
                        }}
                    />
                    <motion.div
                        className="absolute top-10 left-1/4 w-64 h-64 bg-[#008080]/10 rounded-full blur-3xl"
                        animate={{
                            y: [0, -20, 0],
                            x: [0, 10, 0]
                        }}
                        transition={{
                            duration: 7,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 2
                        }}
                    />

                    {/* Grid Pattern */}
                    <div className="absolute inset-0" style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)',
                        backgroundSize: '40px 40px'
                    }} />
                </div>

                <div className="container mx-auto px-6 py-20 relative z-10">
                    <motion.div
                        className="max-w-3xl"
                        variants={staggerContainer}
                        initial="initial"
                        animate="animate"
                    >
                        {/* Badge */}
                        <motion.div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium mb-6"
                            variants={fadeInUp}
                        >
                            <span className="w-2 h-2 bg-[#008080] rounded-full animate-pulse" />
                            AI-Powered Clinical Intelligence
                        </motion.div>

                        <motion.h1
                            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight"
                            variants={fadeInUp}
                        >
                            Advancing Healthcare
                            <span className="block text-white/80">& Clinical Excellence</span>
                        </motion.h1>

                        <motion.p
                            className="text-white/70 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed"
                            variants={fadeInUp}
                        >
                            Monitor clinical trials, identify risks with AI-powered analysis, and gain actionable insights for better decision making in pharmaceutical research.
                        </motion.p>

                        <motion.div
                            className="flex flex-wrap items-center gap-4"
                            variants={fadeInUp}
                        >
                            <motion.button
                                className="inline-flex items-center gap-2 bg-white text-[#006666] px-8 py-4 rounded-xl font-semibold shadow-lg"
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => document.querySelector('.container.mx-auto.px-6.py-16')?.scrollIntoView({ behavior: 'smooth' })}
                                aria-label="Explore dashboard content"
                            >
                                <Play size={18} className="fill-current" aria-hidden="true" />
                                Explore Dashboard
                            </motion.button>
                            <motion.button
                                className="inline-flex items-center gap-2 bg-[#004c4c] text-white px-8 py-4 rounded-xl font-semibold shadow-lg border-2 border-white"
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => navigate('/about')}
                                aria-label="Learn more about PharmaSight"
                            >
                                Learn More
                                <ArrowRight size={18} aria-hidden="true" />
                            </motion.button>
                        </motion.div>

                        {/* Quick Stats */}
                        <motion.div
                            className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10"
                            variants={fadeInUp}
                        >
                            {[
                                { value: '2k+', label: 'Trials Monitored' },
                                { value: '87%', label: 'Risk Detection' },
                                { value: '24/7', label: 'Monitoring' }
                            ].map((stat, index) => (
                                <React.Fragment key={stat.label}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 + index * 0.1 }}
                                    >
                                        <div className="text-3xl font-bold text-white">{stat.value}</div>
                                        <div className="text-sm text-white/60">{stat.label}</div>
                                    </motion.div>
                                    {index < 2 && <div className="h-10 w-px bg-white/20" />}
                                </React.Fragment>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ChevronDown size={32} />
                </motion.div>
            </section>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-16 space-y-16">
                {/* About Section */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="w-full max-w-7xl mx-auto text-center relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#f0fafa] via-white to-[#e0f2f2] border border-[#b2d8d8]/30 shadow-xl p-16">
                        {/* Complex Background Composition - Simulating an Image */}
                        <div className="absolute inset-0 pointer-events-none">
                            {/* Abstract Grid */}
                            <div className="absolute inset-0 opacity-[0.03]" style={{
                                backgroundImage: 'linear-gradient(#006666 1px, transparent 1px), linear-gradient(90deg, #006666 1px, transparent 1px)',
                                backgroundSize: '40px 40px'
                            }} />

                            {/* Soft Bokeh Orbs */}
                            <motion.div
                                className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#008080]/5 rounded-full blur-3xl"
                                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                            />
                            <motion.div
                                className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#66b2b2]/5 rounded-full blur-3xl"
                                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                            />

                            {/* Accent Lines */}
                            <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#006666]/10 to-transparent" />
                            <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#006666]/10 to-transparent" />
                        </div>

                        <div className="relative z-10 flex flex-col items-center">
                            <span className="text-[#006666] font-bold text-sm uppercase tracking-[0.2em] bg-white/80 backdrop-blur-md px-6 py-2 rounded-full border border-[#006666]/10 shadow-sm mb-8">
                                About PharmaSight
                            </span>

                            <h2 className="text-4xl md:text-6xl font-bold text-[#004c4c] mb-8 leading-tight max-w-5xl">
                                Advancing Clinical Excellence Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#006666] to-[#00a0a0]">Intelligent Innovation</span>
                            </h2>

                            <p className="text-[#006666]/80 text-xl leading-relaxed mb-12 max-w-4xl mx-auto font-medium">
                                PharmaSight is a cutting-edge clinical intelligence platform that empowers pharmaceutical
                                companies with AI-powered insights. Our platform monitors clinical trials in real-time,
                                identifies potential risks early, and provides comprehensive analytics to support
                                data-driven decision making.
                            </p>

                            <div className="grid md:grid-cols-4 gap-6 w-full max-w-6xl mx-auto">
                                {[
                                    { text: 'Real-time Monitoring', icon: Activity },
                                    { text: 'AI Risk Detection', icon: AlertTriangle },
                                    { text: 'Regulatory Compliance', icon: CheckCircle },
                                    { text: 'Advanced Analytics', icon: TrendingUp }
                                ].map((item, i) => (
                                    <motion.div
                                        key={item.text}
                                        className="flex flex-col items-center gap-4 bg-white/70 backdrop-blur-sm border border-[#006666]/10 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.95)" }}
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-[#006666]/5 flex items-center justify-center text-[#006666] group-hover:scale-110 transition-transform duration-300">
                                            <item.icon size={24} />
                                        </div>
                                        <span className="font-semibold text-[#004c4c] text-lg">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Feature Cards Section */}
                <FeatureCards />

                {/* Stats Grid */}
                <motion.section
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-foreground">Overview</h2>
                            <p className="text-muted-foreground text-sm mt-1">Key metrics and performance indicators</p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {[...Array(4)].map((_, i) => <LoadingSkeleton key={i} className="h-36 rounded-2xl" />)}
                        </div>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <StatCard {...stat} />
                                </motion.div>
                            ))}
                        </div>
                    )}
                </motion.section>

                {/* Main Content Grid */}
                <section className="grid gap-6 lg:grid-cols-7">
                    <motion.div
                        className="lg:col-span-2"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <ThreatBreakdown data={[
                            { name: 'High', value: trials.filter(t => t.threatLevel === 'High').length, color: '#004c4c' },
                            { name: 'Medium', value: trials.filter(t => t.threatLevel === 'Medium').length, color: '#008080' },
                            { name: 'Low', value: trials.filter(t => t.threatLevel === 'Low').length, color: '#66b2b2' },
                        ]} />
                    </motion.div>
                    <motion.div
                        className="lg:col-span-5 space-y-6"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <FilterPanel filters={filters} onFilterChange={setFilters} />
                        {loading ? (
                            <LoadingSkeleton className="h-[400px] rounded-2xl" />
                        ) : filteredTrials.length > 0 ? (
                            <>
                                <TrialTable
                                    trials={filteredTrials.slice(0, visibleCount)}
                                    onRowClick={(id) => navigate(`/trials/${id}`)}
                                />

                                {visibleCount < filteredTrials.length && (
                                    <div className="flex justify-center pt-4">
                                        <button
                                            onClick={() => setVisibleCount(prev => prev + 20)}
                                            className="px-6 py-3 bg-white border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm flex items-center gap-2"
                                        >
                                            Load More Trials
                                            <ChevronDown size={16} />
                                        </button>
                                    </div>
                                )}

                                <div className="text-center text-xs text-muted-foreground mt-2">
                                    Showing {Math.min(visibleCount, filteredTrials.length)} of {filteredTrials.length} trials
                                </div>
                            </>
                        ) : (
                            <EmptyState title="No trials found" description="Adjust your filters or search query." />
                        )}
                    </motion.div>
                </section>
            </div>
        </motion.div>
    );
};

export default Dashboard;
