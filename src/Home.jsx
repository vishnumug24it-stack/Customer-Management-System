import './Home.css'

function Home({ onStart }) {
  return (
    <div className="home-page">

      <nav className="home-navbar">
        <h2>Customer Management System</h2>

        <button onClick={onStart}>
          Login
        </button>
      </nav>

      <div className="home-content">

        <div className="home-text">

          <p className="welcome-text">
            WELCOME
          </p>

          <h1>
            Customer Management
            <br />
            System
          </h1>

          <p>
            Manage customers, addresses and orders
            easily in one place.
          </p>

          <button
            className="start-button"
            onClick={onStart}
          >
            Get Started →
          </button>

        </div>

        <div className="home-card">

          <div className="card-icon">
            👥
          </div>

          <h2>
            Manage Everything
          </h2>

          <p>
            Customers
          </p>

          <p>
            Addresses
          </p>

          <p>
            Orders
          </p>

        </div>

      </div>

    </div>
  )
}

export default Home