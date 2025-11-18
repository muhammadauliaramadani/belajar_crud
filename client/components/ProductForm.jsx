import { useState, useEffect } from "react";
import { createProduct, updateProduct, getCategories } from "../service/api";

const ProductForm = ({ product, onSuccess }) => {
  const [form, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    categoryId: "",
  });

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();

    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        stock: product.stock,
        categoryId: product.CategoryId,
      });
    }
  }, [product]);

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name: form.name,
      price: parseInt(form.price),
      stock: parseInt(form.stock),
      CategoryId: parseInt(form.categoryId),
    };

    try {
      if (product) {
        await updateProduct(product.id, data);
      } else {
        await createProduct(data);
      }
      setFormData({
        name: "",
        price: "",
        stock: "",
        categoryId: "",
      });

      onSuccess();
    } catch (error) {
      alert("Gagal menyimpan data");
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">{product ? "Edit" : "Tambah"} Produk</h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Price</label>
            <input
              type="number"
              name="price"
              className="form-control"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Stock</label>
            <input
              type="number"
              name="stock"
              className="form-control"
              value={form.stock}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Category</label>
            <select
              name="categoryId"
              className="form-control"
              value={form.categoryId}
              onChange={handleChange}
              required
            >
              <option value="">Pilih Kategori</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.title}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Simpan
          </button>

          {product && (
            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={() => {
                setFormData({
                  name: "",
                  price: "",
                  stock: "",
                  categoryId: "",
                });
                onSuccess();
              }}
            >
              Batal
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
