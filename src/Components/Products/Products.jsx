import NavBar from "../../widgets/NavBar/NavBar";
import SideBar from "../../widgets/SideBar/SideBar";
import "../Products/products.scss";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import products from "../../../data/products";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();
  return (
    <div className="products">
      <SideBar />
      <div className="prodPage">
        <NavBar />
        <div className="prodItem">
          <div className="prodHeading">
            <h2>Add New Product</h2>
            <a
              onClick={() => navigate("/products/:productId/new")}
              className="btn"
            >
              Add New
            </a>
          </div>
          <div className="table">
            <TableContainer component={Paper}>
              <Table
                sx={{ minWidth: 650 }}
                aria-label="simple table"
                className="table"
              >
                <TableHead>
                  <TableRow className="tableRow">
                    <TableCell className="tableCell">Part Number</TableCell>
                    <TableCell className="tableCell">Product</TableCell>
                    <TableCell className="tableCell">Brands</TableCell>
                    <TableCell className="tableCell">Price</TableCell>
                    <TableCell className="tableCell">Stock</TableCell>
                    <TableCell className="tableCell">Add to cart</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody className="tbody">
                  {products.map((prod) => (
                    <TableRow key={prod.id} className="tRow">
                      <TableCell className="tableCell">{prod.sku}</TableCell>
                      <TableCell className="tableCell">
                        <div className="products prods">
                          <img
                            src={prod.image}
                            alt=""
                            width={50}
                            height={50}
                            className="prodImage"
                          />
                          <span>{prod.title}</span>
                        </div>
                      </TableCell>
                      <TableCell className="tableCell">{prod.brand}</TableCell>
                      <TableCell className="tableCell">{`$${prod.price}`}</TableCell>
                      <TableCell className="tableCell">
                        {prod.availabilityStatus}
                      </TableCell>
                      <TableCell className="tableCell">
                        <span className={` Status ${prod["Add to cart"]}`}>
                          {prod["Add to cart"]}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
