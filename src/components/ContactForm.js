import React from 'react'

const ContactForm = () => {
  return (
    <div className="container">

    <h1 className="text-center mt-2 mb-5">
    Contact
    </h1>
    <div className="row">
        <div className="col-md-6">
            <img src="https://media.istockphoto.com/id/185320919/photo/contact-us.jpg?s=612x612&w=is&k=20&c=vlvr7LX--ux2nadP-04NJ8Kxd0vgCKo31gsPMDEkM-4=

            " alt="Maharashtra" height="500"/>
        </div>

        <div className="col-md-6">  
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
          <button type="button" className="btn btn-primary">Submit</button>

</form>

            
        </div>
    </div>
   
  
  </div>

  )
}

export default ContactForm
