import React from "react";

const ScholarshipCard = ({ scholarship }) => {
  const {
    title,
    organization,
    amount_awarded,
    gpa_requirement,
    location,
    basis,
    category,
    description,
    website_url,
  } = scholarship;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-start mb-3">
        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
          {category}
        </span>
        {amount_awarded && (
          <span className="text-xl sm:text-2xl font-bold text-green-600">
            ${amount_awarded.toLocaleString()}
          </span>
        )}
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 font-semibold">
        {organization}
      </p>

      {description && (
        <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-3">
          {description}
        </p>
      )}

      <div className="border-t pt-3 sm:pt-4 mb-3 sm:mb-4 space-y-1 sm:space-y-2">
        {gpa_requirement && (
          <p className="text-xs sm:text-sm text-gray-700">
            <span className="font-semibold">GPA Requirement:</span>
            <span className="ml-2">{gpa_requirement}+</span>
          </p>
        )}
        {location && (
          <p className="text-xs sm:text-sm text-gray-700">
            <span className="font-semibold">Location:</span>
            <span className="ml-2">{location}</span>
          </p>
        )}
        {basis && (
          <p className="text-xs sm:text-sm text-gray-700">
            <span className="font-semibold">Basis:</span>
            <span className="ml-2">{basis}</span>
          </p>
        )}
      </div>

      {website_url && (
        <a
          href={website_url}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-blue-600 text-white text-sm sm:text-base py-2 sm:py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
        >
          Apply Now
        </a>
      )}
    </div>
  );
};

export default ScholarshipCard;
