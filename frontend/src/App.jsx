
import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import API from "./services/api";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddItem from "./pages/AddItem";
import "./index.css";

// NAVBAR
function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">🔎 FindIt</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/items">Items</Link>
        <Link to="/about">About</Link>

        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/add-item">Report Item</Link>
            <button onClick={handleLogout} className="nav-button">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

// FOOTER
function Footer() {
  return (
    <footer className="footer">
      <h2>🔎 FindIt</h2>
      <p>Making campus life easier, one found item at a time.</p>
      <p>© 2026 FindIt. All rights reserved.</p>
    </footer>
  );
}

// ITEM EMOJI
function getEmoji(category = "", title = "") {
  const value = `${category} ${title}`.toLowerCase();

  if (value.includes("phone") || value.includes("mobile")) return "📱";
  if (value.includes("laptop") || value.includes("computer")) return "💻";
  if (value.includes("headphone") || value.includes("earphone")) return "🎧";
  if (value.includes("bottle")) return "🧴";
  if (value.includes("book")) return "📚";
  if (value.includes("document") || value.includes("id card")) return "🪪";
  if (value.includes("key")) return "🔑";
  if (value.includes("watch")) return "⌚";
  if (value.includes("bag") || value.includes("backpack")) return "🎒";
  if (value.includes("purse") || value.includes("wallet")) return "👛";
  if (value.includes("shoe")) return "👟";
  if (value.includes("clothing") || value.includes("shirt")) return "👕";
  if (value.includes("umbrella")) return "☂️";
  if (value.includes("jewellery") || value.includes("jewelry")) return "💍";
  if (value.includes("accessor")) return "🎁";
  if (value.includes("electronic")) return "🔌";

  return "📦";
}

// ITEM CARD
function ItemCard({ item }) {
  const itemType = (item.type || "lost").toLowerCase();

  return (
    <article className="item-card">
      <div className="item-visual">
        {item.photoURL ? (
          <img
            src={item.photoURL}
            alt={item.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <span>{getEmoji(item.category, item.title)}</span>
        )}

        <span className={`status ${itemType}`}>
          {itemType.toUpperCase()}
        </span>
      </div>

      <div className="item-info">
        <span className="item-category">{item.category}</span>
        <h3>{item.title}</h3>
        <p>📍 {item.place}</p>
        <p>
          📅 {item.itemDate
            ? new Date(item.itemDate).toLocaleDateString()
            : "Date not available"}
        </p>

        <div className="item-bottom">
          <span>Campus item</span>
          <span>{item.status || "open"}</span>
        </div>
      </div>
    </article>
  );
}

// REUSABLE ITEM FETCHING
function useItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await API.get("/items");
        setItems(response.data.items || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load items. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  return { items, loading, error };
}

// HOME PAGE
function Home() {
  const { items, loading, error } = useItems();
  const recentItems = items.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">CAMPUS LOST & FOUND PORTAL</p>

          <h1>
            Lost Something?
            <br />
            <span>Find It Here!</span>
          </h1>

          <p>
            A simple and secure way to report lost belongings
            and reunite found items with their owners.
          </p>

          <div className="hero-actions">
            <Link to="/items" className="primary-btn">
              Explore Items →
            </Link>

            <Link to="/add-item" className="outline-btn">
              Report an Item
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <strong>{items.length}</strong>
              <span>Items reported</span>
            </div>

            <div>
              <strong>
                {items.filter((item) => item.status === "claimed").length}
              </strong>
              <span>Items claimed</span>
            </div>

            <div>
              <strong>
                {items.filter((item) => item.type === "found").length}
              </strong>
              <span>Items found</span>
            </div>
          </div>
        </div>

        <div className="hero-illustration">
          <div className="illustration-circle">🔎</div>
          <div className="floating-card card-one">📦 Lost & Found</div>
          <div className="floating-card card-two">✓ Reunited!</div>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <span>📝</span>
          <h3>Report an Item</h3>
          <p>Report belongings you have lost or found on campus.</p>
        </div>

        <div className="feature">
          <span>🔍</span>
          <h3>Search Items</h3>
          <p>Browse reported items and look for your belongings.</p>
        </div>

        <div className="feature">
          <span>🤝</span>
          <h3>Get It Back</h3>
          <p>Help return belongings to their rightful owners.</p>
        </div>
      </section>

      <section className="items-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">LATEST UPDATES</p>
            <h2>Recently Reported Items</h2>
            <p>See the latest items reported by your campus community.</p>
          </div>
        </div>

        {loading && <p className="no-results">Loading items...</p>}
        {error && <p className="form-error">{error}</p>}

        {!loading && !error && (
          <>
            <div className="item-grid">
              {recentItems.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>

            {recentItems.length === 0 && (
              <p className="no-results">No items have been reported yet.</p>
            )}

            {items.length > 3 && (
              <div style={{ textAlign: "center", marginTop: "30px" }}>
                <Link to="/items" className="primary-btn">
                  View All Items →
                </Link>
              </div>
            )}
          </>
        )}
      </section>

      <section className="cta-section">
        <div>
          <p className="eyebrow">HELP YOUR CAMPUS COMMUNITY</p>
          <h2>Found something that belongs to someone else?</h2>
          <p>Report it on FindIt and help reunite it with its owner.</p>
        </div>

        <Link to="/add-item" className="primary-btn">
          Report an Item →
        </Link>
      </section>
    </>
  );
}

// ITEMS PAGE
function ItemsPage() {
  const { items, loading, error } = useItems();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredItems = items.filter((item) => {
    const query = search.toLowerCase();

    const matchesSearch =
      (item.title || "").toLowerCase().includes(query) ||
      (item.category || "").toLowerCase().includes(query) ||
      (item.place || "").toLowerCase().includes(query);

    const matchesFilter =
      filter === "All" ||
      (item.type || "").toLowerCase() === filter.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="items-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CAMPUS LOST & FOUND</p>
          <h1>Browse All Items</h1>
          <p>Search for lost belongings or explore items found on campus.</p>
        </div>
      </div>

      <div className="search-panel">
        <div className="search-input">
          <span>🔍</span>
          <input
            type="search"
            placeholder="Search by item, category or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-buttons">
          {["All", "Lost", "Found"].map((type) => (
            <button
              key={type}
              className={`filter ${filter === type ? "active" : ""}`}
              onClick={() => setFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className="no-results">Loading items...</p>}
      {error && <p className="form-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="item-grid">
            {filteredItems.map((item) => (
              <ItemCard key={item._id} item={item} />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="no-results">
              {items.length === 0
                ? "No items have been reported yet."
                : "No matching items found."}
            </p>
          )}
        </>
      )}
    </main>
  );
}

// ABOUT PAGE
function About() {
  return (
    <main className="about-section">
      <p className="eyebrow">GET TO KNOW US</p>
      <h1>About FindIt</h1>

      <p>
        FindIt is a campus Lost and Found management portal
        designed to help students and staff report, search,
        and recover lost belongings easily.
      </p>

      <div className="features" style={{ marginTop: "40px" }}>
        <div className="feature">
          <span>🎯</span>
          <h3>Our Purpose</h3>
          <p>
            To make reporting and finding lost belongings
            easier within the campus community.
          </p>
        </div>

        <div className="feature">
          <span>🔐</span>
          <h3>Secure Reporting</h3>
          <p>
            Registered users can report items through
            their FindIt accounts.
          </p>
        </div>

        <div className="feature">
          <span>🤝</span>
          <h3>Our Goal</h3>
          <p>
            To connect people who have lost belongings
            with those who have found them.
          </p>
        </div>
      </div>
    </main>
  );
}

// PROTECTED ROUTE
function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading-page">Loading FindIt...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

// DASHBOARD
function Dashboard() {
  const { user } = useAuth();
  const { items, loading, error } = useItems();

  const myId = user?._id || user?.id;

  const myItems = items.filter((item) => {
    const ownerId =
      typeof item.postedBy === "object"
        ? item.postedBy?._id
        : item.postedBy;

    return myId && ownerId?.toString() === myId.toString();
  });

  return (
    <main className="dashboard-page">
      <div className="dashboard-heading">
        <p className="eyebrow">STUDENT SPACE</p>
        <h1>Welcome, {user?.name || "Student"}!</h1>
        <p>Manage your lost and found reports from here.</p>
      </div>

      <div className="dashboard-actions">
        <Link to="/add-item" className="dashboard-card">
          <span>📦</span>
          <h3>Report an Item</h3>
          <p>Submit details about something lost or found.</p>
          <strong>Get started →</strong>
        </Link>

        <Link to="/items" className="dashboard-card">
          <span>🔍</span>
          <h3>Browse Items</h3>
          <p>Look through items reported by your campus.</p>
          <strong>Explore items →</strong>
        </Link>
      </div>

      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR ACTIVITY</p>
          <h2>My Reported Items</h2>
        </div>
      </div>

      {loading && <p className="no-results">Loading your reports...</p>}
      {error && <p className="form-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="item-grid">
            {myItems.map((item) => (
              <ItemCard key={item._id} item={item} />
            ))}
          </div>

          {myItems.length === 0 && (
            <p className="no-results">
              You haven't reported any items yet.
            </p>
          )}
        </>
      )}
    </main>
  );
}

// ADMIN PAGE
function Admin() {
  const { user } = useAuth();

  return (
    <main className="dashboard-page">
      <div className="dashboard-heading">
        <p className="eyebrow">ADMINISTRATION</p>
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user?.name || "Admin"}.</p>
      </div>

      <div className="admin-notice">
        <h3>Admin panel setup</h3>
        <p>
          This page is ready for item-management and user-management
          features. These will be connected after checking the
          backend admin routes.
        </p>
      </div>
    </main>
  );
}

// APP ROUTES
function AppLayout() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/about" element={<About />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/add-item"
          element={
            <ProtectedRoute>
              <AddItem />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </>
  );
}

// MAIN APP
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
}
