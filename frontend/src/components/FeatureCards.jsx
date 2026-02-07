import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    FlaskConical,
    Shield,
    Brain,
    FileBarChart,
    BarChart3,
    Scale,
    ArrowRight
} from 'lucide-react';

const features = [
    {
        icon: FlaskConical,
        title: 'Clinical Trials',
        description: 'Comprehensive monitoring of trials across all phases with real-time status updates.',
        color: 'from-[#006666] to-[#008080]',
        hoverBorder: 'hover:border-[#006666]',
        path: '/trials'
    },
    {
        icon: Shield,
        title: 'Risk Analysis',
        description: 'AI-powered threat detection and risk scoring for early intervention.',
        color: 'from-[#004c4c] to-[#006666]',
        hoverBorder: 'hover:border-[#004c4c]',
        path: '/analytics'
    },
    {
        icon: Brain,
        title: 'AI Insights',
        description: 'Machine learning algorithms to predict outcomes and identify patterns.',
        color: 'from-[#006666] to-[#008080]',
        hoverBorder: 'hover:border-[#006666]',
        path: '/analytics'
    },
    {
        icon: FileBarChart,
        title: 'Reports',
        description: 'Generate comprehensive reports with visualizations and export capabilities.',
        color: 'from-[#66b2b2] to-[#008080]',
        hoverBorder: 'hover:border-[#66b2b2]',
        path: '/reports'
    },
    {
        icon: BarChart3,
        title: 'Data Analytics',
        description: 'Deep dive into trial data with advanced analytics and trend analysis.',
        color: 'from-[#006666] to-[#008080]',
        hoverBorder: 'hover:border-[#006666]',
        path: '/analytics'
    },
    {
        icon: Scale,
        title: 'Compliance',
        description: 'Stay compliant with FDA, EMA, and other regulatory requirements.',
        color: 'from-[#b2d8d8] to-[#66b2b2]',
        hoverBorder: 'hover:border-[#b2d8d8]',
        path: '/about'
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 12
        }
    }
};

const FeatureCards = () => {
    const navigate = useNavigate();
    return (
        <section className="py-12 bg-gradient-to-b from-white to-[#e0f2f2]">
            <motion.div
                className="text-center mb-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <span className="bg-[#006666]/10 text-[#006666] px-4 py-1.5 rounded-full font-semibold text-xs uppercase tracking-wider">
                    Our Services
                </span>
                <h2 className="text-3xl font-bold text-[#004c4c] mt-3 mb-3">
                    Comprehensive Clinical Solutions
                </h2>
                <p className="text-[#006666]/80 text-base max-w-2xl mx-auto leading-relaxed">
                    Empowering pharmaceutical companies with cutting-edge tools for clinical trial management and intelligence.
                </p>
            </motion.div>

            <motion.div
                className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 px-4 max-w-7xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        onClick={() => navigate(feature.path)}
                        className={`group relative bg-white/80 backdrop-blur-md border-2 border-[#006666] rounded-xl p-6 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(0,128,128,0.3)] hover:border-[#008080] hover:-translate-y-1 ${feature.hoverBorder} cursor-pointer`}
                    >
                        {/* Colored bottom border on hover */}
                        <motion.div
                            className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color}`}
                            initial={{ scaleX: 0 }}
                            whileHover={{ scaleX: 1 }}
                            transition={{ duration: 0.3 }}
                        />

                        {/* Background gradient on hover */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-300`} />

                        {/* Icon */}
                        <motion.div
                            className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transform group-hover:scale-105 transition-transform duration-300`}
                        >
                            <feature.icon className="w-6 h-6 text-white" />
                        </motion.div>

                        {/* Content */}
                        <h3 className="text-lg font-bold text-[#004c4c] mb-2 group-hover:text-[#006666] transition-colors">
                            {feature.title}
                        </h3>
                        <p className="text-[#006666]/80 text-sm leading-relaxed mb-4">
                            {feature.description}
                        </p>

                        {/* Learn More Link */}
                        <motion.span
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#008080] group-hover:text-[#004c4c] transition-all duration-300"
                            whileHover={{ x: 3 }}
                        >
                            Learn More
                            <ArrowRight className="w-3.5 h-3.5" />
                        </motion.span>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default FeatureCards;
