import React from 'react';
import Hero from './Hero';
import ProjectsGrid from './ProjectsGrid';
import RealWorksGrid from './RealWorksGrid';
import VideoChannel from './VideoChannel';
import Promotions from './Promotions';
import Testimonials from './Testimonials';

const HomePage: React.FC = () => {
  return (
    <>
      <div className="h-20"></div>
      <Hero />
      <ProjectsGrid />
      <RealWorksGrid />
      <VideoChannel />
      <Promotions />
      <Testimonials />
    </>
  );
};

export default HomePage;