
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function AddItem() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    place: "",
    itemDate: "",
    type: "lost",
    photoURL: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const payload = {
        ...form,
        itemDate: new Date(form.itemDate).toISOString(),
      };

      const response = await API.post("/items", payload);

      setMessage(
        response.data.message || "Item posted successfully!"
      );

      setForm({
        title: "",
        description: "",
        category: "",
        place: "",
        itemDate: "",
        type: "lost",
        photoURL: "",
      });

      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Could not post item. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-item-page">
      <div className="add-item-container">
        <Link to="/" className="back-button">
          ← Back to Home
        </Link>

        <div className="add-item-heading">
          <div className="form-icon">📦</div>
          <h1>Post an Item</h1>
          <p>Share details about the lost or found item.</p>
        </div>

        <form className="add-item-form" onSubmit={handleSubmit}>
          <label htmlFor="type">Item Type</label>
          <select
            id="type"
            name="type"
            value={form.type}
            onChange={handleChange}
            required
          >
            <option value="lost">Lost Item</option>
            <option value="found">Found Item</option>
          </select>

          <label htmlFor="title">Item Title</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="e.g. Black wallet"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe the item..."
            value={form.description}
            onChange={handleChange}
            required
          />

          <label htmlFor="category">Category</label>
          <input
            id="category"
            name="category"
            type="text"
            placeholder="e.g. Electronics, ID Card, Books"
            value={form.category}
            onChange={handleChange}
            required
          />

          <label htmlFor="place">Place</label>
          <input
            id="place"
            name="place"
            type="text"
            placeholder="Where was it lost or found?"
            value={form.place}
            onChange={handleChange}
            required
          />

          <label htmlFor="itemDate">Date</label>
          <input
            id="itemDate"
            name="itemDate"
            type="date"
            value={form.itemDate}
            onChange={handleChange}
            required
          />

          <label htmlFor="photoURL">Photo URL (optional)</label>
          <input
            id="photoURL"
            name="photoURL"
            type="url"
            placeholder="Paste an image URL"
            value={form.photoURL}
            onChange={handleChange}
          />

          {error && <div className="form-error">{error}</div>}
          {message && <div className="form-message">{message}</div>}

          <button
            type="submit"
            className="submit-item-button"
            disabled={loading}
          >
            {loading ? "Posting..." : "Submit Item"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddItem;
