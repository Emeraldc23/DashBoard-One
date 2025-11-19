import "../SideBar/sidebar.scss";
import sideBar from "../../../data/data";

export default function SideBar() {
  return (
    <main className="sideBar">
      <div className="top">
        <span className="logo">Emerald Tech</span>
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
                    <li>
                      <Icon className="icon" />
                      <span>{icons.iconText}</span>
                    </li>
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
