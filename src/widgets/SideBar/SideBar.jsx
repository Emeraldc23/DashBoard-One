import "../SideBar/sidebar.scss";
import sideBar from "../../../data/data";
import { Link } from "react-router-dom";

export default function SideBar() {
  return (
    <main className="sideBar">
      <div className="top">
        <Link to="/" style={{ textDecoration: "none" }}>
          {" "}
          <span className="logo">Emerald Tech</span>
        </Link>
      </div>
      <hr />
      <div className="bottom">
        <ul>
          {sideBar.map((index) => (
            <div key={index.title}>
              <p className="title">{index.title}</p>

              {index.iconDetails.map((icons) => {
                const Icon = icons.icon;
                return (
                  <div key={icons.iconText}>
                    <Link
                      to={
                        icons.iconText === "Dashboard"
                          ? "/"
                          : `/${icons.iconText.toLowerCase()}`
                      }
                      className="link"
                    >
                      <li>
                        <Icon className="icon" />
                        <span>{icons.iconText}</span>
                      </li>
                    </Link>
                  </div>
                );
              })}
            </div>
          ))}
        </ul>
      </div>
    </main>
  );
}
