import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
const CategoryList = () => {
  const [cat, setCat] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3000/api/admin/category/list").then((res) => {
      if (res.data.errors) {
        console.log(res.data.errors);
      } else {
        setCat(res.data);
      }
    });
  }, []);
  const deleteCat = (id) => {
    axios
      .delete("http://localhost:3000/api/admin/category/delete/" + id)
      .then((res) => {
        if (res.data.errors) {
          toast.error("xoa that bai");
        } else {
          toast.success("xoa thanh cong");
          setCat((prev) => prev.filter((item) => item.id !== id));
        }
      });
  };
  const renderCat = () => {
    if (cat.length > 0) {
      return cat.map((item, index) => {
        return (
          <tr key={index}>
            <td>{item.name}</td>
            <td>{item.description}</td>
            <td>
              <Link
                to={"/admin/category/edit/" + item.id}
                className="btn btn-primary btn-sm"
              >
                Edit
              </Link>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteCat(item.id)}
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
              <th>Name</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>{renderCat()}</tbody>
        </table>
        <div className="add">
          <Link to={"/admin/category/add"} className="btn btn-primary">
            Add new
          </Link>
        </div>
      </div>
    </>
  );
};
export default CategoryList;
