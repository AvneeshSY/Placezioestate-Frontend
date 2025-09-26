import React, { useState, useEffect } from "react";
import ProjectCard from "../../component/project/projectCard";
import { Link } from "react-router-dom";
import { API_URL, brandColor } from "../../common/constant";

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state

  useEffect(() => {
    const fetchSocieties = async () => {
      try {
        const response = await fetch(`${API_URL}/api/society/get-all-societies`);
        const data = await response.json();

        if (response.ok) {
          setProjects(data.societies);
        } else {
          console.error("Failed to fetch societies:", data.message);
        }
      } catch (error) {
        console.error("Error fetching societies:", error);
      } finally {
        setLoading(false); // Stop loading once data is fetched
      }
    };

    fetchSocieties();
  }, []);

  return (
    <div className="px-4 sm:px-8 md:px-16 py-8">
      <h3 
      style={{color:brandColor}}
        className="text-4xl font-bold text-center text-gray-700 mb-2" // Changed to grey color
      >
        Handpicked projects for you
      </h3>
      <div className="text-end mt-10">
        <Link to="/project-card" className="px-4 py-2 bg-[#54BD95] text-white font-semibold rounded hover:bg-[#3a8f70] show_btn transition duration-200"> {/* Changed to grey color */}
          See More
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-6 sm:gap-x-10 md:gap-x-20 mt-6">
        {loading
          ? // Show skeletons while loading
            Array(3)
              .fill(0)
              .map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse bg-gray-200 rounded-lg h-60 w-full"
                ></div>
              ))
          : projects.slice(0, 3).map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
      </div>
     
    </div>
  );
};

export default ProjectsPage;
