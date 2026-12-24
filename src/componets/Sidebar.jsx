import React from 'react';

import {
  MdHome,
  MdSubscriptions,
  MdVideoLibrary,
  MdHistory,
  MdWatchLater,
  MdThumbUp,
  MdWhatshot,
  MdMusicNote,
  MdMovie,
  MdSportsEsports,
} from 'react-icons/md';
import { useNavigate } from 'react-router-dom';


function Sidebar() {

const navigate=useNavigate()



  return (
    
    <aside className="sidebar">
      <div className="sidebar-section">
        <div className="sidebar-item active" onClick={() => navigate("/")}>
          <MdHome className="sidebar-icon" />
          <span className="sidebar-label">Home</span>
        </div>
        <div className="sidebar-item" onClick={() => navigate("/Subcribe")}>
          <MdSubscriptions className="sidebar-icon" />
          <span className="sidebar-label">Subscriptions</span>
        </div>
      </div>

      <hr className="sidebar-divider" />

      <div className="sidebar-section">
        <p className="sidebar-heading">You</p>
        
<div className="sidebar-item" onClick={() => navigate("/history")}>
  <MdHistory className="sidebar-icon" />
  <span className="sidebar-label">History</span>
</div>

        <div className="sidebar-item">
          <MdHistory className="sidebar-icon" />
          <span className="sidebar-label"  onClick={() => navigate("/history")}>History</span>
          
        </div>
        <div className="sidebar-item" onClick={()=>navigate("/WatchLater")}>
          <MdWatchLater className="sidebar-icon" />
          <span className="sidebar-label">Watch later</span>
        </div>
        <div className="sidebar-item" onClick={()=>navigate("/LikeVideo")}>
          <MdThumbUp className="sidebar-icon" />
          <span className="sidebar-label">Liked videos</span>
        </div>
      </div>

      <hr className="sidebar-divider" />

      <div className="sidebar-section">
        <p className="sidebar-heading">Explore</p>
        <div className="sidebar-item">
          <MdWhatshot className="sidebar-icon" />
          <span className="sidebar-label">Trending</span>
        </div>
        <div className="sidebar-item">
          <MdMusicNote className="sidebar-icon" />
          <span className="sidebar-label">Music</span>
        </div>
        <div className="sidebar-item">
          <MdMovie className="sidebar-icon" />
          <span className="sidebar-label">Movies</span>
        </div>
        <div className="sidebar-item">
          <MdSportsEsports className="sidebar-icon" />
          <span className="sidebar-label">Gaming</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;