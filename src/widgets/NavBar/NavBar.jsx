import { useState, useEffect } from "react";
import "../NavBar/navbar.scss";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import Switch from "@mui/material/Switch";
import FullscreenOutlinedIcon from "@mui/icons-material/FullscreenOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import ListOutlinedIcon from "@mui/icons-material/ListOutlined";
import profilepics from "../../assets/projectPic/profile_pics.jpg";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

const NavBar = ({ setDarkMode, darkMode }) => {
  const [search, setSearch] = useState("");

  return (
    <main className="navigation">
      <nav className="navBar">
        <div className="searchTag">
          <input
            type="search"
            placeholder="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <SearchOutlinedIcon />
        </div>
        <div className="navbarIcons">
          <ul>
            <li>
              <LanguageOutlinedIcon className="icon" />
              <span>English</span>
            </li>
            <li>
              <Switch
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                style={{
                  color: "rgb(10, 63, 10)",
                }}
                className="icon"
                /* icon={<LightModeIcon />}
                checkedIcon={<DarkModeIcon />} */
              />
              <span>Theme</span>
            </li>
            <li>
              <FullscreenOutlinedIcon className="icon" />
            </li>
            <li>
              <NotificationsActiveOutlinedIcon className="icon count" />
              <div className="counter">3</div>
            </li>
            <li>
              <ChatBubbleOutlineOutlinedIcon className="icon count" />
              <div className="counter">5</div>
            </li>
            <li>
              <ListOutlinedIcon className="icon" />
            </li>
            <li>
              <div className="imageContainer">
                <img src={profilepics} alt="" />
              </div>
            </li>
          </ul>
        </div>
      </nav>
    </main>
  );
};

export default NavBar;
