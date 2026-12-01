import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function ItemDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [item, setItem] = useState(null);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    api.get(`/items/${id}`)
      .then(({ data }) => setItem(data.item))
      .catch(error => console.log(error));
  }, [id]);

  const handleClaim = async () => {
    try {
      const { data } = await api.post(`/claims/${id}`, {
        message
      });

      setNotice(data.message);

    } catch (error) {
      setNotice(
        error.response?.data?.message || "Claim failed"
      );
    }
  };

  if (!item) return <main className="container">Loading...</main>;

  return (
    <main className="container">

      <h1>{item.title}</h1>

      {item.photoURL && (
        <img src={item.photoURL} alt={item.title} width="300" />
      )}

      <p>{item.description}</p>
      <p>Category: {item.category}</p>
      <p>Location: {item.place}</p>
      <p>Type: {item.type}</p>
      <p>Status: {item.status}</p>

      {user && item.status === "open" &&
        String(item.postedBy?._id) !== String(user.id) && (
        <>
          <textarea
            placeholder="Explain why this item belongs to you"
            value={message}
            onChange={e => setMessage(e.target.value)}
          />

          <button onClick={handleClaim}>Claim Item</button>
        </>
      )}

      {notice && <p>{notice}</p>}

    </main>
  );
}
