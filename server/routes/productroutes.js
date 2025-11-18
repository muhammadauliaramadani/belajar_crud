const express = require("express");
const route = express.Router();
const { Product, Category } = require("../models");

route.get("/", async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [
        {
          model: Category,
          as: "category",
        },
      ],
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Gagal memuat products" });
  }
});

route.get("/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [
        {
          model: Category,
          as: "category",
        },
      ],
    });
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal memuat product" });
  }
});

route.post("/", async (req, res) => {
  try {
    const { name, price, stock, CategoryId } = req.body;
    const newProduct = await Product.create({ name, price, stock, CategoryId });
    res.json(newProduct);
  } catch (err) {
    res.status(500).json({ error: "Gagal membuat product" });
  }
});

route.put("/:id", async (req, res) => {
  try {
    const [updateProduct] = await Product.update(req.body, {
      where: { id: req.params.id },
    });
    if (updateProduct) {
      const uProduct = await Product.findByPk(req.params.id);
      res.json(uProduct);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal memperbarui product" });
  }
});

route.delete("/:id", async (req, res) => {
  try {
    const deleteProduct = await Product.destroy({
      where: { id: req.params.id },
    });
    if (deleteProduct) {
      res.json({ message: "Product deleted successfully" });
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal menghapus product" });
  }
});

module.exports = route;
