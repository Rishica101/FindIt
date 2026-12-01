import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <div className="item-card">

      {item.photoURL ? (
        <img src={item.photoURL} alt={item.title} />
      ) : (
        <div className="image-placeholder">No Image</div>
      )}

      <div className="card-body">

        <span className={`tag ${item.type}`}>
          {item.type}
        </span>

        <h3>{item.title}</h3>

        <p>{item.category}</p>
        <p>Location: {item.place}</p>

        <p>
          Date: {new Date(item.itemDate).toLocaleDateString()}
        </p>

        <Link
          className="button-link"
          to={`/items/${item._id}`}
        >
          View Details
        </Link>

      </div>
    </div>
  );
}
