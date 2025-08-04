import "./App.css";
import "./index.css";
import Navbar from "./components/Navbar";
import jobsData from "./data/jobs.json";
import { useEffect, useState } from "react";
import JobList from "./components/JobList";
import Filters from "./components/Filters";

function App() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ location: "", type: "" });

  useEffect(() => {
    setJobs(jobsData);
  });

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (filters.location ? job.location === filters.location : true) &&
      (filters.type ? job.type === filters.type : true)
  );

  console.log(jobsData); // ✅ Now it's an array of objects
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="">
        <Filters filters={filters} setFilters={setFilters} />
        <JobList jobs={filteredJobs} />
      </div>
    </div>
  );
}

export default App;
