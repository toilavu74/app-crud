import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Product = () => {
  const [product, setProduct] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/client/product/list/")
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          //console.log(res.data);
          setProduct(res.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  const renderProduct = () => {
    if (product.length > 0) {
      return product.map((key, index) => {
        //const arrImg = key.image;
        const img = key.image;
        return (
          <div className="col-md-4 col-xs-12" key={index}>
            <div className="box-product">
              <div className="img">
                <img
                  src={"http://localhost:3000/upload/product/" + img}
                  alt="img"
                  width={200}
                />
              </div>
              <div className="content">
                <h3 className="text-center">
                  <Link to={"/product/detail/" + key.id}>{key.title}</Link>
                </h3>
                <p className="price">{key.price} $</p>
              </div>
            </div>
          </div>
        );
      });
    }
  };
  return (
    <div className="container">
      <form method="get" className="form-s">
        <input
          required
          name="search"
          id="search"
          placeholder="Search..."
          className="form-control"
        />
        <button type="submit" className="btn btn-small btn-primary">
          Search
        </button>
      </form>
      <div className="row">{renderProduct()}</div>
    </div>
  );
};
export default Product;
