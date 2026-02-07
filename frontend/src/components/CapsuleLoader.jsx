import React from 'react';
import { motion } from 'framer-motion';

const CapsuleLoader = ({ onComplete }) => {
    return (
        <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#004c4c]"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.8, delay: 3.5 }}
            onAnimationComplete={onComplete}
        >
            {/* Dynamic Background with Gradient Mesh */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#006666] via-[#004c4c] to-[#003333]" />
                <motion.div
                    className="absolute top-0 left-0 w-full h-full opacity-30"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}
                    animate={{
                        backgroundPosition: ['0px 0px', '40px 40px']
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
            </div>

            {/* Glowing Orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#008080]/20 rounded-full blur-[100px]"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#66b2b2]/10 rounded-full blur-[120px]"
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                }}
            />

            {/* Main Center Stage */}
            <div className="relative z-10 flex flex-col items-center justify-center perspective-[1000px]">

                {/* 3D Floating Capsule Container */}
                <motion.div
                    className="relative mb-16"
                    initial={{ scale: 0.8, opacity: 0, rotateX: 20 }}
                    animate={{
                        scale: 1,
                        opacity: 1,
                        rotateX: 0,
                        y: [0, -20, 0]
                    }}
                    transition={{
                        scale: { duration: 0.8, ease: "easeOut" },
                        opacity: { duration: 0.5 },
                        rotateX: { duration: 1, ease: "easeOut" },
                        y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    }}
                >
                    {/* Shadow */}
                    <motion.div
                        className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-32 h-4 bg-black/40 rounded-[100%] blur-md"
                        animate={{
                            scale: [1, 0.8, 1],
                            opacity: [0.4, 0.2, 0.4]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />

                    {/* The Capsule */}
                    <motion.div
                        className="relative flex items-center justify-center"
                        initial={{ rotate: -15 }}
                        animate={{ rotate: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        {/* Glow Behind */}
                        <div className="absolute inset-0 bg-white/20 blur-xl rounded-full scale-110" />

                        {/* Left Half (Deep Teal) */}
                        <motion.div
                            className="w-24 h-52 rounded-l-full relative overflow-hidden z-20"
                            style={{
                                background: 'linear-gradient(110deg, #004c4c 0%, #006666 40%, #008080 100%)',
                                boxShadow: 'inset -5px 0 15px rgba(0,0,0,0.3)'
                            }}
                            initial={{ x: 0 }}
                            animate={{ x: -60, rotate: -15 }}
                            transition={{
                                delay: 1.5,
                                duration: 0.6,
                                type: "spring",
                                stiffness: 100,
                                damping: 10
                            }}
                        >
                            {/* Realistic Highlights */}
                            <div className="absolute top-2 left-3 right-0 h-4 bg-gradient-to-r from-white/40 to-transparent rounded-full transform -rotate-6 blur-[1px]" />
                            <div className="absolute bottom-4 left-4 h-32 w-4 bg-gradient-to-t from-black/20 to-transparent blur-sm transform rotate-3" />
                        </motion.div>

                        {/* Right Half (Light Teal / White) */}
                        <motion.div
                            className="w-24 h-52 rounded-r-full relative overflow-hidden z-20"
                            style={{
                                background: 'linear-gradient(110deg, #e0f2f1 0%, #b2d8d8 50%, #66b2b2 100%)',
                                boxShadow: 'inset 5px 0 15px rgba(0,0,0,0.1)'
                            }}
                            initial={{ x: 0 }}
                            animate={{ x: 60, rotate: 15 }}
                            transition={{
                                delay: 1.5,
                                duration: 0.6,
                                type: "spring",
                                stiffness: 100,
                                damping: 10
                            }}
                        >
                            {/* Realistic Highlights */}
                            <div className="absolute top-2 left-0 right-3 h-4 bg-gradient-to-r from-transparent to-white/60 rounded-full transform -rotate-6 blur-[1px]" />
                            <div className="absolute bottom-4 right-4 h-32 w-4 bg-gradient-to-t from-[#006666]/10 to-transparent blur-sm transform -rotate-3" />
                        </motion.div>

                        {/* Flash Effect on Break */}
                        <motion.div
                            className="absolute z-30 w-20 h-40 bg-white rounded-full blur-xl"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: [0, 1, 0], scale: [0.5, 2, 0] }}
                            transition={{ delay: 1.5, duration: 0.4 }}
                        />

                        {/* Particle Explosion */}
                        <div className="absolute z-10 flex items-center justify-center">
                            {[...Array(20)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute rounded-full"
                                    style={{
                                        backgroundColor: i % 2 === 0 ? '#66b2b2' : '#ffffff',
                                        width: Math.random() * 8 + 4 + 'px',
                                        height: Math.random() * 8 + 4 + 'px',
                                    }}
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{
                                        scale: [0, 1, 0],
                                        opacity: [0, 1, 0],
                                        x: (Math.random() - 0.5) * 400,
                                        y: (Math.random() - 0.5) * 400,
                                        rotate: Math.random() * 360
                                    }}
                                    transition={{
                                        delay: 1.5 + Math.random() * 0.1,
                                        duration: 1.5,
                                        ease: "easeOut"
                                    }}
                                />
                            ))}
                            {/* Data Stream Lines */}
                            {[...Array(10)].map((_, i) => (
                                <motion.div
                                    key={`line-${i}`}
                                    className="absolute bg-gradient-to-r from-transparent via-[#00a0a0] to-transparent h-[1px] w-20"
                                    initial={{ scaleX: 0, opacity: 0 }}
                                    animate={{
                                        scaleX: [0, 1.5, 0],
                                        opacity: [0, 0.8, 0],
                                        rotate: Math.random() * 360
                                    }}
                                    transition={{
                                        delay: 1.6,
                                        duration: 0.8,
                                        ease: "easeOut"
                                    }}
                                />
                            ))}
                        </div>
                    </motion.div>
                </motion.div>

                {/* Cinematic Text Reveal */}
                <div className="relative overflow-hidden">
                    <motion.h1
                        className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-3"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="inline-block">Pharma</span>
                        <span className="inline-block text-[#66b2b2] ml-1">Sight</span>
                    </motion.h1>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="flex flex-col items-center gap-4"
                >
                    <p className="text-lg text-white/70 tracking-widest uppercase text-[10px] md:text-xs font-semibold">
                        Clinical Intelligence Redefined
                    </p>

                    {/* Progress Bar */}
                    <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mt-4">
                        <motion.div
                            className="h-full bg-gradient-to-r from-[#008080] to-[#66b2b2]"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2.5, ease: "easeInOut" }}
                        />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default CapsuleLoader;
