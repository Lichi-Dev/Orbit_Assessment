import React from "react";

const ScholarshipFilters = ({ filters, onChange }) => {
  const handleChange = (field, value) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-4 sm:mb-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
        Filter Scholarships
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* GPA Filter */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
            Your GPA (or higher)
          </label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="4.0"
            value={filters.gpa || ""}
            onChange={(e) =>
              handleChange(
                "gpa",
                e.target.value ? parseFloat(e.target.value) : ""
              )
            }
            className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., 3.0"
          />
          <p className="text-xs text-gray-500 mt-1 hidden sm:block">
            Shows scholarships you're eligible for
          </p>
        </div>

        {/* Location Filter */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
            Location
          </label>
          <input
            type="text"
            value={filters.location || ""}
            onChange={(e) => handleChange("location", e.target.value)}
            className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., United States"
          />
        </div>

        {/* Basis Filter */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
            Basis
          </label>
          <select
            value={filters.basis || ""}
            onChange={(e) => handleChange("basis", e.target.value || "")}
            className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="Merit-Based">Merit-Based</option>
            <option value="Need-Based">Need-Based</option>
            <option value="Merit and Need">Merit and Need</option>
            <option value="Athletic">Athletic</option>
            <option value="Field-Specific">Field-Specific</option>
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
            Category
          </label>
          <select
            value={filters.category || ""}
            onChange={(e) => handleChange("category", e.target.value || "")}
            className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="Scholarship">Scholarship</option>
            <option value="Grant">Grant</option>
            <option value="Fellowship">Fellowship</option>
          </select>
        </div>
      </div>

      <button
        onClick={() =>
          onChange({
            gpa: "",
            location: "",
            basis: "",
            category: "",
          })
        }
        className="mt-3 sm:mt-4 text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default ScholarshipFilters;
