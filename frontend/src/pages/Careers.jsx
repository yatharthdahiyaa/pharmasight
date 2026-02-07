import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, Heart, Zap, ArrowRight, CheckCircle, MapPin, Clock } from 'lucide-react';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 }
};

const benefits = [
    {
        icon: Zap,
        title: "Innovation First",
        description: "Work with cutting-edge AI and machine learning technologies to revolutionize healthcare."
    },
    {
        icon: Users,
        title: "Collaborative Culture",
        description: "Join a diverse team of experts passionate about making a difference in the world."
    },
    {
        icon: Heart,
        title: "Health & Wellness",
        description: "Comprehensive health coverage and wellness programs to support you and your family."
    },
    {
        icon: Briefcase,
        title: "Growth Opportunities",
        description: "Structured career paths, mentorship, and learning budgets for your professional development."
    }
];

const openings = [
    {
        title: "Senior Full Stack Engineer",
        department: "Engineering",
        location: "Chandigarh, India (Hybrid)",
        type: "Full-time",
        tags: ["React", "Node.js", "AI/ML"]
    },
    {
        title: "Clinical Data Scientist",
        department: "Data Science",
        location: "Remote",
        type: "Full-time",
        tags: ["Python", "Clinical Trials", "Statistics"]
    },
    {
        title: "UI/UX Designer",
        department: "Design",
        location: "Chandigarh, India",
        type: "Full-time",
        tags: ["Figma", "Design Systems", "Prototyping"]
    },
    {
        title: "Product Manager",
        department: "Product",
        location: "Bangalore, India",
        type: "Full-time",
        tags: ["Strategy", "Healthcare", "Agile"]
    }
];

const Careers = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Hero Section */}
            <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-[#004c4c]">
                <div className="absolute inset-0 bg-gradient-to-r from-[#004c4c] to-[#006666] opacity-90" />

                {/* Abstract Background Pattern */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '30px 30px'
                }} />

                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <motion.span
                        className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-6"
                        variants={fadeInUp}
                        initial="initial"
                        animate="animate"
                    >
                        We are hiring!
                    </motion.span>
                    <motion.h1
                        className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
                        variants={fadeInUp}
                        initial="initial"
                        animate="animate"
                        transition={{ delay: 0.1 }}
                    >
                        Build the Future of <br />
                        <span className="text-[#66b2b2]">Clinical Intelligence</span>
                    </motion.h1>
                    <motion.p
                        className="text-xl text-white/80 max-w-2xl mx-auto mb-10"
                        variants={fadeInUp}
                        initial="initial"
                        animate="animate"
                        transition={{ delay: 0.2 }}
                    >
                        Join us in our mission to accelerate pharmaceutical research and improve patient outcomes through AI-powered insights.
                    </motion.p>
                    <motion.button
                        className="bg-white text-[#004c4c] px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all"
                        variants={fadeInUp}
                        initial="initial"
                        animate="animate"
                        transition={{ delay: 0.3 }}
                        onClick={() => document.getElementById('openings')?.scrollIntoView({ behavior: 'smooth' })}
                        aria-label="View open job roles"
                    >
                        View Open Roles
                    </motion.button>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-[#004c4c] mb-4">Why Join PharmaSight?</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            We offer more than just a job. We offer a chance to make a real impact in the healthcare industry while growing your career.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                className="p-8 rounded-2xl bg-card border hover:shadow-lg transition-shadow group"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="w-12 h-12 rounded-xl bg-[#006666]/10 flex items-center justify-center mb-6 text-[#006666] group-hover:scale-110 transition-transform">
                                    <benefit.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {benefit.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Openings Section */}
            <section id="openings" className="py-20 bg-muted/30">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <h2 className="text-3xl font-bold text-[#004c4c] mb-2">Current Openings</h2>
                            <p className="text-muted-foreground">Find your next role at PharmaSight</p>
                        </div>
                        <div className="flex gap-2">
                            <span className="px-4 py-2 rounded-lg bg-white border text-sm font-medium text-foreground cursor-pointer hover:border-[#006666] transition-colors">All Departments</span>
                        </div>
                    </div>

                    <div className="grid gap-4">
                        {openings.map((job, index) => (
                            <motion.div
                                key={index}
                                className="group bg-card p-6 md:p-8 rounded-2xl border hover:border-[#006666]/30 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-foreground group-hover:text-[#006666] transition-colors mb-2">
                                        {job.title}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                        <span className="flex items-center gap-1.5">
                                            <Briefcase size={14} />
                                            {job.department}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <MapPin size={14} />
                                            {job.location}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Clock size={14} />
                                            {job.type}
                                        </span>
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        {job.tags.map(tag => (
                                            <span key={tag} className="px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-muted-foreground">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <button className="self-start md:self-center px-6 py-3 rounded-xl border-2 border-[#006666] text-[#006666] font-semibold hover:bg-[#006666] hover:text-white transition-all" aria-label={`Apply for ${job.title} position`}>
                                    Apply Now
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-6">
                    <div className="bg-gradient-to-br from-[#1a1a2e] to-[#2a2a3e] rounded-3xl p-12 text-center text-white overflow-hidden relative">
                        {/* Decor */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#006666]/20 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#006666]/20 rounded-full blur-3xl" />

                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl font-bold mb-6">Don't see a perfect match?</h2>
                            <p className="text-white/70 mb-8 text-lg">
                                We're always looking for talented individuals to join our team.
                                Send us your resume and we'll keep you in mind for future openings.
                            </p>
                            <a
                                href="mailto:careers@pharmasight.com"
                                className="inline-flex items-center gap-2 bg-[#006666] hover:bg-[#005555] text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-[#006666]/20"
                            >
                                Email Your Resume
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default Careers;
