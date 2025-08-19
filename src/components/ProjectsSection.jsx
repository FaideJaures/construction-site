import "../style/ProjectsSection.css";

import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { ArrowLeftIcon, ArrowRight } from "lucide-react";

function ProjectsSection() {
  return (
    <div id="projects" className="projects">
      <h2>Nos Réalisations </h2>
      <div style={{ width: "100%", position: "relative" }}>
        <Swiper
          spaceBetween={100}
          slidesPerView={3}
          modules={[Navigation]}
          navigation={{
            prevEl: ".swiper-button-prev",
            nextEl: ".swiper-button-next",
          }}
        >
          <SwiperSlide>
            <img src="https://placehold.co/500x250?text=slider+1" alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://placehold.co/500x250?text=slider+2" alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://placehold.co/500x250?text=slider+3" alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://placehold.co/500x250?text=slider+4" alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://placehold.co/500x250?text=slider+5" alt="" />
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="custom-navigation">
        <div className="swiper-button-prev">
          <ArrowLeftIcon color="black"/>
        </div>
        <div className="swiper-button-next">
          <ArrowRight color="black"/>
        </div>
      </div>
    </div>
  );
}

export default ProjectsSection;
