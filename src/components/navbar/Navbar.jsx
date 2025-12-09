import React from 'react';
import './Navbar.css';
import logo from "../../assets/logob.png";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { TfiWrite } from "react-icons/tfi";
import { MdOutlineModeOfTravel, MdEventNote } from "react-icons/md";
import { LiaInfoSolid } from "react-icons/lia";
import { RiContactsBookFill } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import { BiSolidPlaneAlt } from "react-icons/bi";
import { useDispatch } from 'react-redux';
import { logoutuser } from '../../redux/userSlice';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const username = "Medha";
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutuser());
    navigate('/');  
  };
  return (
    <div className="navbar">
      <div className="navbar-left">
        <div className="logo">
          <Link to="/">
            <img className="img" src={logo} alt="Logo" />
          </Link>
        </div>
      </div>

      <div className="navbar-center">
        <Link to="/landing" className="nav-link selector-link">
          <FaHome className="nav-icons" />
          <span>Home</span>
        </Link>

        <Link to="/plan" className="nav-link">
          <BiSolidPlaneAlt className="nav-icons" />
          <span>Plan</span>
        </Link>

        <Link to="/events" className="nav-link">
          <MdEventNote className="nav-icons" />
          <span>Events</span>
        </Link>

        <Link to="/blogs" className="nav-link">
          <TfiWrite className="nav-icons" />
          <span>Blogs</span>
        </Link>

        <Link to="/host" className="nav-link">
          <MdOutlineModeOfTravel className="nav-icons" />
          <span>Host</span>
        </Link>

        <Link to="/about" className="nav-link">
          <LiaInfoSolid className="nav-icons" />
          <span>About</span>
        </Link>

        <Link to="/contact" className="nav-link">
          <RiContactsBookFill className="nav-icons" />
          <span>Contact</span>
        </Link>
      </div>

      <div className="navbar-right">
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search Destination"
          />
          <div className="search-icon-wrapper">
            <CiSearch className="search-icon" />
            <div className="rotating-border"></div>
          </div>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;
