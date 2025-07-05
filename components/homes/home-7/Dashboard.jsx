"use client";
import React, { useState } from "react";
import Image from "next/image";

const dashboardViews = [
  { name: "Overview", category: "overview" },
  { name: "Pipeline Health", category: "pipeline" },
  { name: "Time Metrics", category: "time" },
  { name: "Source Analytics", category: "source" },
];

const dashboardScreens = [
  {
    id: 1,
    title: "Executive Overview",
    description: "Real-time hiring metrics at a glance",
    imgSrc: "/assets/images/demo-gradient/portfolio/project-1.jpg",
    categories: ["overview"],
    metrics: ["90-day trends", "Department breakdown", "Cost per hire"]
  },
  {
    id: 2,
    title: "Pipeline Health",
    description: "Monitor candidate flow and bottlenecks",
    imgSrc: "/assets/images/demo-gradient/portfolio/project-2.jpg",
    categories: ["pipeline", "overview"],
    metrics: ["Stage conversion", "Drop-off analysis", "Velocity tracking"]
  },
  {
    id: 3,
    title: "Time-to-Hire Analytics",
    description: "Track and optimize hiring speed",
    imgSrc: "/assets/images/demo-gradient/portfolio/project-3.jpg",
    categories: ["time", "overview"],
    metrics: ["Average days to hire", "Stage duration", "Benchmark comparison"]
  },
  {
    id: 4,
    title: "Source Effectiveness",
    description: "Identify your best talent channels",
    imgSrc: "/assets/images/demo-gradient/portfolio/project-4.jpg",
    categories: ["source"],
    metrics: ["Channel ROI", "Quality by source", "Cost analysis"]
  },
  {
    id: 5,
    title: "Diversity Insights",
    description: "Build inclusive teams with data",
    imgSrc: "/assets/images/demo-gradient/portfolio/project-5.jpg",
    categories: ["overview"],
    metrics: ["Gender balance", "Diversity trends", "Inclusion metrics"]
  },
  {
    id: 6,
    title: "Predictive Analytics",
    description: "AI-powered hiring predictions",
    imgSrc: "/assets/images/demo-gradient/portfolio/project-6.jpg",
    categories: ["overview", "time"],
    metrics: ["Success predictions", "Retention forecast", "Performance indicators"]
  }
];

export default function Dashboard() {
  const [currentCategory, setCurrentCategory] = useState("overview");
  const [filtered, setFiltered] = useState(dashboardScreens);

  React.useEffect(() => {
    if (currentCategory === "overview") {
      setFiltered(dashboardScreens);
    } else {
      setFiltered(
        dashboardScreens.filter((screen) =>
          screen.categories.includes(currentCategory)
        )
      );
    }
  }, [currentCategory]);

  return (
    <>
      <div className="container position-relative">
        <div className="text-center mb-60 mb-sm-40">
          <div className="works-filter works-filter-gradient">
            {dashboardViews.map((view, i) => (
              <a
                onClick={() => setCurrentCategory(view.category)}
                key={i}
                className={`filter ${
                  currentCategory === view.category ? "active" : ""
                }`}
              >
                {view.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <div className="full-wrapper ps-lg-3 pe-lg-3">
        <div className="ps-lg-4 pe-lg-4">
          {/* Dashboard Grid */}
          <div className="row g-4">
            {filtered.map((screen, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="work-item-dashboard">
                  <div className="work-img-dashboard mb-30">
                    <div className="dashboard-screen-wrapper">
                      <Image
                        src={screen.imgSrc}
                        width={698}
                        height={508}
                        alt={screen.title}
                        className="w-100 rounded"
                      />
                      <div className="dashboard-overlay">
                        <div className="dashboard-metrics">
                          <h5 className="text-white mb-20">Key Metrics:</h5>
                          <ul className="list-unstyled">
                            {screen.metrics.map((metric, idx) => (
                              <li key={idx} className="mb-10">
                                <i className="mi-check text-white me-2"></i>
                                <span className="text-white">{metric}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="work-intro-dashboard text-center">
                    <h3 className="work-title-dashboard gradient-text mb-10">{screen.title}</h3>
                    <div className="work-descr-dashboard text-gray">{screen.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* End Dashboard Grid */}
          
          {/* Dashboard Features */}
          <div className="row mt-80 mt-sm-60">
            <div className="col-lg-8 offset-lg-2 text-center">
              <h3 className="section-title-small mb-40">
                Powerful Analytics for Smarter Decisions
              </h3>
              <div className="row">
                <div className="col-md-4 mb-30">
                  <div className="feature-icon-gradient mb-20">
                    <i className="mi-timer size-32"></i>
                  </div>
                  <h5>Real-Time Updates</h5>
                  <p className="text-gray small">Live data refreshed every minute</p>
                </div>
                <div className="col-md-4 mb-30">
                  <div className="feature-icon-gradient mb-20">
                    <i className="mi-pie-chart size-32"></i>
                  </div>
                  <h5>Custom Reports</h5>
                  <p className="text-gray small">Build your own dashboards</p>
                </div>
                <div className="col-md-4 mb-30">
                  <div className="feature-icon-gradient mb-20">
                    <i className="mi-download size-32"></i>
                  </div>
                  <h5>Export Anywhere</h5>
                  <p className="text-gray small">PDF, Excel, and API access</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .work-item-dashboard {
          transition: transform 0.3s ease;
        }
        .work-item-dashboard:hover {
          transform: translateY(-5px);
        }
        .dashboard-screen-wrapper {
          position: relative;
          overflow: hidden;
          border-radius: 10px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .dashboard-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(88, 89, 255, 0.9) 0%, rgba(187, 88, 255, 0.9) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .dashboard-screen-wrapper:hover .dashboard-overlay {
          opacity: 1;
        }
        .dashboard-metrics {
          text-align: left;
        }
        .work-title-dashboard {
          font-size: 1.25rem;
          font-weight: 600;
        }
        .work-descr-dashboard {
          font-size: 0.875rem;
        }
      `}</style>
    </>
  );
}