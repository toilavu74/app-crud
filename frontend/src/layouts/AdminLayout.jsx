import AdminFooter from "../components/admin/AdminFooter";
import AdminHeader from "../components/admin/AdminHeader";
import AdminSidebar from "../components/admin/AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <div className="main-header text-center">
        <AdminHeader />
      </div>
      <div className="main-wrapper">
        <div className="container">
          <div className="row">
            <div className="col-md-4 col-xs-12">
              <AdminSidebar />
            </div>
            <div className="col-md-8 col-xs-12">
              <div className="main-content">
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="main-footer">
        <AdminFooter />
      </div>
    </div>
  );
};

export default AdminLayout;
