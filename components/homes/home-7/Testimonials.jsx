"use client";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";

const b2bTestimonials = [
  {
    text: "TalentOllie reduced our time-to-hire from 45 days to just 12 days. The AI screening saves us countless hours and the quality of candidates has improved dramatically.",
    author: "Sarah Chen",
    role: "VP of People, TechScale Inc.",
    imgSrc: "/assets/images/demo-gradient/user-1.jpg",
  },
  {
    text: "The conversational application process increased our completion rate by 3x. Candidates love it, and we get better information than traditional forms ever provided.",
    author: "Michael Rodriguez",
    role: "HR Director, FinanceFlow",
    imgSrc: "/assets/images/demo-gradient/user-2.jpg",
  },
  {
    text: "We've reduced bad hires by 75% since implementing TalentOllie. The behavioral assessments are incredibly accurate at predicting culture fit and performance.",
    author: "Emma Thompson",
    role: "Chief People Officer, RetailNext",
    imgSrc: "/assets/images/demo-gradient/user-3.jpg",
  },
  {
    text: "The AI TalkBot handles 80% of our initial screenings, allowing our recruiters to focus on high-value activities. It's been a game-changer for our team.",
    author: "David Park",
    role: "Talent Acquisition Lead, CloudFirst",
    imgSrc: "/assets/images/demo-gradient/user-1.jpg",
  },
  {
    text: "TalentOllie's framework ensures we never miss important criteria. The smart scorecard feature alone has improved our hiring success rate by 60%.",
    author: "Jessica Williams",
    role: "Head of Recruitment, HealthTech Pro",
    imgSrc: "/assets/images/demo-gradient/user-2.jpg",
  },
  {
    text: "The KPI dashboard gives us insights we never had before. We can now make data-driven decisions about our hiring process and see real ROI from our efforts.",
    author: "Robert Zhang",
    role: "CEO, StartupVentures",
    imgSrc: "/assets/images/demo-gradient/user-3.jpg",
  },
];

export default function Testimonials() {
  return (
    <div className="container position-relative">
      <div className="row">
        <div className="col-lg-8 offset-lg-2 text-center">
          <h2 className="section-caption-gradient mb-20 mb-xs-10">
            Testimonials
          </h2>
          <div className="section-line-gradient mx-auto mb-20" />
          <h3 className="section-title mb-80 mb-sm-60">
            TalentOllie is trusted by
            <span className="mark-decoration-4">500+</span> forward-thinking companies
          </h3>
        </div>
      </div>
      {/* Testimonials Carousel */}

      {/* Testimonials item */}

      <Swiper
        spaceBetween={0}
        slidesPerView={3}
        modules={[Navigation]}
        navigation={{
          prevEl: ".snbp7",
          nextEl: ".snbn7",
        }}
        breakpoints={{
          1024: {
            slidesPerView: 3,
          },
          768: {
            slidesPerView: 2, // When window width is <= 768px
          },
          0: {
            slidesPerView: 1, // When window width is <= 480px
          },
        }}
        watchSlidesProgress
        resizeObserver
        className="testimonials-slider-3 slider-gradient owl-carousel owl-theme overflow-visible position-static"
        style={{
          opacity: 1,
          display: "block",
        }}
      >
        {/* Team item */}
        {b2bTestimonials.map((elm, i) => (
          <SwiperSlide className="owl-item" key={i}>
            <div className="testimonials-3-item testimonials-grad">
              <div className="testimonials-3-icon">
                <i className="icon-quotation-mark" />
              </div>
              <blockquote className="testimonials-3-text">
                <p className="mb-0">{elm.text}</p>
                <footer className="testimonials-3-author pt-30 clearfix">
                  <div className="testimonials-3-author-img float-start">
                    <Image
                      width={44}
                      height={44}
                      src={elm.imgSrc}
                      alt={`${elm.author} testimonial`}
                    />
                  </div>
                  <div className="overflow-hidden">
                    {elm.author}
                    <div className="small">{elm.role}</div>
                  </div>
                </footer>
              </blockquote>
            </div>
          </SwiperSlide>
        ))}
        <div className="owl-controls clickable">
          <div className="owl-buttons">
            <div className="owl-prev snbp7" role="button" tabIndex="0">
              <span className="visually-hidden">Previous Slide</span>
              <i className="mi-arrow-left" aria-hidden="true"></i>
            </div>
            <div className="owl-next snbn7" role="button" tabIndex="0">
              <span className="visually-hidden">Next Slide</span>
              <i className="mi-arrow-right" aria-hidden="true"></i>
            </div>
          </div>
        </div>

        {/* End Team item */}
      </Swiper>
      {/* End Testimonials item */}

      {/* End Testimonials Carousel */}
    </div>
  );
}