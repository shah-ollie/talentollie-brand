import React from "react";

const frameworkPillars = [
  {
    number: "A",
    title: "Attract Top Talent",
    descr: "AI-crafted job posts that magnetically draw the right candidates to your roles",
    offset: ""
  },
  {
    number: "L", 
    title: "Learn & Listen",
    descr: "Conversational AI that deeply understands each candidate's unique potential",
    offset: "offset-lg-1"
  },
  {
    number: "P",
    title: "Predict Performance",
    descr: "Behavioral analytics that forecast success with 85% accuracy before you hire",
    offset: ""
  },
  {
    number: "H",
    title: "Hire with Confidence",
    descr: "Data-driven insights that turn gut feelings into guaranteed great hires",
    offset: "offset-lg-1"
  },
  {
    number: "A",
    title: "Accelerate & Adapt",
    descr: "Machine learning that makes every hire smarter than the last",
    offset: ""
  }
];

export default function Achievement() {
  return (
    <div className="col-lg-7 offset-lg-1">
      <div className="row mb-n50 mb-xs-n30">
        {/* Framework Pillars */}
        {frameworkPillars.map((item, index) => (
          <div
            key={index}
            className={`col-sm-6 col-lg-${index === 4 ? '5 offset-lg-3' : '5'} mb-50 mb-xs-30 wow fadeScaleIn ${index < 4 ? item.offset : ''}`}
            data-wow-delay={`${0.4 + index * 0.15}s`}
          >
            <div className="number-title gradient-text mb-10" style={{ fontSize: '3rem', fontWeight: 'bold' }}>{item.number}</div>
            <h5 className="fw-bold mb-10">{item.title}</h5>
            <div className="number-descr">{item.descr}</div>
          </div>
        ))}
        {/* End Framework Pillars */}
      </div>
    </div>
  );
}