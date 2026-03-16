import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import  Portfolio  from "./component/pages/portfolio/Portfolio";
import Service from "./component/pages/service/Service";
import Contact from "./component/pages/contact/Contact";
import About from "./component/pages/about/about";
import Layout from "./component/layout/Layout";
import Home from "./component/pages/home/Home";
import Login from "./component/pages/login/Login";
import  Signup  from "./component/signUp/Signup";
function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
      
          <Route path="/about" element={<About />} />
           <Route path="/service" element={<Service />} />
           <Route path="/portfolio" element={<Portfolio/>}/>
            <Route path="/contact" element={<Contact/>}/>
    
          </Route>
              <Route path="/login" element={<Login/>}/>
               <Route path="/signup" element={<Signup/>}/>

        </Routes>
      </Router>
    </>
  );
}

export default App;
