import React from "react";
import Image from "next/image";

export default function Service() {
  return (
    <div className="container position-relative">
      <div className="row">
        <div className="col-lg-8 offset-lg-2 text-center">
          <h2 className="section-caption-gradient mb-20 mb-xs-10">
            AI-Powered Features
          </h2>
          <div className="section-line-gradient mx-auto mb-20" />
          <h3 className="section-title mb-40 mb-sm-30">
            Intelligent tools that transform how you hire
          </h3>
          <p className="text-gray mb-80 mb-sm-60">
            Our suite of AI-powered features works seamlessly together to create 
            a hiring experience that's faster, smarter, and more human than ever before. 
            Each tool is designed to save time while improving the quality of your hires.
          </p>
        </div>
      </div>
      <div className="row wow fadeInUp">
        {/* Services Tabs */}
        <div className="col-lg-5 col-xl-4 mb-md-50 mb-sm-30">
          <ul className="nav nav-tabs services-7-tabs" role="tablist">
            <li>
              <a
                href="#services-item-1a"
                className="active"
                aria-controls="services-item-1a"
                role="tab"
                aria-selected="true"
                data-bs-toggle="tab"
              >
                <h4 className="services-7-title">AI Job Description Generator</h4>
                <div className="services-7-text">
                  Create compelling job posts in seconds using our framework-based AI that attracts the right talent
                </div>
                <div className="services-7-arrow">
                  <i className="mi-arrow-right size-24" />
                </div>
              </a>
            </li>
            <li>
              <a
                href="#services-item-2a"
                aria-controls="services-item-2a"
                role="tab"
                aria-selected="false"
                data-bs-toggle="tab"
              >
                <h4 className="services-7-title">Smart TalkBot Screening</h4>
                <div className="services-7-text">
                  24/7 AI phone screening that conducts natural conversations with candidates at scale
                </div>
                <div className="services-7-arrow">
                  <i className="mi-arrow-right size-24" />
                </div>
              </a>
            </li>
            <li>
              <a
                href="#services-item-3a"
                aria-controls="services-item-3a"
                role="tab"
                aria-selected="false"
                data-bs-toggle="tab"
              >
                <h4 className="services-7-title">Intelligent Assessments</h4>
                <div className="services-7-text">
                  Role-specific technical and aptitude assessments that predict performance with 85% accuracy
                </div>
                <div className="services-7-arrow">
                  <i className="mi-arrow-right size-24" />
                </div>
              </a>
            </li>
            <li>
              <a
                href="#services-item-4a"
                aria-controls="services-item-4a"
                role="tab"
                aria-selected="false"
                data-bs-toggle="tab"
              >
                <h4 className="services-7-title">Behavioral AI Analysis</h4>
                <div className="services-7-text">
                  Deep behavioral insights from every interaction to ensure culture fit and long-term success
                </div>
                <div className="services-7-arrow">
                  <i className="mi-arrow-right size-24" />
                </div>
              </a>
            </li>
            <li>
              <a
                href="#services-item-5a"
                aria-controls="services-item-5a"
                role="tab"
                aria-selected="false"
                data-bs-toggle="tab"
              >
                <h4 className="services-7-title">Conversational Apply</h4>
                <div className="services-7-text">
                  No more boring forms – candidates chat their way through applications with our AI assistant
                </div>
                <div className="services-7-arrow">
                  <i className="mi-arrow-right size-24" />
                </div>
              </a>
            </li>
          </ul>
        </div>
        {/* End Services Tabs */}
        {/* Services Images */}
        <div className="col-lg-7 offset-xl-1">
          <div className="tab-content position-sticky">
            {/* Tab Image */}
            <div
              className="tab-pane show fade active"
              id="services-item-1a"
              role="tabpanel"
            >
              <div className="services-7-content">
                <div className="services-7-image" style={{ position: 'relative', paddingBottom: '79%' }}>
                  <Image
                    src="/assets/images/demo-gradient/services/service-1.png"
                    width={1000}
                    height={790}
                    alt="AI Job Description Generator"
                    style={{ objectFit: 'cover', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  />
                </div>
                <div className="small text-gray text-center mt-3">
                  <strong>Key Benefits:</strong> 90% time savings • SEO-optimized • Inclusive language • Brand-aligned tone
                </div>
              </div>
            </div>
            {/* End Tab Image */}
            {/* Tab Image */}
            <div
              className="tab-pane show fade"
              id="services-item-2a"
              role="tabpanel"
            >
              <div className="services-7-content">
                <div className="services-7-image" style={{ position: 'relative', paddingBottom: '79%' }}>
                  <Image
                    src="/assets/images/demo-gradient/services/service-2.png"
                    alt="Smart TalkBot Screening"
                    width={1000}
                    height={790}
                    style={{ objectFit: 'cover', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  />
                </div>
                <div className="small text-gray text-center mt-3">
                  <strong>Key Benefits:</strong> 24/7 availability • Natural conversations • Automated scheduling • Instant feedback
                </div>
              </div>
            </div>
            {/* End Tab Image */}
            {/* Tab Image */}
            <div
              className="tab-pane show fade"
              id="services-item-3a"
              role="tabpanel"
            >
              <div className="services-7-content">
                <div className="services-7-image" style={{ position: 'relative', paddingBottom: '79%' }}>
                  <Image
                    src="/assets/images/demo-gradient/services/service-3.png"
                    alt="Intelligent Assessments"
                    width={1000}
                    height={790}
                    style={{ objectFit: 'cover', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  />
                </div>
                <div className="small text-gray text-center mt-3">
                  <strong>Key Benefits:</strong> Role-specific testing • Auto-grading • Cheating detection • Detailed reports
                </div>
              </div>
            </div>
            {/* End Tab Image */}
            {/* Tab Image */}
            <div
              className="tab-pane show fade"
              id="services-item-4a"
              role="tabpanel"
            >
              <div className="services-7-content">
                <div className="services-7-image" style={{ position: 'relative', paddingBottom: '79%' }}>
                  <Image
                    src="/assets/images/demo-gradient/services/service-4.png"
                    alt="Behavioral AI Analysis"
                    width={1000}
                    height={790}
                    style={{ objectFit: 'cover', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  />
                </div>
                <div className="small text-gray text-center mt-3">
                  <strong>Key Benefits:</strong> Culture fit analysis • Personality insights • Team dynamics prediction • Bias-free evaluation
                </div>
              </div>
            </div>
            {/* End Tab Image */}
            {/* Tab Image */}
            <div
              className="tab-pane show fade"
              id="services-item-5a"
              role="tabpanel"
            >
              <div className="services-7-content">
                <div className="services-7-image" style={{ position: 'relative', paddingBottom: '79%' }}>
                  <Image
                    src="/assets/images/placeholder.png"
                    alt="Conversational Apply"
                    width={1000}
                    height={790}
                    style={{ objectFit: 'cover', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  />
                </div>
                <div className="small text-gray text-center mt-3">
                  <strong>Key Benefits:</strong> 3x higher completion rate • Mobile-friendly • Personalized experience • Real-time validation
                </div>
              </div>
            </div>
            {/* End Tab Image */}
          </div>
        </div>
        {/* End Services Images */}
      </div>
    </div>
  );
}