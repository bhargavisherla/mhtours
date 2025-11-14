import { BrowserRouter as Router,Routes,Route} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "bootstrap-icons/font/bootstrap-icons.css"
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home"
import About from "./pages/About";
import Contact from "./pages/Contact";
import Mumbai from "./pages/Mumbai";
import Pune from "./pages/Pune";
import Solapur from "./pages/Solapur";


function App() {
  return (
  <Router>
      <Navbar/>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/> 
      <Route path="/mumbai" element={<Mumbai/>}/>
      <Route path="/pune" element={<Pune/>}/>
      <Route path="/solapur" element={<Solapur/>}/>

      </Routes>
      <Footer/>
  </Router>    
    
  
  );
}

export default App;
