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

import { useState } from "react";
import { useParams } from "react-router-dom";
import userData from "../../../data/UserData";

const SinglePage = () => {
  const [viewPage, setViewPage] = useState(userData);

  const { customerId, productId } = useParams();

  const loadNewData = customerId
    ? userData.find((data) => data.id === parseInt(customerId))
    : productId
    ? userData.find((data) => data.id === parseInt(productId))
    : null;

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

  function LoadPageById(id) {
    viewPage.map((loadSingleData) => {
      if (loadSingleData.id === id) {
        return loadSingleData;
      }
    });
  }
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
                <img src={loadNewData.img} alt="" className="itemImage" />
              </div>

              <div className="details" key={loadNewData.id}>
                <h2 className="itemTitle">{loadNewData.userName}</h2>
                <div className="detailItem">
                  <p className="itemKey">
                    <span>Email:</span>
                    {loadNewData.email}
                  </p>
                  <p className="itemValue">
                    <span>Phone:</span>
                    {loadNewData.phone}
                  </p>
                  <p className="itemValue">
                    <span>Address:</span>
                    {loadNewData.address}
                  </p>
                  <p className="itemValue">
                    <span>Country:</span>
                    {loadNewData.country}
                  </p>
                </div>
              </div>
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
