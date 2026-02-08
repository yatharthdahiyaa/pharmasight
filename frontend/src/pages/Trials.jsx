import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useTrials } from '../hooks/useTrials'; // Fetch real data
import {
    FlaskConical,
    Search,
    Filter,
    Calendar,
    Users,
    Building2,
    ArrowRight,
    CheckCircle
} from 'lucide-react';
import TrialTable from '../components/TrialTable';
import LoadingSkeleton from '../components/LoadingSkeleton';

const therapeuticAreas = [
    'Oncology', 'Cardiology', 'Neurology', 'Immunology',
    'Dermatology', 'Infectious Diseases', 'Endocrinology', 'Gastroenterology'
];

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 }
};

const Trials = () => {
    const navigate = useNavigate();
    const { trials, loading, hasMore, loadMore, loadingMore } = useTrials(); // Fetch real data with pagination

    const videoRef = React.useRef(null);

    React.useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.6;
        }
    }, []);

    // Calculate real phase counts
    const phaseCounts = React.useMemo(() => {
        if (!trials.length) return { 'Phase 1': 0, 'Phase 2': 0, 'Phase 3': 0, 'Phase 4': 0 };

        return trials.reduce((acc, t) => {
            // Normalize phase string (e.g., "Phase I" -> "Phase 1")
            let p = t.phase || '';
            if (p.includes('I') && !p.includes('V')) p = p.replace('I', '1').replace('II', '2').replace('III', '3');
            if (p.includes('IV')) p = 'Phase 4';
            if (p.includes('Phase 1')) acc['Phase 1']++;
            else if (p.includes('Phase 2')) acc['Phase 2']++;
            else if (p.includes('Phase 3')) acc['Phase 3']++;
            else if (p.includes('Phase 4')) acc['Phase 4']++;
            return acc;
        }, { 'Phase 1': 0, 'Phase 2': 0, 'Phase 3': 0, 'Phase 4': 0 });
    }, [trials]);

    const trialPhases = [
        { phase: 'Phase 1', count: phaseCounts['Phase 1'], description: 'Safety & Dosage', color: 'from-[#b2d8d8] to-[#66b2b2]' },
        { phase: 'Phase 2', count: phaseCounts['Phase 2'], description: 'Efficacy & Side Effects', color: 'from-[#66b2b2] to-[#008080]' },
        { phase: 'Phase 3', count: phaseCounts['Phase 3'], description: 'Comparative Effectiveness', color: 'from-[#008080] to-[#006666]' },
        { phase: 'Phase 4', count: phaseCounts['Phase 4'], description: 'Post-Market Safety', color: 'from-[#004c4c] to-[#006666]' },
    ];

    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
        >
            {/* Hero Section with Background */}
            <section className="relative min-h-[50vh] flex items-center overflow-hidden">
                {/* Background Video */}
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/Futuristic_Clinical_Trial_Dashboard_Animation.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-r from-[#006666]/90 to-[#008080]/75" />

                {/* Pattern Overlay */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                }} />

                <div className="container mx-auto px-6 py-20 relative z-10">
                    <motion.div
                        className="max-w-3xl"
                        variants={staggerContainer}
                        initial="initial"
                        animate="animate"
                    >
                        <motion.div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium mb-6"
                            variants={fadeInUp}
                        >
                            <FlaskConical size={16} />
                            Clinical Trial Management
                        </motion.div>

                        <motion.h1
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
                            variants={fadeInUp}
                        >
                            Clinical Trials
                            <span className="block text-white/80 text-3xl md:text-4xl mt-2">
                                Track & Monitor
                            </span>
                        </motion.h1>

                        <motion.p
                            className="text-white/70 text-lg max-w-2xl mb-8"
                            variants={fadeInUp}
                        >
                            Access comprehensive data on clinical trials across all phases.
                            Our platform provides real-time updates, risk assessments, and
                            AI-powered insights for informed decision making.
                        </motion.p>

                        <motion.div
                            className="flex flex-wrap gap-4"
                            variants={fadeInUp}
                        >
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="inline-flex items-center gap-2 bg-white text-[#006666] px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all"
                            >
                                <Search size={18} />
                                View Dashboard
                            </button>
                            <button className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all">
                                <Filter size={18} />
                                Advanced Filters
                            </button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Trial Phases Section */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-foreground mb-3">Trial Phases Overview</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Monitor trials across all clinical development phases
                        </p>
                    </motion.div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {loading ? (
                            [1, 2, 3, 4].map(i => <div key={i} className="h-40 bg-gray-100 rounded-2xl animate-pulse"></div>)
                        ) : (
                            trialPhases.map((item, index) => (
                                <motion.div
                                    key={item.phase}
                                    className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all cursor-pointer"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ y: -5 }}
                                >
                                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        <span className="text-white font-bold text-lg">{item.count}</span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-foreground mb-2">{item.phase}</h3>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Therapeutic Areas */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-foreground mb-3">Therapeutic Areas</h2>
                        <p className="text-muted-foreground">Explore trials across various medical specialties</p>
                    </motion.div>

                    <div className="flex flex-wrap justify-center gap-3">
                        {therapeuticAreas.map((area, index) => (
                            <motion.button
                                key={area}
                                className="px-5 py-2.5 rounded-full bg-card border hover:border-primary hover:text-primary transition-all font-medium text-sm"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.05 }}
                            >
                                {area}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="bg-gradient-to-r from-[#006666] to-[#008080] rounded-3xl p-8 md:p-12 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Explore Clinical Trials?</h2>
                        <p className="text-white/70 max-w-2xl mx-auto mb-8">
                            Access our comprehensive database of clinical trials and stay ahead with AI-powered insights.
                        </p>
                        <button
                            onClick={() => navigate('/')}
                            className="inline-flex items-center gap-2 bg-white text-[#006666] px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all"
                        >
                            Go to Dashboard
                            <ArrowRight size={18} />
                        </button>
                    </motion.div>
                </div>
            </section>
            {/* Trials List Section */}
            <section className="py-16 bg-background" id="trials-list">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                        <div>
                            <h2 className="text-3xl font-bold text-foreground">Active Clinical Trials</h2>
                            <p className="text-muted-foreground mt-1">
                                Real-time data sourced from ClinicalTrials.gov
                            </p>
                        </div>
                    </motion.div>

                    {loading ? (
                        <div className="space-y-4">
                            <LoadingSkeleton className="h-16 w-full rounded-xl" />
                            <LoadingSkeleton className="h-16 w-full rounded-xl" />
                            <LoadingSkeleton className="h-16 w-full rounded-xl" />
                        </div>
                    ) : (
                        <TrialTable
                            trials={trials}
                            onRowClick={(id) => navigate(`/trials/${id}`)}
                        />
                    )}

                    {/* Pagination / Load More */}
                    {!loading && hasMore && (
                        <div className="mt-8 flex justify-center">
                            <button
                                onClick={loadMore}
                                disabled={loadingMore}
                                className="px-6 py-3 bg-white border border-input rounded-xl hover:bg-slate-50 transition-colors font-medium text-sm flex items-center gap-2 disabled:opacity-50"
                            >
                                {loadingMore ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                                        Loading more...
                                    </>
                                ) : (
                                    <>
                                        Load More Trials
                                        <ArrowRight size={16} />
                                    </>
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </motion.div>
    );
};

export default Trials;
