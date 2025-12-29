import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
const ProductList = () => {
  const [product, setProduct] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3000/api/admin/product/list").then((res) => {
      if (res.data.errors) {
        console.log(res.data.errors);
      } else {
        setProduct(res.data);
      }
    });
  }, []);
  const deleteProduct = (id) => {
    axios
      .delete("http://localhost:3000/api/admin/product/delete/" + id)
      .then((res) => {
        if (res.data.errors) {
          toast.error("xoa that bai");
        } else {
          toast.success("xoa thanh cong");
          setProduct((prev) => prev.filter((item) => item.id !== id));
        }
      });
  };
  const renderProduct = () => {
    if (product.length > 0) {
      return product.map((item, index) => {
        const url = "http://localhost:3000/upload/product/";
        return (
          <tr key={index}>
            <td>
              <img src={url + item.image} width={120} />
            </td>
            <td>{item.title}</td>
            <td>{item.price}</td>
            <td>{item.description}</td>
            <td>
              <Link
                to={"/admin/product/edit/" + item.id}
                className="btn btn-primary btn-sm"
              >
                Edit
              </Link>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteProduct(item.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        );
      });
    }
  };
  return (
    <>
      <div className="container">
        <table className="table table-responsive">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>{renderProduct()}</tbody>
        </table>
        <div className="add">
          <Link to={"/admin/product/add"} className="btn btn-primary">
            Add new
          </Link>
        </div>
      </div>
    </>
  );
};
export default ProductList;
