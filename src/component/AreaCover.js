// src/components/ProjectCard.js
import React from 'react';
import { Link } from 'react-router-dom'; // Assuming you're using React Router for navigation

const ProjectCard = ({ project }) => {
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };
  return (
    <div className="relative bg-white rounded-lg shadow-lg overflow-hidden border  border-gray-300 hover:shadow-2xl hover:scale-105 transform transition-transform duration-300 ease-out w-full group">
      {/* Featured Badge */}
      {project.isFeatured && (
        <span className="absolute top-3 left-3  text-white text-xs font-bold px-2 py-1 rounded" style={{background: "#54BD95"}}>
          Featured
        </span>
      )}

      {/* Image with border */}
      <img
        src={project.image}
        alt={project.title}
       className="w-full h-52 object-cover border-8 border-white p-2"
      />

      {/* Logo */}
      <img
        src={project.logo}
        alt={`${project.title} logo`}
        className="absolute top-44 left-6 w-10 h-10 rounded-full border-2 border-white "
      />

      {/* Content */}
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
        <p className="text-gray-600 text-sm">{project.description}</p>
        <p className="mt-2 text-gray-800 font-bold">{project.price}</p>
      </div>

      {/* Enquiry Now Button */}
      <div className="absolute bottom-0 left-0 w-full h-48 ">
        <Link to="/requirements" onClick={scrollToTop}>
          <button className=" text-white text-sm font-bold py-2 w-48 opacity-0 transform translate-y-full group-hover:translate-y-0 group-hover:opacity-100 transition duration-300 ease-out" style={{background: "#54BD95"}}>
            Enquiry Now
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
