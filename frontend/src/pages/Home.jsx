import { useEffect, useState } from "react";
import api from "../services/api";
import ItemCard from "../components/ItemCard";

export default function Home() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [place, setPlace] = useState("");
  const [type, setType] = useState("");

  const loadItems = async () => {
    try {
      const { data } = await api.get("/items", {
        params: { search, category, place, type }
      });

      setItems(data.items);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <main className="container">

      <section className="hero">
        <h1>Welcome to FindIt</h1>
        <h2>Campus Lost and Found Portal</h2>
        <p>
          Lost something? Find it here.
          Help others return their belongings.
        </p>
      </section>

      <section className="filters">

        <input
          placeholder="Search item"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={e => setCategory(e.target.value)}
        />

        <input
          placeholder="Location"
          value={place}
          onChange={e => setPlace(e.target.value)}
        />

        <select
          value={type}
          onChange={e => setType(e.target.value)}
        >
          <option value="">All Items</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>

        <button onClick={loadItems}>Search</button>

      </section>

      <h2>Recently Posted Items</h2>

      <div className="item-grid">
        {items.map(item => (
          <ItemCard key={item._id} item={item} />
        ))}
      </div>

      {items.length === 0 && (
        <p className="empty">No items found.</p>
      )}

    </main>
  );
}
