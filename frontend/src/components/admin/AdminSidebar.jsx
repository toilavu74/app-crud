import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <>
      <div className="main-sidebar">
        <ul>
          <li className="">
            <Link to={"/admin/category/list"}>Category</Link>
          </li>
          <li className="">
            <Link to={"/admin/product/list"}>Product</Link>
          </li>
        </ul>
      </div>
    </>
  );
};
export default AdminSidebar;
