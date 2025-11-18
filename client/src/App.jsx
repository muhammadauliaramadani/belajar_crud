import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import CategoryPages from "../pages/categoryPage";
import ProductPage from "../pages/ProductPage";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            React CRUD
          </Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/category">
              Category
            </Link>
            <Link className="nav-link" to="/product">
              Product
            </Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <div className="container py-5 text-center">
              <h1>Selamat Datang di React CRUD</h1>
              <p className="lead">
                Atur data dengan mudah dan menarikkan aplikasi yang lebih baik
              </p>
            </div>
          }
        />
        <Route path="/category" element={<CategoryPages />} />
        <Route path="/product" element={<ProductPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
