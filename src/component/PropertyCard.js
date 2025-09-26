// PropertyCard.js
import React from 'react';

const PropertyCard = ({ image, title, description }) => {
    return (
        <div className="border border-gray-300 rounded-lg shadow-lg p-4  flex flex-col items-center transition-transform duration-300 transform hover:scale-105 hover:shadow-2xl mx-2 my-1">
            <img
                src={image} // Image path passed as a prop
                alt={title}
                className="w-full h-48 object-cover rounded-md mb-4" // Removed hover scale effect
            />
            <h3 className="text-xl font-semibold text-gray-800 mt-2">{title}</h3>
            <p className="text-gray-600 mt-2 text-center">{description}</p>
        </div>
    );
};

export default PropertyCard;
