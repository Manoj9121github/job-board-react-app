import React from "react";

const Navbar = ({ search, setSearch }) => {
  return (
    <div className="bg-white p-4 shadow flex justify-between items-center">
      <input
        type="text"
        placeholder="Search job title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-4 py-2 rounded w-full max-w-md"
      />
    </div>
  );
};

export default Navbar;
