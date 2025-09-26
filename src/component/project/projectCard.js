import React from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../common/constant";

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/project-details/${project._id}`);
  };

  return (
    <div
      className="relative bg-white  shadow-md border border-gray-200 overflow-hidden hover:shadow-xl hover:scale-105 transform transition-transform duration-300 ease-out w-full group"
      onClick={handleNavigate}
    >
      {/* Image Section */}
      <div className="relative">
        <img
          src={`${API_URL}/uploads/societies/${project._id}/${project.mainImage}`}
          alt={`${project.name} image`}
          className="w-full h-52 object-cover"
        />
        {/* Overlay Badge */}
        <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-lg shadow">
          Featured
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 space-y-3">
        <h3 className="text-lg font-bold text-gray-900 truncate">{project.name}</h3>
        <p className="text-sm text-gray-600 truncate">{project.address}</p>
        <p className="text-sm text-gray-500 line-clamp-2">{project.desc}</p>

        {/* Additional Details */}
        <div className="mt-3 flex justify-between items-center">
          <p className="text-sm font-semibold text-gray-800">{project.range}</p>
          <p className="text-sm text-gray-600">{project.area}</p>
        </div>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

export default ProjectCard;
