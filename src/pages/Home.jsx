import React from 'react';
import Hero from '../components/Hero';
import InHetKort from '../components/InHetKort';
import Features from '../components/Features';
import Mission from '../components/Mission';

export default function Home() {
    return (
        <div className="pt-[88px]"> {/* Offset for fixed navbar */}
            <Hero />
            <InHetKort />
            <Features />
            <Mission />
        </div>
    );
}
