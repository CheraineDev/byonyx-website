import React from 'react';
import BusinessHero from '../components/BusinessHero';
import BusinessInHetKort from '../components/BusinessInHetKort';
import BusinessFeatures from '../components/BusinessFeatures';
import Mission from '../components/Mission';

export default function Business() {
    return (
        <div className="pt-[88px]"> {/* Offset for fixed navbar */}
            <BusinessHero />
            <BusinessInHetKort />
            <BusinessFeatures />
            <Mission />
        </div>
    );
}
