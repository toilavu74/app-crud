import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className="header">
        <div className="menu">
          <ul className="text-center">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/product">Product</Link>
            </li>
            <li>
              <Link to="/admin/dashboard">Admin</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};
export default Header;
