'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import BasePageLayout from './BasePageLayout';
import { gradientMultipage, gradientMultipageDark } from '@/data/menu';
import { useTheme } from '@/context/ThemeContext';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import LoadingSpinner from '@/components/common/LoadingSpinner';

// Lazy load components for better performance
const Achievement = dynamic(() => import('@/components/homes/home-7/Achievement'), {
  loading: () => <LoadingSpinner />,
});

const Steps = dynamic(() => import('@/components/homes/home-7/Steps'), {
  loading: () => <LoadingSpinner />,
});

const Testimonials = dynamic(() => import('@/components/homes/home-7/Testimonials'), {
  loading: () => <LoadingSpinner />,
});

/**
 * RefactoredAboutPage - Example of a properly structured page component
 * This replaces all the duplicate about pages with a single configurable component
 */
const RefactoredAboutPage = ({ theme = 'gradient' }) => {
  const { isDark } = useTheme();
  
  const pageConfig = {
    theme,
    variant: 'multipage',
    pageTitle: 'About TalentOllie',
    pageSubtitle: 'Built with love for Ollie, powered by AI for you.',
    headerLinks: isDark ? gradientMultipageDark : gradientMultipage,
    headerStyle: 'transparent',
  };

  return (
    <ErrorBoundary fallback={<div>Something went wrong. Please try again.</div>}>
      <BasePageLayout {...pageConfig}>
        {/* About Content Section */}
        <section
          className={`page-section scrollSpysection bg-scroll ${
            isDark ? 'bg-dark-1 bg-gradient-gray-dark-2 light-content' : ''
          }`}
          id="about"
        >
          <div className="container position-relative">
            <div className="row">
              <div className="col-lg-8 offset-lg-2 text-center">
                <div className="row text-start text-gray mb-80 mb-sm-60">
                  <div className="col-md-6 mb-sm-20 wow linesAnimInLong" data-splitting="lines">
                    Our story began with a Beagle named Ollie. Just like Ollie's 
                    unwavering loyalty and determination to find the perfect stick, 
                    we believe hiring should be about finding the perfect match. 
                    That's why we built TalentOllie - to bring that same dedication to your hiring process.
                  </div>
                  <div className="col-md-6 wow linesAnimInLong" data-splitting="lines">
                    We combine cutting-edge AI with proven hiring methodologies 
                    to create a platform that's both powerful and human. Our mission 
                    is simple: make hiring as reliable and joyful as a dog's loyalty, 
                    while helping companies build amazing teams faster than ever before.
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Core Values Section */}
          <CoreValues isDark={isDark} />
          
          {/* Mission & Vision */}
          <MissionVision isDark={isDark} />
        </section>

        {/* Achievement Section */}
        <Suspense fallback={<LoadingSpinner />}>
          <section className="full-wrapper">
            <Achievement />
          </section>
        </Suspense>

        {/* Steps Section */}
        <Suspense fallback={<LoadingSpinner />}>
          <section className={`page-section ${isDark ? 'bg-dark-1 light-content' : ''}`}>
            <Steps />
          </section>
        </Suspense>

        {/* Testimonials Section */}
        <Suspense fallback={<LoadingSpinner />}>
          <section className={`page-section overflow-hidden ${isDark ? 'bg-dark-2 light-content' : ''}`}>
            <Testimonials />
          </section>
        </Suspense>
      </BasePageLayout>
    </ErrorBoundary>
  );
};

// Extracted components for better organization
const CoreValues = ({ isDark }) => (
  <div className="container position-relative mt-80 mt-sm-60">
    <div className="row">
      <div className="col-lg-8 offset-lg-2 text-center mb-60">
        <h2 className="section-caption-gradient mb-20 mb-xs-10">Our Values</h2>
        <div className="section-line-gradient mx-auto mb-20" />
        <h3 className="section-title mb-0">Inspired by Man's Best Friend</h3>
      </div>
    </div>
    <div className="row">
      {coreValues.map((value, index) => (
        <ValueCard key={value.id} value={value} delay={`0.${index + 1}s`} />
      ))}
    </div>
  </div>
);

const ValueCard = ({ value, delay }) => (
  <div className="col-md-3 col-sm-6 mb-sm-30 text-center wow fadeInUp" data-wow-delay={delay}>
    <div className="feature-icon-gradient mb-20">
      <i className={`${value.icon} size-40`}></i>
    </div>
    <h5 className="feature-title">{value.title}</h5>
    <p className="text-gray">{value.description}</p>
  </div>
);

const MissionVision = ({ isDark }) => (
  <div className="container position-relative mt-80 mt-sm-60">
    <div className="row">
      <div className="col-md-6 mb-sm-40">
        <h3 className="section-title-small mb-20">Our Mission</h3>
        <p className="text-gray">
          To revolutionize hiring by combining the loyalty and intuition of man's best friend 
          with cutting-edge AI technology. We're here to make every hire the right hire, 
          creating joyful experiences that build stronger teams and better companies.
        </p>
      </div>
      <div className="col-md-6">
        <h3 className="section-title-small mb-20">Our Vision</h3>
        <p className="text-gray">
          A world where hiring is no longer a painful process but an exciting journey. 
          Where AI handles the repetitive tasks while humans focus on building meaningful 
          connections. Where every company finds their perfect team members as reliably 
          as Ollie finds his favorite toy.
        </p>
      </div>
    </div>
  </div>
);

// Data
const coreValues = [
  {
    id: 1,
    icon: 'mi-favorite',
    title: 'Loyalty',
    description: 'We're committed to your long-term hiring success, standing by you through every challenge.',
  },
  {
    id: 2,
    icon: 'mi-lightbulb',
    title: 'Intelligence',
    description: 'Smart AI that learns and improves with every hire, getting better over time.',
  },
  {
    id: 3,
    icon: 'mi-loop',
    title: 'Persistence',
    description: 'Never giving up until we find your perfect match, just like Ollie with his stick.',
  },
  {
    id: 4,
    icon: 'mi-face',
    title: 'Joy',
    description: 'Making hiring a delightful experience for everyone involved in the process.',
  },
];

export default RefactoredAboutPage;