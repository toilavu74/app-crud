import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Errors from "./Error";
import { toast } from "react-toastify";

const ProductEdit = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState({
    title: "",
    content: "",
    description: "",
    price: "",
    idCat: "",
  });
  const [oldImage, setOldImage] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/admin/product/" + params.id)
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          setInput({
            title: res.data.title,
            content: res.data.content,
            description: res.data.description,
            idCat: res.data.idCat,
            price: res.data.price,
          });
          setOldImage(res.data.image);
        }
      });
  }, []);

  const handleInput = (e) => {
    e.preventDefault();
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setInput((state) => ({ ...state, [nameInput]: valueInput }));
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
      errSubmit.content = "nhap content";
      flag = false;
    }
    if (!input.idCat) {
      errSubmit.idCat = "chon category";
      flag = false;
    }
    if (!input.price) {
      errSubmit.price = "nhap price";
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
      const data = {
        title: input.title,
        description: input.description,
        content: input.content,
        idCat: input.idCat,
        price: input.price,
      };
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("content", data.content);
      formData.append("price", data.price);
      formData.append("idCat", data.idCat);
      if (file.length > 0) {
        formData.append("image", file[0]);
      }

      axios
        .put(
          "http://localhost:3000/api/admin/product/edit/" + params.id,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        )
        .then((res) => {
          if (res.data.errors) {
            setErrors(res.data.errors);
          } else {
            toast.success("sua thanh cong");
            navigate("/admin/product/list");
          }
        })
        .catch((err) => {
          console.log(err);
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
              value={input.title}
            />
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control mb-3"
              name="price"
              placeholder="Price"
              type="text"
              value={input.price}
              onChange={handleInput}
            />
          </div>
          <div className="form-group mb-3">
            <select
              name="idCat"
              className="form-control"
              onChange={handleInput}
              value={input.idCat}
            >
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
              value={input.description}
            />
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control"
              name="content"
              placeholder="Content"
              type="text"
              onChange={handleInput}
              value={input.content}
            />
          </div>
          <div className="form-group mb-3">
            <input
              className="form-control"
              name="image"
              type="file"
              onChange={handleFile}
            />

            {image && <img src={image} width={120} />}

            {!image && oldImage && (
              <img
                src={`http://localhost:3000/upload/product/${oldImage}`}
                width={120}
              />
            )}
          </div>

          <div className="form-group mb-3">
            <button className="button btn btn-primary" type="submit">
              Edit
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
export default ProductEdit;
