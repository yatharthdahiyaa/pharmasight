import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useTrials } from '../hooks/useTrials';
import {
    BarChart3,
    LineChart,
    PieChart,
    TrendingUp,
    Activity,
    Zap,
    Target,
    ArrowRight
} from 'lucide-react';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
};

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 }
};

const analyticsFeatures = [
    {
        icon: LineChart,
        title: 'Trend Analysis',
        description: 'Track patterns over time and identify emerging trends in your clinical data',
        color: 'from-[#66b2b2] to-[#008080]'
    },
    {
        icon: TrendingUp,
        title: 'Predictive Insights',
        description: 'AI-powered predictions to forecast trial outcomes and potential risks',
        color: 'from-[#004c4c] to-[#006666]'
    },
    {
        icon: PieChart,
        title: 'Data Visualization',
        description: 'Interactive charts and graphs for comprehensive data exploration',
        color: 'from-[#008080] to-[#006666]'
    },
    {
        icon: Target,
        title: 'Goal Tracking',
        description: 'Set and monitor KPIs with real-time progress tracking',
        color: 'from-[#b2d8d8] to-[#66b2b2]'
    }
];

const Analytics = () => {
    const { trials, loading } = useTrials();
    const navigate = useNavigate();
    const videoRef = React.useRef(null);

    React.useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.6;
        }
    }, []);

    // Calculate real metrics
    const stats = React.useMemo(() => {
        if (!trials.length) return [
            { label: 'Data Points Analyzed', value: '0', suffix: '' },
            { label: 'Synthetic Data Utilized', value: '0', suffix: '%' },
            { label: 'Avg Threat Score', value: '0', suffix: '' },
            { label: 'Trials Monitored', value: '0', suffix: '' }
        ];

        const totalTrials = trials.length;
        const syntheticCount = trials.filter(t => t.source !== 'clinicaltrials.gov').length;
        const avgThreat = Math.round(trials.reduce((acc, t) => acc + (t.threatScore || 0), 0) / totalTrials);
        const syntheticPct = Math.round((syntheticCount / totalTrials) * 100);

        return [
            { label: 'Data Points Analyzed', value: (totalTrials * 15).toLocaleString(), suffix: '+' }, // Approx 15 features per trial
            { label: 'Synthetic Data Utilized', value: syntheticPct, suffix: '%' },
            { label: 'Avg Threat Score', value: avgThreat, suffix: '' },
            { label: 'Trials Monitored', value: totalTrials, suffix: '' }
        ];
    }, [trials]);

    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
        >
            {/* Hero Section */}
            <section className="relative min-h-[50vh] flex items-center overflow-hidden" aria-label="Analytics overview">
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
                    <source src="/AI_Pharmaceutical_Data_Visualization.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-r from-[#006666]/95 to-[#008080]/80" />

                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                }} />

                <div className="container mx-auto px-6 py-20 relative z-10">
                    <motion.div
                        className="max-w-3xl"
                        initial="initial"
                        animate="animate"
                    >
                        <motion.div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium mb-6"
                            variants={fadeInUp}
                        >
                            <BarChart3 size={16} />
                            Advanced Analytics
                        </motion.div>

                        <motion.h1
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
                            variants={fadeInUp}
                            transition={{ delay: 0.1 }}
                        >
                            Data Analytics
                            <span className="block text-white/80 text-3xl md:text-4xl mt-2">
                                Powered by AI
                            </span>
                        </motion.h1>

                        <motion.p
                            className="text-white/70 text-lg max-w-2xl mb-8"
                            variants={fadeInUp}
                            transition={{ delay: 0.2 }}
                        >
                            Deep dive into trial data with advanced analytics tools.
                            Leverage machine learning to uncover patterns and make data-driven decisions.
                        </motion.p>

                        <motion.div
                            className="flex flex-wrap gap-4"
                            variants={fadeInUp}
                            transition={{ delay: 0.3 }}
                        >
                            <button
                                onClick={() => document.getElementById('analytics-content')?.scrollIntoView({ behavior: 'smooth' })}
                                className="inline-flex items-center gap-2 bg-white text-[#006666] px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all"
                                aria-label="Launch analytics features"
                            >
                                <Zap size={18} aria-hidden="true" />
                                Launch Analytics
                            </button>
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all"
                                aria-label="View dashboard demo"
                            >
                                <Activity size={18} aria-hidden="true" />
                                View Demo
                            </button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Metrics Section */}
            <section className="py-12 bg-card border-y">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {loading ? (
                            [1, 2, 3, 4].map(i => (
                                <div key={i} className="animate-pulse flex flex-col items-center">
                                    <div className="h-10 w-24 bg-gray-200 rounded mb-2"></div>
                                    <div className="h-4 w-32 bg-gray-100 rounded"></div>
                                </div>
                            ))
                        ) : (
                            stats.map((metric, index) => (
                                <motion.div
                                    key={metric.label}
                                    className="text-center"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <motion.div
                                        className="text-4xl md:text-5xl font-bold text-primary mb-2"
                                        initial={{ scale: 0.5 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", delay: index * 0.1 + 0.2 }}
                                    >
                                        {metric.value}{metric.suffix}
                                    </motion.div>
                                    <p className="text-muted-foreground text-sm">{metric.label}</p>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-foreground mb-3">Analytics Capabilities</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Powerful tools to extract insights from your clinical trial data
                        </p>
                    </motion.div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {analyticsFeatures.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all cursor-pointer"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <feature.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="bg-gradient-to-r from-[#006666] to-[#008080] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-center md:text-left">
                            <h2 className="text-3xl font-bold text-white mb-3">Ready to Unlock Insights?</h2>
                            <p className="text-white/70 max-w-xl">
                                Start exploring your data with our powerful analytics platform
                            </p>
                        </div>
                        <button
                            onClick={() => navigate('/')}
                            className="inline-flex items-center gap-2 bg-white text-[#006666] px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all whitespace-nowrap"
                        >
                            Get Started
                            <ArrowRight size={18} />
                        </button>
                    </motion.div>
                </div>
            </section>
        </motion.div >
    );
};

export default Analytics;
