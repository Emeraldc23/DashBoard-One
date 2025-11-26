import Transaction from "../../utils/transaction/Transaction";
import NavBar from "../../widgets/NavBar/NavBar";
import SideBar from "../../widgets/SideBar/SideBar";
import "../SinglePage/singlepage.scss";
import {
  BarChart,
  Legend,
  XAxis,
  YAxis,
  CartesianGrid,
  Rectangle,
  Tooltip,
  Bar,
} from "recharts";
import userData from "../../../data/UserData";
import { useState } from "react";

const SinglePage = () => {
  const [viewPage, setViewPage] = useState(false);

  const data = [
    {
      name: "January",
      uv: 4000,
      pv: 2400,
      amt: 2400,
    },
    {
      name: "February",
      uv: 3000,
      pv: 1398,
      amt: 2210,
    },
    {
      name: "March",
      uv: 2000,
      pv: 9800,
      amt: 2290,
    },
    {
      name: "April",
      uv: 2780,
      pv: 3908,
      amt: 2000,
    },
    {
      name: "May",
      uv: 1890,
      pv: 4800,
      amt: 2181,
    },
    {
      name: "June",
      uv: 2390,
      pv: 3800,
      amt: 2500,
    },
  ];
  return (
    <div className="singlePageContainer">
      <SideBar />
      <div className="singlePage">
        <NavBar />
        <div className="userDetails">
          <div className="userInfo">
            <div className="infoHeader">
              <h3 className="title">Information</h3>
              <div className="editButton">Edit</div>
            </div>

            <div className="userItem">
              <div className="userImage">
                <img
                  src="https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
                  alt=""
                  className="itemImage"
                />
              </div>

              {userData.map((user) => {
                return (
                  <div className="details" key={user.id}>
                    <h2 className="itemTitle">{user.userName}</h2>
                    <div className="detailItem">
                      <p className="itemKey">
                        <span>Email:</span>
                        {user.email}
                      </p>
                      <p className="itemValue">
                        <span>Phone:</span>
                        {user.phone}
                      </p>
                      <p className="itemValue">
                        <span>Address:</span>
                        {user.address}
                      </p>
                      <p className="itemValue">
                        <span>Country:</span>
                        {user.country}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="userSpending">
            <h2>Users Spending (Last 6 Months)</h2>
            <BarChart
              style={{
                width: "100%",
                maxWidth: "700px",
                maxHeight: "30vh",
                aspectRatio: 1.2,
              }}
              responsive
              data={data}
              margin={{
                top: 5,
                right: 0,
                left: 0,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis width="auto" />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="pv"
                fill="#8884d8"
                activeBar={<Rectangle fill="green" stroke="blue" />}
              />
              <Bar
                dataKey="uv"
                fill="#82ca9d"
                activeBar={<Rectangle fill="gold" stroke="purple" />}
              />
            </BarChart>
          </div>
        </div>
        <div className="usertransactions">
          <h2>Last Tansactions</h2>
          <Transaction />
        </div>
      </div>
    </div>
  );
};

export default SinglePage;
