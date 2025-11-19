import React from 'react'

function FeatureCard({ title, description, icon }) {
  return (
    <div className="bg-white m-4 p-5 w-[333px] rounded-md flex items-start gap-4 shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out">
      <div
        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
        style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
      >
        {icon}
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
    </div>
  )
}

export default FeatureCard
