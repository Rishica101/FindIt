import { useEffect, useState } from "react";
import api from "../services/api";

export default function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [received, setReceived] = useState([]);
  const [error, setError] = useState("");

  const loadClaims = async () => {
    try {
      const [mine, incoming] = await Promise.all([
        api.get("/claims/mine"),
        api.get("/claims/received")
      ]);

      setClaims(mine.data.claims);
      setReceived(incoming.data.claims);

    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to load claims"
      );
    }
  };

  useEffect(() => {
    loadClaims();
  }, []);

  const updateClaim = async (id, status) => {
    try {
      await api.patch(`/claims/${id}/status`, { status });
      loadClaims();
    } catch (error) {
      setError(
        error.response?.data?.message || "Update failed"
      );
    }
  };

  return (
    <main className="container">

      <h1>My Claims</h1>

      {error && <p className="error">{error}</p>}

      <h2>Claims Submitted by Me</h2>

      {claims.map(claim => (
        <div className="item-card card-body" key={claim._id}>
          <h3>{claim.item?.title || "Deleted item"}</h3>
          <p>Status: {claim.status}</p>
        </div>
      ))}

      <h2>Claims on My Items</h2>

      {received.map(claim => (
        <div className="item-card card-body" key={claim._id}>

          <h3>{claim.item?.title}</h3>
          <p>Claimant: {claim.claimant?.name}</p>
          <p>Message: {claim.message}</p>
          <p>Status: {claim.status}</p>

          {claim.status === "pending" && (
            <>
              <button onClick={() =>
                updateClaim(claim._id, "approved")
              }>
                Approve
              </button>

              <button className="danger-btn" onClick={() =>
                updateClaim(claim._id, "rejected")
              }>
                Reject
              </button>
            </>
          )}

        </div>
      ))}

    </main>
  );
}
