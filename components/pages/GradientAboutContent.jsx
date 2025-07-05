'use client';

import Footer7 from "@/components/footers/Footer7";
import Header7 from "@/components/headers/Header7";
import Achievement from "@/components/homes/home-7/Achievement";
import Banner from "@/components/homes/home-7/Banner";
import Steps from "@/components/homes/home-7/Steps";
import Testimonials from "@/components/homes/home-7/Testimonials";
import { useTheme } from '@/context/ThemeContext';

import { gradientMultipage, gradientMultipageDark } from "@/data/menu";
import Image from "next/image";
import Link from "next/link";

export default function GradientAboutContent() {
  const { isDark: dark } = useTheme();
  
  return (
    <>
      <div className="theme-gradient">
        <div className="page" id="top">
          <nav className="main-nav transparent stick-fixed wow-menubar wch-unset">
            <Header7 links={dark ? gradientMultipageDark : gradientMultipage} />
          </nav>
          <main id="main">
            <section className="page-section bg-gradient-gray-light-1 bg-scroll overflow-hidden">
              <div className="bg-shape-1 wow fadeIn">
                <Image
                  src="/assets/images/demo-fancy/bg-shape-1.svg"
                  width={1443}
                  height={844}
                  alt=""
                />
              </div>

              <div className="container position-relative pt-10 pt-sm-40 text-center">
                <div className="row">
                  <div className="col-lg-10 offset-lg-1">
                    <h1
                      className="hs-title-1 mb-10 wow fadeInUpShort"
                      data-wow-duration="0.75s"
                    >
                      About TalentOllie
                    </h1>

                    <p
                      className="section-descr mb-0 wow fadeIn"
                      data-wow-delay="0.2s"
                    >
                      Built with love for Ollie, powered by AI for you.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section
              className={`page-section  scrollSpysection  bg-scroll ${
                dark ? "bg-dark-1 bg-gradient-gray-dark-2 light-content" : ""
              }`}
              id="about"
            >
              <div className="container position-relative">
                <div className="row">
                  <div className="col-lg-8 offset-lg-2 text-center">
                    <div className="row text-start text-gray mb-80 mb-sm-60">
                      <div
                        className="col-md-6 mb-sm-20 wow linesAnimInLong"
                        data-splitting="lines"
                      >
                        Our story began with a Beagle named Ollie. Just like Ollie's 
                        unwavering loyalty and determination to find the perfect stick, 
                        we believe hiring should be about finding the perfect match. 
                        That's why we built TalentOllie - to bring that same dedication to your hiring process.
                      </div>
                      <div
                        className="col-md-6 wow linesAnimInLong"
                        data-splitting="lines"
                      >
                        We combine cutting-edge AI with proven hiring methodologies 
                        to create a platform that's both powerful and human. Our mission 
                        is simple: make hiring as reliable and joyful as a dog's loyalty, 
                        while helping companies build amazing teams faster than ever before.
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
              
              {/* Core Values Section */}
              <div className="container position-relative mt-80 mt-sm-60">
                <div className="row">
                  <div className="col-lg-8 offset-lg-2 text-center mb-60">
                    <h2 className="section-caption-gradient mb-20 mb-xs-10">Our Values</h2>
                    <div className="section-line-gradient mx-auto mb-20" />
                    <h3 className="section-title mb-0">Inspired by Man's Best Friend</h3>
                  </div>
                </div>
                <div className="row">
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
                    <p className="text-gray">We're committed to your long-term hiring success, standing by you through every challenge.</p>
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
                    <p className="text-gray">Smart AI that learns and improves with every hire, getting better over time.</p>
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
                    <p className="text-gray">Never giving up until we find your perfect match, just like Ollie with his stick.</p>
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
                    <p className="text-gray">Making hiring a delightful experience for everyone involved in the process.</p>
                  </div>
                </div>
              </div>
              
              {/* Mission & Vision */}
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
            </section>
            <section className="full-wrapper">
              <div className="position-relative">
                {/* Decorative Circle */}
                <div className="decoration-18 d-none d-sm-block" />
                {/* End Decorative Circle */}
                {/* Decorative Circle */}
                <div className="decoration-19 d-none d-sm-block" />
                {/* End Decorative Circle */}
                <div
                  className={`page-section bg-dark-1 bg-dark-alpha-80 bg-scroll light-content round-large overflow-hidden`}
                  style={{
                    backgroundImage:
                      "url(/assets/images/alpha-framework.png)",
                  }}
                >
                  <div className="container position-relative">
                    <div className="row">
                      <div className="col-lg-4 mb-md-60 mb-xs-50">
                        <h2 className="section-title mb-20 wow fadeInUp">
                          The ALPHA Framework™
                        </h2>
                        <p
                          className="section-descr mb-40 wow fadeInUp"
                          data-wow-delay="0.1s"
                        >
                          Adaptive Learning & Predictive Hiring Analytics. The breakthrough system 
                          that finds top performers before your competition even knows they exist.
                        </p>
                        <div
                          className="local-scroll wow fadeInUp"
                          data-wow-delay="0.2s"
                        >
                          <Link
                            href={dark ? "/talentolie-features-dark" : "/talentolie-features"}
                            className="btn btn-mod btn-border-w-light btn-medium btn-round"
                            data-btn-animate="y"
                          >
                            <span className="btn-animate-y">
                              <span className="btn-animate-y-1">
                                Explore Features
                                <i
                                  className="mi-arrow-right size-24 align-center"
                                  aria-hidden="true"
                                ></i>
                              </span>
                              <span
                                className="btn-animate-y-2"
                                aria-hidden="true"
                              >
                                Explore Features
                                <i
                                  className="mi-arrow-right size-24 align-center"
                                  aria-hidden="true"
                                ></i>
                              </span>
                            </span>
                          </Link>
                        </div>
                      </div>
                      <Achievement />
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section
              className={`page-section   ${
                dark ? "bg-dark-1 light-content" : ""
              }`}
            >
              <Steps />
            </section>
            <section className="full-wrapper">
              <div
                className="page-section bg-dark-1 bg-dark-alpha-80 bg-scroll light-content round-large overflow-hidden"
                style={{
                  backgroundImage:
                    "url(/assets/images/demo-gradient/section-bg-2.jpg)",
                }}
              >
                <Banner />
              </div>
            </section>
            <section
              className={`page-section overflow-hidden   ${
                dark ? "bg-dark-2 light-content" : ""
              }`}
            >
              <Testimonials />
            </section>
          </main>
          <footer className="page-section footer bg-dark-1 light-content overflow-hidden pb-30">
            <div className="bg-shape-4">
              <Image
                width="1443"
                height="644"
                src="/assets/images/demo-gradient/bg-shape-1.svg"
                alt=""
              />
            </div>
            <Footer7 />
          </footer>
        </div>
      </div>
    </>
  );
}