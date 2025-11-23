import NavBar from "../../widgets/NavBar/NavBar";
import SideBar from "../../widgets/SideBar/SideBar";
import React, { useState } from "react";
import "../Customers/customers.scss";
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import userData from "../../../data/UserData";
import { Button, Stack } from "@mui/material";

export default function Customers() {
  const [user, setUser] = useState(userData);
  const actionData = [{ view: "View", del: "Delete" }];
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
      renderCell: () => {
        return (
          <Stack direction="row" spacing={1}>
            {actionData.map((data, index) => (
              <div key={index} className="btns">
                <Button className="view">{data.view}</Button>
                <Button
                  onClick={() => handleDel(user.map((id) => id.id))}
                  className="delete"
                >
                  {data.del}
                </Button>
              </div>
            ))}
          </Stack>
        );
      },
    },
    /* {
      field: "fullName",
      headerName: "Full name",
      description: "This column has a value getter and is not sortable.",
      sortable: false,
      width: 160,
      valueGetter: (value, row) => `${row.user || ""} ${row.email || ""}`,
    }, */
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

  const paginationModel = { page: 0, pageSize: 7 };
  return (
    <main className="customers">
      <SideBar />
      <div className="customerContainer">
        <NavBar />
        <div className="customerHeading">
          <h2>Add new user</h2>

          <button className="btn">Add New</button>
        </div>
        <div className="table">
          <Paper sx={{ height: 400, width: "100%" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              initialState={{ pagination: { paginationModel } }}
              pageSizeOptions={[5, 10]}
              checkboxSelection
              sx={{ border: 0 }}
            />
          </Paper>
        </div>
      </div>
    </main>
  );
}
