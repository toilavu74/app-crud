import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Errors from "./Error";
import { toast } from "react-toastify";

const CategoryEdit = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState({
    name: "",
    description: "",
  });
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/admin/category/" + params.id)
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          setInput({
            name: res.data.name,
            description: res.data.description,
          });
        }
      });
  }, []);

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
    if (!input.name) {
      errSubmit.name = "nhap name";
      flag = false;
    }
    if (!input.description) {
      errSubmit.description = "nhap description";
      flag = false;
    }

    if (!flag) {
      setErrors(errSubmit);
    } else {
      setErrors({});
      //console.log(inputs);
      const data = {
        name: input.name,
        description: input.description,
      };
      axios
        .put("http://localhost:3000/api/admin/category/edit/" + params.id, data)
        .then((res) => {
          if (res.data.errors) {
            setErrors(res.data.errors);
          } else {
            toast.success("sua thanh cong");
            navigate("/admin/category/list");
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };
  return (
    <>
      <h3>Edit Category</h3>
      <form method="post" onSubmit={handleSubmit}>
        <Errors errors={errors} />
        <div className="form-group">
          <label>Name</label>
          <input
            name="name"
            type="text"
            className="form-control"
            placeholder="Name"
            value={input.name}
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
            value={input.description}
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
export default CategoryEdit;
