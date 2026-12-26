import React, { useState } from "react";
import { FiMenu, FiSearch, FiVideo, FiBell } from "react-icons/fi";
import { FaYoutube, FaMicrophone, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar({ onLogin, isLoggedIn }) {
  const navigate = useNavigate();

const [search, setSearch] = useState("");


  const handleSearch = () => {

    navigate("/search?q="+search);
    setSearch("");
  };


  return (
    <nav className="navbar">
      <div className="nav-left">
        <FiMenu className="icon menu-icon" />
        <div className="logo">
          <FaYoutube className="youtube-icon" onClick={() => navigate("/")} />
          <span>uouTube</span>
        </div>
      </div>

     <div className="nav-middle">
  <div className="search-box">

    <input
      type="text"
      placeholder="Search"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <button onClick={handleSearch} className="search-btn">
      <FiSearch />
    </button>

  </div>
</div>
      <div className="nav-right">
  <FiVideo className="icon" />
  <FiBell className="icon" />

  <button className="login-btn" onClick={onLogin}>
    <FaUserCircle className="profile-icon" />
    {isLoggedIn ? "" : "Login"}
  </button>
</div>
    </nav>
  );
}

export default Navbar;