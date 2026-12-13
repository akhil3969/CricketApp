import React from 'react';
import HeaderBannerSection from './HeaderBannerSection';
import LatestMatchResult from './LatestMatchResult';
import AboutUs from './AboutUs';
import UpcommingMatchList from './UpcommingMatchList';
import Championship from './Championship';
import LiveMatch from './LiveMatch';
import OurTeam from './OurTeam';
import Testimonials from './Testimonials';
import LatestNewsUpdates from './LatestNewsUpdates';
import Footer from './Footer';

/** The landing page: every home section, in order. */
function HomePage() {
    return (
        <>
            <HeaderBannerSection />
            <LatestMatchResult />
            <AboutUs />
            <UpcommingMatchList />
            <Championship />
            <LiveMatch />
            <OurTeam />
            <Testimonials />
            <LatestNewsUpdates />
            <Footer />
        </>
    );
}

export default HomePage;
