import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return(<>
  
 <nav className="navbar navbar-expand-lg navbar-light bg-secondary">
    <div className="container-fluid">
      <Link className="navbar-brand" to="/"> <i className="fa-solid fa-car"></i> Maharashtra Tours</Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link className="nav-link active" aria-current="page" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/about">About</Link>
          </li>
          <li className="nav-item dropdown">
            <Link className="nav-link dropdown-toggle" to="/" id="navbarDropdown" role="button" data-bs-toggle="dropdown"
           aria-expanded="false">
              Destinations
            </Link>
            <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
              <li><Link className="dropdown-item" to="/mumbai">Mumbai</Link></li>
              <li><Link className="dropdown-item" to="/pune">Pune</Link></li>
              <li><Link className="dropdown-item" to="/solapur">Solapur</Link></li>
            </ul>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/contact">Contact</Link>
          </li>

        </ul>
        <form className="d-flex">
          <button className="btn btn-outline-dark"   data-bs-toggle="modal" data-bs-target="#exampleModal"
           type="button">Reach Us</button>
        </form>
      </div>
    </div>
  </nav>




  <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="exampleModalLabel">Hurry Up Limited Seats Available</h5>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div className="modal-body">
        <form>
  <div className="mb-3">
    <label for="exampleInputEmail1" className="form-label" >Email address</label>
    <input type="email" className="form-control" placeholder="Enter your email address" id="exampleInputEmail1" aria-describedby="emailHelp"/>
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3">
    <label for="name" className="form-label">Name</label>
    <input type="text" className="form-control" placeholder="Enter your name" id="name"/>
  </div>
  <div className="mb-3">
    <label for="message" className="form-label">Message</label>
    <textarea className="form-control"   placeholder="Enter your message" name="text" id="text"></textarea>
  </div>
</form>
      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" className="btn btn-primary">Submit</button>
      </div>
    </div>
  </div>
</div>
</>










  )
}

export default Navbar

