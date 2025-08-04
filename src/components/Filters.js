import React from "react";

const Filters = ({ filters, setFilters }) => {
  return (
    <div>
      <div className="bg-white p-4 rounded shadow w-full md:w-1/4">
        <h2 className="text-lg font-semibold mb-2">Filters</h2>

        {/* Location Filter */}
        <select
          className="w-full mb-4 p-2 border rounded"
          value={filters.location}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, location: e.target.value }))
          }
        >
          <option value="">All Locations</option>
          <option value="Remote">Remote</option>
          <option value="Bangalore">Bangalore</option>
        </select>

        {/* Job Type */}
        <select
          className="w-full mb-4 p-2 border rounded"
          value={filters.type}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, type: e.target.value }))
          }
        >
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
