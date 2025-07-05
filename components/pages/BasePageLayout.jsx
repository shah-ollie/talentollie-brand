'use client';

import React from 'react';
import PropTypes from 'prop-types';
import { useTheme } from '@/context/ThemeContext';
import Image from 'next/image';
import dynamic from 'next/dynamic';

// Lazy load heavy components
const Header = dynamic(() => import('@/components/headers/DynamicHeader'), {
  loading: () => <div className="header-skeleton" style={{ height: '80px' }} />,
});

const Footer = dynamic(() => import('@/components/footers/DynamicFooter'), {
  loading: () => <div className="footer-skeleton" style={{ height: '200px' }} />,
});

/**
 * BasePageLayout - A reusable page layout component
 * Consolidates all the duplicate page templates into one configurable component
 */
const BasePageLayout = ({
  children,
  theme = 'gradient',
  variant = 'multipage',
  pageTitle,
  pageSubtitle,
  headerLinks,
  headerStyle = 'transparent',
  showBackgroundShape = true,
  backgroundImage,
  className = '',
}) => {
  const { isDark } = useTheme();
  
  // Determine theme class based on props
  const themeClass = `theme-${theme}`;
  const darkModeClass = isDark ? 'dark-mode' : '';
  
  // Header configuration
  const headerConfig = {
    theme,
    variant,
    links: headerLinks,
    style: headerStyle,
    isDark,
  };
  
  // Footer configuration  
  const footerConfig = {
    theme,
    isDark,
  };

  return (
    <div className={`${themeClass} ${darkModeClass} ${className}`}>
      <div className="page" id="top">
        <Header {...headerConfig} />
        
        <main id="main">
          {/* Page Hero Section */}
          {pageTitle && (
            <section 
              className={`page-section ${isDark ? 'bg-dark-1' : 'bg-gradient-gray-light-1'} bg-scroll overflow-hidden`}
              style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}
            >
              {showBackgroundShape && (
                <div className="bg-shape-1 wow fadeIn">
                  <Image
                    src="/assets/images/demo-fancy/bg-shape-1.svg"
                    width={1443}
                    height={844}
                    alt=""
                    priority
                  />
                </div>
              )}
              
              <div className="container position-relative pt-10 pt-sm-40 text-center">
                <div className="row">
                  <div className="col-lg-10 offset-lg-1">
                    <h1 className="hs-title-1 mb-10 wow fadeInUpShort" data-wow-duration="0.75s">
                      {pageTitle}
                    </h1>
                    
                    {pageSubtitle && (
                      <p className="section-descr mb-0 wow fadeIn" data-wow-delay="0.2s">
                        {pageSubtitle}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}
          
          {/* Page Content */}
          {children}
        </main>
        
        <Footer {...footerConfig} />
      </div>
    </div>
  );
};

BasePageLayout.propTypes = {
  children: PropTypes.node.isRequired,
  theme: PropTypes.oneOf(['gradient', 'modern', 'corporate', 'bold', 'elegant']),
  variant: PropTypes.oneOf(['multipage', 'onepage']),
  pageTitle: PropTypes.string,
  pageSubtitle: PropTypes.string,
  headerLinks: PropTypes.arrayOf(PropTypes.shape({
    href: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    active: PropTypes.bool,
  })),
  headerStyle: PropTypes.oneOf(['transparent', 'solid', 'dark']),
  showBackgroundShape: PropTypes.bool,
  backgroundImage: PropTypes.string,
  className: PropTypes.string,
};

export default BasePageLayout;