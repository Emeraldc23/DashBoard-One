import NavBar from "../../widgets/NavBar/NavBar";
import SideBar from "../../widgets/SideBar/SideBar";
import "../NewPage/newpage.scss";
import profile from "../../assets/projectPic/dp.png";
import { useState } from "react";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
const NewPage = () => {
  const [pics, setPics] = useState(null);

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setPics(URL.createObjectURL(file));
  }
  function handleSubmit(e) {
    e.preventDefault();
    // Handle form submission logic here
  }
  return (
    <div className="newUser">
      <SideBar />
      <div className="userContent">
        <NavBar />
        <div className="newUserDetails">
          ;
          <div className="newUserHeading">
            <h2>Add New User</h2>
          </div>
          <div className="newUserInfo">
            <div className="newUserImageContainer">
              {pics && <img src={pics} alt="" className="newUserImg" />}
              {!pics && <img src={profile} alt="" className="newUserImg" />}
            </div>

            <form action="" className="userForm" onSubmit={() => handleSubmit}>
              <div className="middle">
                <div className="top">
                  <label htmlFor="file">
                    Image: <FileUploadOutlinedIcon className="icon" />
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    id="file"
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                  />
                </div>
                <label htmlFor="">Name and Surname</label>
                <input type="text" placeholder="Martins Chukwudi" />
                <label htmlFor="">Phone</label>
                <input type="phone" placeholder="+234 090...." />
                <label htmlFor="">Address </label>
                <input type="text" placeholder="No 1 Chime Avenue" />
              </div>
              <div className="end">
                <label htmlFor="">Useraname</label>
                <input type="text" placeholder="EmeraldC16" />
                <label htmlFor="">Email</label>
                <input type="email" placeholder="martins@gmail.com" />
                <label htmlFor="">Password</label>
                <input type="password" placeholder="Enter your password" />
                <label htmlFor="">Country</label>
                <input type="text" placeholder="Nigeria" />
              </div>
              <div className="btnContainer">
                <button className="btn addUserButton">Create</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewPage;
