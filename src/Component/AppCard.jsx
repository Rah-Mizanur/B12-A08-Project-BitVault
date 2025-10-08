import { faStar } from '@fortawesome/free-regular-svg-icons'
import { faDownload } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { useNavigate } from 'react-router'

const AppCard = ({ app }) => {
    const { title, image, downloads, ratingAvg,id } = app
    const sortOfDownloads = Number(downloads) / 1000000

    const navigate = useNavigate()

    return (
        <div onClick={()=>navigate(`/app-details/${id}`, {state : app})}>
            <div className="card bg-base-100  shadow-sm">
                <figure className="px-10 pt-10 h-60 items-center justify-center">
                    <img
                        src={image}
                        alt={title}
                        className="rounded-xl" />
                </figure>
                <div className="card-body ">
                    <h2 className="card-title">{title}</h2>

                    <div className="flex justify-between ">
                        <button className="btn text-green-500"><FontAwesomeIcon icon={faDownload}/> {sortOfDownloads}M</button>
                        <button className="btn text-yellow-500 bg-yellow-50"><FontAwesomeIcon icon={faStar}/> {ratingAvg} </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AppCard
