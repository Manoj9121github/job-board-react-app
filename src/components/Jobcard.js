import React from 'react'

const Jobcard = ({job}) => {
  return (
    <div>
    <div className="bg-white p-4 rounded shadow-md hover:shadow-lg">
      <h3 className="text-xl font-bold text-blue-700">{job.title}</h3>
      <p className="text-gray-600">{job.company}</p>
      <p className="text-sm text-gray-500">{job.location} | {job.type}</p>
      <p className="mt-2 font-semibold">{job.salary}</p>
      <div className="flex flex-wrap gap-2 mt-2">
        {job.tags.map((tag, i) => (
          <span key={i} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
      
    </div>
  )
}

export default Jobcard
