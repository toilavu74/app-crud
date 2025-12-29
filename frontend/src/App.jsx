import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";

// layouts
import AdminLayout from "./layouts/AdminLayout";
import ClientLayout from "./layouts/ClientLayout";

// client pages
import Home from "./pages/client/Home";

// admin pages
import CategoryCreate from "./pages/admin/category/CategoryCreate";
import AdminDashboard from "./components/admin/AdminDashboar";
import CategoryList from "./pages/admin/category/CategoryList";
import CategoryEdit from "./pages/admin/category/CategoryEdit";
import ProductList from "./pages/admin/product/ProductList";
import ProductCreate from "./pages/admin/product/ProductCreate";
import ProductEdit from "./pages/admin/product/ProductEdit";
import Product from "./pages/client/Product";

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        {/* CLIENT */}
        <Route element={<ClientLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
        </Route>

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="category/add" element={<CategoryCreate />} />
          <Route path="category/list" element={<CategoryList />} />
          <Route path="category/edit/:id" element={<CategoryEdit />} />

          <Route path="product/list" element={<ProductList />} />
          <Route path="product/add" element={<ProductCreate />} />
          <Route path="product/edit/:id" element={<ProductEdit />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
