import React from "react";
import Image from "next/image";
export default function About() {
  return (
    <>
      <div className="container position-relative">
        <div className="row">
          <div className="col-lg-8 offset-lg-2 text-center">
            <div className="wow fadeInUp">
              <h2 className="section-caption-gradient mb-20 mb-xs-10">
                About TalentOllie
              </h2>
              <div className="section-line-gradient mx-auto mb-20" />
              <h3 className="section-title mb-40 mb-sm-30">
                Built with Love, Powered by Intelligence
              </h3>
            </div>
            <div className="row text-start text-gray mb-80 mb-sm-60">
              <div
                className="col-md-6 mb-sm-20 wow linesAnimInLong"
                data-splitting="lines"
              >
                Just like my loyal Beagle, Ollie, who never gives up on finding 
                the perfect stick, TalentOllie never stops until you find your 
                perfect candidate. Born from a love of both technology and the 
                unwavering loyalty of man's best friend.
              </div>
              <div
                className="col-md-6 wow linesAnimInLong"
                data-splitting="lines"
              >
                We combine proven hiring methodologies with cutting-edge AI to 
                make hiring as reliable and joyful as a dog's loyalty. Our mission 
                is simple: making every hire the right hire, while creating an 
                experience that candidates actually enjoy.
              </div>
            </div>
            
            {/* Core Values */}
            <div className="row mt-80 mt-sm-60">
              <div className="col-12 text-center mb-40">
                <h4 className="section-descr gradient-text fw-bold mb-0">Our Core Values</h4>
              </div>
              <div className="col-md-3 col-sm-6 mb-sm-30 text-center wow fadeInUp" data-wow-delay="0.1s">
                <div className="mb-20" style={{
                  width: "80px",
                  height: "80px",
                  margin: "0 auto",
                  background: "linear-gradient(90deg, #e748b1 0%, #b947d9 33%, #7752e7 67%, #4567ed 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <i className="mi-favorite size-40" style={{ color: "#ffffff" }}></i>
                </div>
                <h5 className="feature-title">Loyalty</h5>
                <p className="text-gray">We're committed to your long-term hiring success</p>
              </div>
              <div className="col-md-3 col-sm-6 mb-sm-30 text-center wow fadeInUp" data-wow-delay="0.2s">
                <div className="mb-20" style={{
                  width: "80px",
                  height: "80px",
                  margin: "0 auto",
                  background: "linear-gradient(90deg, #e748b1 0%, #b947d9 33%, #7752e7 67%, #4567ed 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <i className="mi-sun size-40" style={{ color: "#ffffff" }}></i>
                </div>
                <h5 className="feature-title">Intelligence</h5>
                <p className="text-gray">Smart AI that learns and improves with every hire</p>
              </div>
              <div className="col-md-3 col-sm-6 mb-sm-30 text-center wow fadeInUp" data-wow-delay="0.3s">
                <div className="mb-20" style={{
                  width: "80px",
                  height: "80px",
                  margin: "0 auto",
                  background: "linear-gradient(90deg, #e748b1 0%, #b947d9 33%, #7752e7 67%, #4567ed 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <i className="mi-refresh size-40" style={{ color: "#ffffff" }}></i>
                </div>
                <h5 className="feature-title">Persistence</h5>
                <p className="text-gray">Never giving up until we find your perfect match</p>
              </div>
              <div className="col-md-3 col-sm-6 text-center wow fadeInUp" data-wow-delay="0.4s">
                <div className="mb-20" style={{
                  width: "80px",
                  height: "80px",
                  margin: "0 auto",
                  background: "linear-gradient(90deg, #e748b1 0%, #b947d9 33%, #7752e7 67%, #4567ed 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <i className="mi-heart size-40" style={{ color: "#ffffff" }}></i>
                </div>
                <h5 className="feature-title">Joy</h5>
                <p className="text-gray">Making hiring a delightful experience for everyone</p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
      {/* Images Composition */}
      <div className="possition-relaive">
        {/* Decorative Line */}
        <div className="bg-line-1 z-index-1">
          <Image
            src="/assets/images/demo-gradient/decoration-2.png"
            width={1920}
            height={616}
            alt=""
          />
        </div>
        {/* End Decorative Line */}
        <div className="container position-relative">
          <div className="row">
            <div className="col-lg-10 offset-lg-1">
              <div className="composition-7">
                <div className="composition-7-image-1">
                  <div className="composition-7-border" />
                  <div className="composition-7-inner">
                    <Image
                      src="/assets/images/demo-gradient/core-value-loyalty.png"
                      alt="Loyalty - Core Value"
                      width={238}
                      height={296}
                    />
                  </div>
                </div>
                <div className="composition-7-image-2">
                  <div className="composition-7-border" />
                  <div className="composition-7-inner">
                    <Image
                      src="/assets/images/demo-gradient/core-value-intelligence.png"
                      alt="Intelligence - Core Value"
                      width={398}
                      height={482}
                    />
                  </div>
                </div>
                <div className="composition-7-image-3">
                  <div className="composition-7-border" />
                  <div className="composition-7-inner">
                    <Image
                      src="/assets/images/demo-gradient/core-value-persistence.png"
                      alt="Persistence - Core Value"
                      width={460}
                      height={308}
                    />
                  </div>
                </div>
                <div className="composition-7-image-4">
                  <div className="composition-7-border" />
                  <div className="composition-7-inner">
                    <Image
                      src="/assets/images/demo-gradient/core-value-joy.png"
                      alt="Joy - Core Value"
                      width={368}
                      height={456}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
