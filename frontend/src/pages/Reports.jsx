import React from 'react';
import { motion } from 'framer-motion';
import {
    FileBarChart,
    Download,
    Share2,
    Calendar,
    PieChart,
    BarChart3,
    TrendingUp,
    FileText,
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

const reportTypes = [
    {
        icon: PieChart,
        title: 'Risk Assessment Reports',
        description: 'Comprehensive analysis of trial risks with mitigation strategies',
        color: 'from-[#004c4c] to-[#006666]'
    },
    {
        icon: BarChart3,
        title: 'Performance Analytics',
        description: 'Track KPIs and performance metrics across all trials',
        color: 'from-[#008080] to-[#006666]'
    },
    {
        icon: TrendingUp,
        title: 'Trend Analysis',
        description: 'Identify patterns and forecast future outcomes',
        color: 'from-[#66b2b2] to-[#008080]'
    },
    {
        icon: FileText,
        title: 'Regulatory Compliance',
        description: 'Ensure compliance with FDA, EMA, and other regulatory bodies',
        color: 'from-[#b2d8d8] to-[#66b2b2]'
    }
];

const recentReports = [
    { name: 'Q4 2024 Clinical Trial Summary', date: 'Jan 15, 2025', type: 'PDF', size: '2.4 MB' },
    { name: 'Risk Assessment - Phase 3 Trials', date: 'Jan 12, 2025', type: 'PDF', size: '1.8 MB' },
    { name: 'Annual Performance Report', date: 'Jan 10, 2025', type: 'PDF', size: '5.2 MB' },
    { name: 'Regulatory Compliance Audit', date: 'Jan 08, 2025', type: 'PDF', size: '3.1 MB' }
];

const Reports = () => {
    const videoRef = React.useRef(null);

    React.useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.6;
        }
    }, []);

    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.5 }}
        >
            {/* Hero Section */}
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
                    <source src="/Pharmaceutical_Documentation_Visualization_Loop.mp4" type="video/mp4" />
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
                            <FileBarChart size={16} />
                            Reporting & Documentation
                        </motion.div>

                        <motion.h1
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
                            variants={fadeInUp}
                            transition={{ delay: 0.1 }}
                        >
                            Reports
                            <span className="block text-white/80 text-3xl md:text-4xl mt-2">
                                Insights & Analytics
                            </span>
                        </motion.h1>

                        <motion.p
                            className="text-white/70 text-lg max-w-2xl mb-8"
                            variants={fadeInUp}
                            transition={{ delay: 0.2 }}
                        >
                            Generate comprehensive reports with visualizations, export capabilities,
                            and share insights with stakeholders across your organization.
                        </motion.p>

                        <motion.div
                            className="flex flex-wrap gap-4"
                            variants={fadeInUp}
                            transition={{ delay: 0.3 }}
                        >
                            <button className="inline-flex items-center gap-2 bg-white text-[#006666] px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all">
                                <Download size={18} />
                                Generate Report
                            </button>
                            <button className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all">
                                <Share2 size={18} />
                                Share Reports
                            </button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Report Types */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-foreground mb-3">Report Categories</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Choose from our comprehensive suite of reporting tools
                        </p>
                    </motion.div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {reportTypes.map((item, index) => (
                            <motion.div
                                key={item.title}
                                className="group bg-card border rounded-2xl p-6 hover:shadow-xl transition-all cursor-pointer"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <item.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Recent Reports */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="flex items-center justify-between mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div>
                            <h2 className="text-3xl font-bold text-foreground mb-2">Recent Reports</h2>
                            <p className="text-muted-foreground">Your latest generated reports</p>
                        </div>
                        <button className="text-primary font-medium hover:underline flex items-center gap-1">
                            View All <ArrowRight size={16} />
                        </button>
                    </motion.div>

                    <div className="bg-card border rounded-2xl overflow-hidden">
                        {recentReports.map((report, index) => (
                            <motion.div
                                key={report.name}
                                className="flex items-center justify-between p-5 border-b last:border-b-0 hover:bg-muted/30 transition-colors cursor-pointer"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                        <FileText className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-foreground">{report.name}</h4>
                                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                                            <Calendar size={14} /> {report.date}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-muted-foreground">{report.size}</span>
                                    <button className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors">
                                        <Download size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default Reports;
