'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
    '/open/home/12.jpg',
    '/open/home/22.jpg',
    '/open/home/27.jpg',
    '/open/home/38.jpg',
    '/open/home/39.jpg',
    '/open/home/40.jpg',
    '/open/home/41.jpg',
    '/open/home/43.jpg',
    '/open/home/50.jpg',
    '/open/home/51.jpg',
    '/open/home/51b.jpg',
    '/open/home/52.jpg',
];

const Home = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 top-0 left-0 w-full h-screen overflow-hidden">
            <AnimatePresence initial={false}>
                <motion.div
                    key={currentIndex}
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '-100%' }}
                    transition={{ duration: 1, ease: 'easeInOut' }}
                    className="absolute inset-0 w-full h-full"
                >
                    <img
                        src={images[currentIndex]}
                        alt="Architecture"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20"></div>
                </motion.div>
            </AnimatePresence>

            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center justify-center"
                style={{ width: 'calc(100dvh * 224 / 1024)' }}
            >
                <h1 className="m-0 shrink-0">
                    <img
                        src="/logo-black.png?v=2"
                        alt="SAIDAA"
                        className="block h-auto max-w-none -rotate-90"
                        style={{ width: '100dvh' }}
                    />
                </h1>
            </motion.div>
        </div>
    );
};

export default Home;
