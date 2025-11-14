import React from 'react'

const Caurosel = () => {
  return (
    <div id="carouselExampleSlidesOnly" className="carousel slide" data-bs-ride="carousel">
    <div className="carousel-inner">
      <div className="carousel-item active">
        <img src="https://www.andbeyond.com/wp-content/uploads/sites/5/Chhatrapati-Shivaji-Terminus-railway-station-mumbai.jpg" className="d-block w-100" height="500" alt="Mumbai"/>
      </div>
      <div className="carousel-item">
        <img src="https://www.baps.org/Data/Sites/1/Media/ModuleRotatorImages/baps_pune_worldwide.jpg" className="d-block w-100" height="500" alt="Pune"/>
      </div>
      <div className="carousel-item">
        <img src="https://i.ytimg.com/vi/QOXxk7FjlG4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCCb1Jmzd_vS3f-fNzbU7Uh1JtWWg " className="d-block w-100" height="500" alt="Solapur"/>
      </div>
    </div>
  </div>
  )
}

export default Caurosel
