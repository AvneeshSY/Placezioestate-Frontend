// src/components/ProjectsList.js
import React from 'react';
import ProjectCard from './AreaCover';
import edicoCity from "../assets/images/eldeco-flat.jpeg";
import eldecolog from "../assets/images/logoeldico.jpeg";
import saharacity from "../assets/images/sahara.jpg";
import saharalogo from "../assets/images/sahara lgo.jpg";
import Regalia from "../assets/images/eldicoRegalia.jpeg"
import EldecoTown from "../assets/images/eldeco-town.jpg"
import ShalimarGarden from "../assets/images/Shalimar_Garden.jpg"
import ShalimarLogo from "../assets/images/shalimarlogo.png"
import Slider from 'react-slick';
import { ChevronLeft, ChevronRight } from "lucide-react"; // Import arrow icons


const projects = [
  {
    id: 1,
    title: 'Eldeco City',
    description: '1,2,3 BHK Apartment and Villas, IIM Road, Lucknow',
    // price: '₹74.43 - 96.2 Lacs',
    image: edicoCity,
    logo: eldecolog,
    isFeatured: true,
  },
  {
    id: 2,
    title: 'Sahara City Homes',
    description: '1,2,3,4, BHK Independent House/Villa, Yadav Chaurha, Lucknow',
    // price: '₹1.75 Cr',
    image: saharacity,
    logo: saharalogo,
    isFeatured: true,
  },
  {
    id: 3,
    title: 'Eldeco Regalia',
    description: '1,2,3 BHK Apartments and Villas , IIM Road, Lucknow',
    // price: '₹71 Lacs - 2 Cr',
    image: Regalia,
    logo: eldecolog,
    isFeatured: true,
  },
  {
    id: 4,
    title: 'Eldeco Town',
    description: 'Villas and Houses, IIM Road, Lucknow',
    // price: '₹71 Lacs - 2 Cr',
    image: EldecoTown,
    logo: eldecolog,
    isFeatured: true,
  },
  {
    id: 5,
    title: 'Shalimar Garden Bay',
    description: 'Villas and Houses, IIM Road, Lucknow',
    // price: '₹71 Lacs - 2 Cr',
    image: ShalimarGarden,
    logo: ShalimarLogo,
    isFeatured: true,
  },
];

// Custom Previous Arrow
const PrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute top-1/2 -left-6 transform -translate-y-1/2 cursor-pointer bg-[#54BD95] text-white p-2 rounded-full shadow-lg"
  >
    <ChevronLeft size={20} className="text-white " />
  </div>
);

// Custom Next Arrow
const NextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute top-1/2 -right-6 transform -translate-y-1/2 cursor-pointer bg-[#54BD95] text-white p-2 rounded-full shadow-lg"
  >
    <ChevronRight size={20} className="text-white" />
  </div>
);


const settings = {
  dots: false,
  infinite: true, // Infinite scrolling
  speed: 300,
  autoplay: true,
  slidesToShow: 4, // Show 4 cards at a time
  slidesToScroll: 1,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
  responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 3 },
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 2 },
    },
    {
      breakpoint: 480,
      settings: { slidesToShow: 1 },
    },
  ],
};

const ProjectsList = () => {
  return (
    <div className="px-4 sm:px-8 md:px-16 py-8">
      {/* Grid layout with responsive gaps */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-6 sm:gap-x-10 md:gap-x-20">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div> */}

      <Slider {...settings}>
        {projects.map((project) => (
          <div key={project.id} className="px-2"> {/* Optional padding for spacing */}
            <ProjectCard project={project} />
          </div>
        ))}
      </Slider>



    </div>
  );
};

export default ProjectsList;
