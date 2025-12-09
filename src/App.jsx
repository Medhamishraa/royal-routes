import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/login/Login';
import Landing from './pages/landing/Landing';
import Plan from './pages/plan/Plan';
import About from './pages/about/About';
import Contact from './pages/contact/Contact';
import Blogs from './pages/blogs/Blogs';
import Events from './pages/events/Events';
import Host from './pages/host/Host';
import Details from './pages/details/Details'; 

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/events" element={<Events />} />
        <Route path="/host" element={<Host />} />
        <Route path="/details/:id" element={<Details />} /> {/* ✅ NEW */}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
