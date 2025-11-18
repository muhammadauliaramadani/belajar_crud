const express = require("express");
const route = express.Router();
const { Category, Product } = require("../models");

route.get("/", async (req, res) => {
  try {
    const categories = await Category.findAll({
      include: [
        {
          model: Product,
          as: "products",
        },
      ],
    });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: "Gagal memuat categories" });
  }
});

route.get("/:id", async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id, {
      include: [
        {
          model: Product,
          as: "products",
        },
      ],
    });
    if (category) {
      res.json(category);
    } else {
      res.status(404).json({ error: "Category not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal memuat category" });
  }
});

route.post("/", async (req, res) => {
  try {
    const { title } = req.body;
    const newCategory = await Category.create({ title });
    res.json(newCategory);
  } catch (err) {
    res.status(500).json({ error: "Gagal membuat category" });
  }
});

route.put("/:id", async (req, res) => {
  try {
    const [updateCategory] = await Category.update(req.body, {
      where: { id: req.params.id },
    });
    if (updateCategory) {
      const uCategory = await Category.findByPk(req.params.id);
      res.json(uCategory);
    } else {
      res.status(404).json({ error: "Category not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal memperbarui category" });
  }
});

route.delete("/:id", async (req, res) => {
  try {
    const deleteCategory = await Category.destroy({
      where: { id: req.params.id },
    });
    if (deleteCategory) {
      res.json({ message: "Category deleted successfully" });
    } else {
      res.status(404).json({ error: "Category not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Gagal menghapus category" });
  }
});

module.exports = route;
