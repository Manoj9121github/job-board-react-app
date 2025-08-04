import React from "react";
import Jobcard from "./Jobcard";

const JobList = ({jobs}) => {
  return <div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
      {jobs.map((job) => (
        <Jobcard key={job.id} job={job} />
      ))}
    </div>
  </div>;
};

export default JobList;
