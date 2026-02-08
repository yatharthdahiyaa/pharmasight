import React from 'react';
import { motion } from 'framer-motion';
import { useTrials } from '../hooks/useTrials';
import {
    Building2,
    Target,
    Users,
    Award,
    Lightbulb,
    Heart,
    Globe,
    CheckCircle,
    ArrowRight
} from 'lucide-react';
import { Button } from "@nextui-org/react";

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
};

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 }
};

const values = [
    {
        icon: Lightbulb,
        title: 'Innovation',
        description: 'Pioneering AI-driven solutions for clinical intelligence'
    },
    {
        icon: Heart,
        title: 'Patient-Centric',
        description: 'Every decision is guided by patient safety and outcomes'
    },
    {
        icon: Target,
        title: 'Excellence',
        description: 'Committed to the highest standards of data accuracy'
    },
    {
        icon: Globe,
        title: 'Global Impact',
        description: 'Supporting pharmaceutical research worldwide'
    }
];

const milestones = [
    { year: 'Jan 2026', title: 'Registration', description: 'Registered for the hackathon with a vision to innovate' },
    { year: 'Feb 2, 2026', title: 'Round 2 Selected', description: 'Qualified for the final coding round among top teams' },
    { year: 'Feb 7, 2026', title: 'Grand Finale', description: 'Presenting at Plaksha University, Mohali' },
    { year: 'Feb 8, 2026', title: 'Victory', description: 'Emerging as winners (manifesting success!)' }
];

const About = () => {
    const { trials } = useTrials();

    const stats = React.useMemo(() => {
        if (!trials.length) return [
            { value: '0', label: 'Trials Monitored' },
            { value: '0', label: 'Countries Served' },
            { value: '0%', label: 'Avg Confidence' },
            { value: '150+', label: 'Parameters Analyzed' }
        ];

        const totalTrials = trials.length;
        const avgConfidence = Math.round(trials.reduce((acc, t) => acc + (t.confidence || 0), 0) / totalTrials * 100);
        // Estimate countries - sum of unique countries or just max? Let's take specific field if avail, else just say 25+
        const totalCountries = trials.reduce((acc, t) => acc + (t.raw_data?.countries_count || 1), 0);

        return [
            { value: totalTrials.toString(), label: 'Trials Monitored' },
            { value: '1+', label: 'Countries Served' },
            { value: `${avgConfidence}%`, label: 'Avg Confidence' },
            { value: '14+', label: 'Parameters Analyzed' }
        ];
    }, [trials]);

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
            <section className="relative min-h-[60vh] flex items-center overflow-hidden" aria-label="About PharmaSight">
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
                    <source src="/PharmaSight_Visualization_Generated.mp4" type="video/mp4" />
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
                            <Building2 size={16} />
                            About PharmaSight
                        </motion.div>

                        <motion.h1
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
                            variants={fadeInUp}
                            transition={{ delay: 0.1 }}
                        >
                            Advancing Healthcare
                            <span className="block text-white/80 text-3xl md:text-4xl mt-2">
                                Through Intelligence
                            </span>
                        </motion.h1>

                        <motion.p
                            className="text-white/70 text-lg max-w-2xl mb-8"
                            variants={fadeInUp}
                            transition={{ delay: 0.2 }}
                        >
                            PharmaSight is a leading clinical intelligence platform that empowers
                            pharmaceutical companies with AI-powered insights, risk assessment,
                            and comprehensive trial monitoring solutions.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="py-10 bg-card border-y">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className="text-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="text-4xl font-bold text-primary mb-1">{stat.value}</div>
                                <p className="text-muted-foreground text-sm">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
                            <p className="text-muted-foreground text-lg mb-10 leading-relaxed max-w-3xl mx-auto">
                                We are dedicated to transforming clinical trial management through
                                innovative technology. Our AI-powered platform helps pharmaceutical
                                companies identify risks earlier, make better decisions, and
                                ultimately bring safer medications to patients faster.
                            </p>
                            <ul className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                                {['Real-time risk monitoring', 'AI-powered insights', 'Regulatory compliance', 'Global trial coverage'].map((item, i) => (
                                    <motion.li
                                        key={item}
                                        className="flex items-center gap-3 text-foreground justify-center md:justify-start bg-card border rounded-lg p-4 shadow-sm"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        whileHover={{ y: -2 }}
                                    >
                                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                                        {item}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-foreground mb-3">Our Values</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            The principles that guide everything we do
                        </p>
                    </motion.div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                className="bg-card border rounded-2xl p-6 text-center hover:shadow-xl transition-all"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="w-14 h-14 mx-auto rounded-xl gradient-primary flex items-center justify-center mb-4">
                                    <value.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                                <p className="text-sm text-muted-foreground">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            {/* Team Section */}
            <section className="py-20 bg-gradient-to-b from-[#f0fafa] to-white relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#006666]/20 to-transparent" />
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#008080]/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#66b2b2]/5 rounded-full blur-3xl" />

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="bg-[#006666]/10 text-[#006666] px-4 py-1.5 rounded-full font-semibold text-sm uppercase tracking-wider">
                            The Minds Behind PharmaSight
                        </span>
                        <h2 className="text-4xl font-bold text-[#004c4c] mt-4 mb-4">Meet Our Team</h2>
                        <p className="text-[#006666]/70 text-lg max-w-2xl mx-auto">
                            A multidisciplinary team of innovators passionate about transforming healthcare through technology.
                        </p>
                    </motion.div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {[
                            { name: 'Shreya Gupta', role: 'Team Lead + ML Engineer', initials: 'SG' },
                            { name: 'Yatharth Dahiya', role: 'AI Integration + UI/UX', initials: 'YD' },
                            { name: 'Riya Kharbanda', role: 'Devops + UI/UX', initials: 'RK' },
                            { name: 'Tanish', role: 'Full Stack Developer', initials: 'T' }
                        ].map((member, index) => (
                            <motion.div
                                key={member.name}
                                className="group relative bg-white border border-[#b2d8d8] rounded-2xl p-8 text-center shadow-sm hover:shadow-xl hover:shadow-[#008080]/10 transition-all duration-300"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                {/* Hover Gradient Border */}
                                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#008080]/20 transition-colors duration-300 pointer-events-none" />

                                {/* Avatar */}
                                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#006666] to-[#008080] flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                                    <span className="text-2xl font-bold text-white z-10">{member.initials}</span>
                                    {/* Shine effect */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>

                                <h3 className="text-xl font-bold text-[#004c4c] mb-2">{member.name}</h3>
                                <div className="h-0.5 w-12 bg-[#008080]/20 mx-auto mb-3" />
                                <p className="text-[#006666] font-medium bg-[#006666]/5 inline-block px-3 py-1 rounded-full text-sm">
                                    {member.role}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-16 relative overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="/journey_background_medical_teal.png"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-white/90 backdrop-blur-[2px]" />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        className="text-center mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-[#004c4c] mb-3">Our Journey</h2>
                        <p className="text-[#006666]/70 font-medium">Key milestones in our growth</p>
                    </motion.div>

                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#008080]/30 hidden md:block" />

                        <div className="space-y-8">
                            {milestones.map((milestone, index) => (
                                <motion.div
                                    key={milestone.year}
                                    className={`flex flex-col md:flex-row items-center gap-4 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                        <div className="bg-white/80 border border-[#b2d8d8] rounded-2xl p-6 inline-block shadow-sm hover:shadow-md transition-shadow">
                                            <div className="text-[#008080] font-bold mb-1 text-lg">{milestone.year}</div>
                                            <h4 className="font-semibold text-[#004c4c] mb-1">{milestone.title}</h4>
                                            <p className="text-sm text-[#006666]/80">{milestone.description}</p>
                                        </div>
                                    </div>
                                    <div className="w-4 h-4 rounded-full bg-[#008080] z-10 ring-4 ring-white shadow-sm" />
                                    <div className="flex-1" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="bg-gradient-to-r from-[#006666] to-[#008080] rounded-3xl p-8 md:p-12 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-white mb-4">Join Us in Advancing Healthcare</h2>
                        <p className="text-white/70 max-w-2xl mx-auto mb-8">
                            Partner with PharmaSight to transform your clinical trial management
                        </p>
                        <motion.button
                            onClick={() => document.getElementById('contact-footer')?.scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center gap-2 bg-white text-[#006666] font-semibold shadow-lg hover:shadow-xl px-8 py-4 rounded-xl text-lg transition-transform hover:-translate-y-1"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Get in touch - scroll to contact section"
                        >
                            Get In Touch
                            <ArrowRight size={20} aria-hidden="true" />
                        </motion.button>
                    </motion.div>
                </div>
            </section>
        </motion.div>
    );
};

export default About;
