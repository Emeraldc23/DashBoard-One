import NavBar from "../../widgets/NavBar/NavBar";
import SideBar from "../../widgets/SideBar/SideBar";
import React, { useState } from "react";
import "../Customers/customers.scss";
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import userData from "../../../data/UserData";
import { Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Customers() {
  const [user, setUser] = useState(userData);
  const navigate = useNavigate();
  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "user",
      headerName: "User",
      width: 220,

      renderCell: (params) => {
        return (
          <div className="userData">
            <img src={params.row.img} alt="" className="userImage" />
            <p>{params.row.userName}</p>
          </div>
        );
      },
    },
    { field: "email", headerName: "Email", width: 250 },
    {
      field: "age",
      headerName: "Age",
      type: "number",
      width: 120,
    },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params) => {
        return (
          <span className={`Status ${params.row.status}`}>
            {params.row.status}
          </span>
        );
      },
    },
    {
      field: "action",
      headerName: "Action",
      width: 180,
      renderCell: (params) => {
        const user = userData.find((u) => u.id === params.row.id);

        if (!user) return null;

        return user.actionData.map((data, index) => (
          <div key={index} className="btns">
            <Button
              className="view"
              onClick={() => navigate(`/customers/${params.row.id}`)}
            >
              {data.view}
            </Button>

            <Button className="delete" onClick={() => handleDel(params.row.id)}>
              {data.del}
            </Button>
          </div>
        ));
      },
    },
  ];

  function handleDel(id) {
    const newData = user.filter((item) => item.id !== id);
    setUser(newData);
  }
  const rows = user.map((data, id) => ({
    id: data.id,
    userName: data.userName,
    img: data.img,
    email: data.email,
    age: data.age,
    status: data.status,
  }));

  const paginationModel = { page: 0, pageSize: 10 };
  return (
    <main className="customers">
      <SideBar />
      <div className="customerContainer">
        <NavBar />
        <div className="customerHeading">
          <h2>Add new user</h2>

          <Link to="/customers/:customerId/new" className="btn">
            {" "}
            Add New
          </Link>
        </div>
        <div className="table">
          <Paper sx={{ height: 600, width: "100%" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              initialState={{ pagination: { paginationModel } }}
              pageSizeOptions={[10, 20]}
              checkboxSelection
              sx={{ border: 0 }}
              className="mainTable"
            />
          </Paper>
        </div>
      </div>
    </main>
  );
}
