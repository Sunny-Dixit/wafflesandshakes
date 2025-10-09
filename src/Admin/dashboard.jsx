import React, { useState, useEffect } from "react";
import api from "../api/publicapi"; // import the common Axios instance

const Dashboard = () => {
  const [page, setPage] = useState("categories");

  // Categories
  const [categories, setCategories] = useState([]);
  const [catName, setCatName] = useState("");
  const [editingCat, setEditingCat] = useState(null);

  // Menu Items
  const [menuItems, setMenuItems] = useState([]);
  const [menuName, setMenuName] = useState("");
  const [menuPrice, setMenuPrice] = useState("");
  const [menuDesc, setMenuDesc] = useState("");
  const [menuIngredients, setMenuIngredients] = useState("");
  const [menuCategoryId, setMenuCategoryId] = useState("");
  const [editingMenu, setEditingMenu] = useState(null);

  // Fetch Categories
  const fetchCategories = async () => {
    const res = await api.get("/categories/all"); // use api from api.js
    setCategories(res.data);
  };

  // Fetch Menu Items
  const fetchMenuItems = async () => {
    const res = await api.get("/menu"); // example endpoint
    setMenuItems(res.data);
  };

  useEffect(() => {
    fetchCategories();
    fetchMenuItems();
  }, []);

  // Category Handlers
  const handleCatSubmit = async (e) => {
    e.preventDefault();
    if (editingCat) {
      await api.put(`/categories/admin/${editingCat.id}`, { name: catName });
      setEditingCat(null);
    } else {
      await api.post("/categories/admin", { name: catName });
    }
    setCatName("");
    fetchCategories();
  };

  const handleCatDelete = async (id) => {
    await api.delete(`/categories/admin/${id}`);
    fetchCategories();
  };

  const handleCatEdit = (cat) => {
    setEditingCat(cat);
    setCatName(cat.name);
  };

  // Menu Item Handlers
const handleMenuSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    name: menuName,
    price: Number(menuPrice),
    description: menuDesc,
    ingredients: menuIngredients,
    categoryId: Number(menuCategoryId), // ensure it’s a number
  };

  // ✅ Log payload to check before sending
  console.log("🚀 Payload being sent to backend:", payload);

  try {
    if (editingMenu) {
      await api.put(`/menu/admin/${editingMenu.id}`, payload);
      setEditingMenu(null);
    } else {
      await api.post("/menu/admin", payload);
    }

    // Clear fields
    setMenuName("");
    setMenuPrice("");
    setMenuDesc("");
    setMenuIngredients("");
    setMenuCategoryId("");

    // Refresh data
    fetchMenuItems();
  } catch (error) {
    console.error("❌ Error submitting menu item:", error);
  }
};


  const handleMenuDelete = async (id) => {
    await api.delete(`/menu/admin/${id}`);
    fetchMenuItems();
  };

  const handleMenuEdit = (item) => {
    setEditingMenu(item);
    setMenuName(item.name);
    setMenuPrice(item.price);
    setMenuDesc(item.description);
    setMenuIngredients(item.ingredients);
    setMenuCategoryId(item.category?.id || "");
  };

  return (
    <div className="flex poppins-regular min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white p-4 flex flex-col">
        <h1 className="text-xl font-semibold mb-6">Admin Dashboard</h1>
        <button
          className={`py-2 px-4 mb-2 rounded ${page === "categories" ? "bg-gray-700" : "hover:bg-gray-700"}`}
          onClick={() => setPage("categories")}
        >
          Categories
        </button>
        <button
          className={`py-2 px-4 rounded ${page === "menuItems" ? "bg-gray-700" : "hover:bg-gray-700"}`}
          onClick={() => setPage("menuItems")}
        >
          Menu Items
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 p-6">
        {/* Categories Page */}
        {page === "categories" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Categories</h2>
            <form onSubmit={handleCatSubmit} className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Category name"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                className="border p-2 rounded flex-1"
                required
              />
              <button className="bg-green-500 text-white px-4 rounded">
                {editingCat ? "Update" : "Add"}
              </button>
            </form>

            <table className="min-w-full border">
              <thead>
                <tr className="bg-gray-200">
                  <th className="px-4 py-2 border">ID</th>
                  <th className="px-4 py-2 border">Name</th>
                  <th className="px-4 py-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.id}>
                    <td className="px-4 py-2 border">{cat.id}</td>
                    <td className="px-4 py-2 border">{cat.name}</td>
                    <td className="px-4 py-2 border flex gap-2">
                      <button
                        className="bg-blue-500 text-white px-2 py-1 rounded"
                        onClick={() => handleCatEdit(cat)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 text-white px-2 py-1 rounded"
                        onClick={() => handleCatDelete(cat.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Menu Items Page */}
        {page === "menuItems" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Menu Items</h2>
            <form onSubmit={handleMenuSubmit} className="flex flex-col gap-2 mb-4">
              <input
                type="text"
                placeholder="Menu Item Name"
                value={menuName}
                onChange={(e) => setMenuName(e.target.value)}
                className="border p-2 rounded"
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={menuPrice}
                onChange={(e) => setMenuPrice(e.target.value)}
                className="border p-2 rounded"
                required
              />
              <input
                type="text"
                placeholder="Description"
                value={menuDesc}
                onChange={(e) => setMenuDesc(e.target.value)}
                className="border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Ingredients (comma separated)"
                value={menuIngredients}
                onChange={(e) => setMenuIngredients(e.target.value)}
                className="border p-2 rounded"
              />
              <select
                value={menuCategoryId}
                onChange={(e) => setMenuCategoryId(e.target.value)}
                className="border p-2 rounded"
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <button className="bg-green-500 text-white px-4 py-2 rounded">
                {editingMenu ? "Update" : "Add Menu Item"}
              </button>
            </form>

            <table className="min-w-full border">
              <thead>
                <tr className="bg-gray-200">
                  <th className="px-4 py-2 border">ID</th>
                  <th className="px-4 py-2 border">Name</th>
                  <th className="px-4 py-2 border">Price</th>
                  <th className="px-4 py-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {menuItems.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-2 border">{item.id}</td>
                    <td className="px-4 py-2 border">{item.name}</td>
                    <td className="px-4 py-2 border">{item.price}</td>
                    <td className="px-4 py-2 border flex gap-2">
                      <button
                        className="bg-blue-500 text-white px-2 py-1 rounded"
                        onClick={() => handleMenuEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 text-white px-2 py-1 rounded"
                        onClick={() => handleMenuDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
