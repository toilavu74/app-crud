import { useState } from "react";
import Errors from "./Error";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CategoryCreate = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState({
    name: "",
    description: "",
  });
  const handleInput = (e) => {
    e.preventDefault();
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setInput((state) => ({ ...state, [nameInput]: valueInput }));
  };
  const [errors, setErrors] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const errSubmit = {};
    let flag = true;
    if (input.name == "") {
      errSubmit.name = "nhap name";
      flag = false;
    }
    if (input.description == "") {
      errSubmit.description = "nhap description";
      flag = false;
    }
    if (!flag) {
      setErrors(errSubmit);
    } else {
      setErrors({});
      const data = {
        name: input.name,
        description: input.description,
      };
      const formData = new FormData();
      formData.append("name", input.name);
      formData.append("description", input.description);
      axios
        .post("http://localhost:3000/api/admin/category/add", data)
        .then(() => {
          toast.success("them thanh cong");
          navigate("/admin/category/list");
        })
        .catch((err) => {
          console.error(err);
          if (err.response) {
            toast.error(err.response.data?.message || "them that bai");
          } else {
            toast.error("Ko the ket noi den server");
          }
        });
    }
  };
  return (
    <>
      <h3>Add Category</h3>
      <form method="post" onSubmit={handleSubmit}>
        <Errors errors={errors} />
        <div className="form-group">
          <label>Name</label>
          <input
            name="name"
            type="text"
            className="form-control"
            placeholder="Name"
            onChange={handleInput}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <input
            name="description"
            type="text"
            className="form-control"
            placeholder="Description"
            onChange={handleInput}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </>
  );
};
export default CategoryCreate;
