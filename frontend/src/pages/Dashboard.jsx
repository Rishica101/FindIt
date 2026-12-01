import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ItemCard from "../components/ItemCard";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/items")
      .then(({ data }) => {
        setItems(
          data.items.filter(
            item => item.postedBy?._id === user?.id
          )
        );
      })
      .catch(error => console.log(error));
  }, [user]);

  return (
    <main className="container">

      <h1>Welcome, {user?.name}</h1>

      <Link className="button-link" to="/add-item">
        + Post New Item
      </Link>

      <h2>My Posts</h2>

      <div className="item-grid">
        {items.map(item => (
          <ItemCard key={item._id} item={item} />
        ))}
      </div>

      {items.length === 0 && (
        <p>You have not posted any items yet.</p>
      )}

    </main>
  );
}
