import React from 'react'

const HomeCards = ()=> {
  return <div className="container">
   <div className="row">
        <h1 className="text-center mt-2 mb-5">
      Our Tour Packages
    </h1>
      <div className="col-md-4">
        <div className="card" width="18">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Nagarkhana%2C_Raigad_Fort%2C_India.jpg/1200px-Nagarkhana%2C_Raigad_Fort%2C_India.jpg" className="card-img-top" alt="Raigad"/>       <div className="card-body">
            <h5 className="card-title">Raigad</h5>
            <p className="card-text">Raigad Fort in Maharashtra, once called Rairi, became the Maratha Empire’s capital after Shivaji Maharaj captured and rebuilt it in 1656. Site of his 1674 coronation, the fort later changed hands between  “Gibral East.”

            </p>
            <button type="button" className="btn btn-primary"data-bs-toggle="modal" data-bs-target="#exampleModal">Book Now</button>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card" width="18">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhoxRzRKBDIZO5dXtgQOAfFtDpIDJ0DhplaQ&s
          " className="card-img-top" alt="Kolhapur"/>
          <div className="card-body">
            <h5 className="card-title">Kolhapur</h5>
            <p className="card-text">Kolhapur is one of the most significant cities in South Mahas been a hub of historical, religious, and cultural activities for centuries. It is famous for its unique food culture, including its signature Kolhapuri cuisine. 

            </p>
            <button type="button" className="btn btn-primary"data-bs-toggle="modal" data-bs-target="#exampleModal">Book Now</button>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card" width="18">
          <img src="https://live.staticflickr.com/65535/49440368066_859cda45bd_b.jpg" className="card-img-top" alt="Akkalkot"/>
          <div className="card-body">
            <h5 className="card-title">Akkalkot</h5>
            <p className="card-text">Akkalkot is a holy pilgrimage town in Maharashtra's Solapur district, primarily known for the spiritual legacy of Shri Swami Samarth Maharaj, an Indian saint believed to be a reincarnation of Lord Dattatreya. The town
                        </p>
            <button type="button" className="btn btn-primary"data-bs-toggle="modal" data-bs-target="#exampleModal">Book Now</button>
          </div>
        </div>
      </div>
    </div>
    </div>
  
}

export default HomeCards
