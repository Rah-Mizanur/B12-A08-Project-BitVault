import React from 'react'

const State = () => {
    return (

        <div className='text-center bg-gradient-to-r from-red-300 to-red-100 py-6 '>
            <h1 className='text-4xl font-bold'> Trusted by Millions, Built for You</h1>
            <div className="flex justify-center gap-4 my-4 max-w-[95%] mx-auto flex-wrap">
                <div className="bg-green-300 text-white w-60 justify-items-center  py-6 rounded-xl mb-2">

                    <div className="stat-title"> Total Downloads</div>
                    <div className="stat-value">29.6M</div>
                    <div className="stat-desc">21% more than last month</div>
                </div>
                <div className="bg-blue-300 text-white w-60 justify-items-center py-6 rounded-xl mb-2">
                    <div className="stat-title">Total Viewers</div>
                    <div className="stat-value">906k</div>
                    <div className="stat-desc capitalize">↗︎ 46% more than last Month</div>
                </div>
                <div className="bg-yellow-300 text-white w-60 justify-items-center py-6 rounded-xl mb-2">
                    <div className="stat-title">Active Apps</div>
                    <div className="stat-value">132+</div>
                    <div className="stat-desc">21 more will be launch</div>
                </div>
            </div>
        </div>
    )
}

export default State
