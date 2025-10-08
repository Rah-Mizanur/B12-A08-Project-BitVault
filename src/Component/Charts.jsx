import React from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const Charts = ({ratings}) => {
//  console.log(ratings)
 const data =ratings
  return (
    <div className='max-w-[95%] mx-auto'>
      <h1> hello from charts </h1>
       {/* <div className="w-full h-64 bg-white rounded-lg shadow-md p-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Ratings</h2>
      <div className="w-full h-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 10, right: 30, left: 60, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              type="count"
              tick={{ fontSize: 12, fill: '#6B7280' }} // Tailwind gray-500
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              dataKey="name"
              type="name"
              tick={{ fontSize: 12, fill: '#6B7280' }}
              width={70}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', borderColor: '#ccc' }}
              cursor={{ fill: 'rgba(0,0,0,0.05)' }}
            />
            <Bar
              dataKey="value"
              fill="#f97316" // Tailwind orange-500
              radius={[4, 4, 4, 4]}
              barSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
       */}
    </div>
  )
}

export default Charts
