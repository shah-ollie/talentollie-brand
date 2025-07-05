import React from "react";

const hiringBenefits = [
  { text: "Reduce time-to-hire by up to 90%" },
  { text: "Cut recruitment costs by 60%" },
  { text: "Improve quality of hire scores by 3x" },
  { text: "24/7 automated candidate screening" },
  { text: "Data-driven hiring decisions" },
  { text: "Seamless ATS integration" }
];

export default function Cta3() {
  return (
    <>
      <div className="row mt-n10">
        {/* Features List Item */}
        {hiringBenefits.map((elm, i) => (
          <div key={i} className="col-lg-6 d-flex mt-10">
            <div className="features-list-icon features-list-grad">
              <i className="mi-check" />
            </div>
            <div className="features-list-text">{elm.text}</div>
          </div>
        ))}
        {/* End Features List Item */}
      </div>
    </>
  );
}