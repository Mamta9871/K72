import React from 'react'

const Video = () => {
  return (
    <div className='w-full h-full'>
        <video className='h-full w-full object-cover' autoPlay loop muted src="https://videos.pexels.com/video-files/3254013/3254013-uhd_2560_1440_25fps.mp4"></video>
    </div>
  )
}

export default Video