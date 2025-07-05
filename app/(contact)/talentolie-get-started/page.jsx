import Faq from "@/components/common/Faq";
import Map from "@/components/common/Map";
import Footer7 from "@/components/footers/Footer7";
import Header7 from "@/components/headers/Header7";
import Contact from "@/components/homes/home-7/Contact";
import GradientPageWrapper from "@/components/pages/GradientPageWrapper";

import { gradientMultipage, gradientMultipageDark } from "@/data/menu";
import Image from "next/image";
import Link from "next/link";
const onePage = false;
export const metadata = {
  title:
    "Get Started - TalentOllie | Transform Your Hiring Process",
  description:
    "Ready to hire smarter? Contact TalentOllie for a personalized demo and see how AI-powered hiring can transform your recruitment.",
};
export default function GradientContactPage() {
  return (
    <GradientPageWrapper>
      {(dark) => (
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
                      Get Started
                    </h1>

                    <p
                      className="section-descr mb-0 wow fadeIn"
                      data-wow-delay="0.2s"
                    >
                      Ready to transform your hiring? Let's chat about your needs.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section
              className={`page-section  scrollSpysection   ${
                dark ? "bg-dark-1 light-content" : ""
              }`}
              id="contact"
            >
              <Contact />
            </section>
            <div className="google-map">
              <Map />
            </div>
            {/* <!-- End Google Map --> */}

            {/* <!-- FAQ Section --> */}
            <section className="page-section z-index-1">
              <div className="container position-relative">
                <div className="row position-relative">
                  <div className="col-md-6 col-lg-5 mb-md-50 mb-sm-30">
                    <h3 className="section-title mb-30">
                      Frequently Asked Questions
                    </h3>

                    <p className="text-gray mb-0">
                      Have questions about TalentOllie? We've got answers. From pricing 
                      to implementation, security to integration, find out everything 
                      you need to know about transforming your hiring process with 
                      AI-powered talent intelligence.
                    </p>
                  </div>

                  <div className="col-md-6 offset-lg-1 pt-10 pt-sm-0">
                    {/* <!-- Accordion --> */}
                    <Faq />
                    {/* <!-- End Accordion --> */}
                  </div>
                </div>
              </div>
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
        </div>{" "}
      </div>
    </>
      )}
    </GradientPageWrapper>
  );
}
