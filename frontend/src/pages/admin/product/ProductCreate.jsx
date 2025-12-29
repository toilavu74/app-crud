import { useState, useEffect } from "react";
import Errors from "./Error";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ProductCreate = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState({
    title: "",
    description: "",
    content: "",
    price: "",
    idCat: "",
  });
  const handleInput = (e) => {
    e.preventDefault();
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setInput((state) => ({ ...state, [nameInput]: valueInput }));
  };
  const [cat, setCat] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/admin/category/list/")
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          setCat(res.data);
          //console.log(res.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  const renderCat = () => {
    if (cat.length > 0) {
      return cat.map((key, index) => {
        return (
          <option key={index} value={key.id}>
            {key.name}
          </option>
        );
      });
    }
  };
  const [image, setImage] = useState("");
  const [file, setFile] = useState("");
  const handleFile = (e) => {
    const files = e.target.files;
    let reader = new FileReader();
    reader.onload = (e) => {
      setFile(files);
      setImage(e.target.result);
    };
    reader.readAsDataURL(files[0]);
  };
  const [errors, setErrors] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const errSubmit = {};
    let flag = true;
    if (!input.title) {
      errSubmit.title = "Nhap title";
      flag = false;
    }
    if (!input.description) {
      errSubmit.description = "Nhap description";
      flag = false;
    }
    if (!input.content) {
      errSubmit.content = "Nhap content";
      flag = false;
    }
    if (!input.price) {
      errSubmit.price = "Nhap price";
      flag = false;
    }
    if (!input.idCat) {
      errSubmit.idCat = "chon category";
      flag = false;
    }
    if (file.length > 0) {
      let getSize = file[0]["size"];
      if (getSize > 1024 * 1024) {
        errSubmit.image = "Kich thuoc file qua lon";
        flag = false;
      }
      const arrDuoiFile = ["png", "jpg", "jpeg", "PNG", "JPG"];
      //console.log(arrDuoiFile);
      let getName = file[0]["name"];
      const parts = getName.split(".");
      //console.log(getName);
      const extension = parts[parts.length - 1];
      //console.log(extension);
      if (!arrDuoiFile.includes(extension)) {
        errSubmit.image = "Ten file ko hop le";
        flag = false;
      }
    }
    if (!flag) {
      setErrors(errSubmit);
    } else {
      setErrors({});
      //console.log(inputs);
      const formData = new FormData();
      formData.append("title", input.title);
      formData.append("description", input.description);
      formData.append("content", input.content);
      formData.append("idCat", input.idCat);
      formData.append("price", input.price);
      formData.append("image", file[0]);
      axios
        .post("http://localhost:3000/api/admin/product/add/", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => {
          if (res.data.errors) {
            setErrors(res.data.errors);
          } else {
            toast.success("them thanh cong");
            //console.log(res);
            navigate("/admin/product/list");
          }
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
      <div className="container">
        <Errors errors={errors} />
        <form
          method="post"
          encType="multipart/form-data"
          onSubmit={handleSubmit}
        >
          <div className="form-group mb-3">
            <input
              className="form-control mb-3"
              name="title"
              placeholder="Title"
              type="text"
              onChange={handleInput}
            />
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control mb-3"
              name="price"
              placeholder="Price"
              type="text"
              onChange={handleInput}
            />
          </div>
          <div className="form-group mb-3">
            <select
              name="idCat"
              className="form-control"
              onChange={handleInput}
            >
              <option>Chon danh muc</option>
              {renderCat()}
            </select>
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control"
              name="description"
              placeholder="Description"
              type="text"
              onChange={handleInput}
            />
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control"
              name="content"
              placeholder="Content"
              type="text"
              onChange={handleInput}
            />
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control"
              name="image"
              type="file"
              onChange={handleFile}
            />
            {image && <img alt="Image preview" src={image} width={120} />}
          </div>
          <div className="form-group mb-3">
            <button className="button btn btn-primary" type="submit">
              Add
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
export default ProductCreate;
