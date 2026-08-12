import './Dashboard.css'

function Dashboard({ onManage }) {

  return (
    <div className="dashboard-page">

      <header className="dashboard-header">

        <div>
          <h1>Dashboard</h1>
          <p>Customer Management System</p>
        </div>

        <button
          type="button"
          className="manage-button"
          onClick={onManage}
        >
          Manage Customers
        </button>

      </header>


      <main className="dashboard-content">

        <div className="welcome-box">

          <h2>Welcome to your Dashboard 👋</h2>

          <p>
            Manage customers, addresses and orders
            from one simple system.
          </p>

        </div>


        <div className="dashboard-cards">

          {/* CUSTOMER */}

          <button
            type="button"
            className="dashboard-card"
            onClick={onManage}
          >

            <div className="dashboard-icon">
              👥
            </div>

            <h3>Customers</h3>

            <p>
              Manage customer information
            </p>

          </button>


          {/* ADDRESS */}

          <button
            type="button"
            className="dashboard-card"
            onClick={onManage}
          >

            <div className="dashboard-icon">
              🏠
            </div>

            <h3>Addresses</h3>

            <p>
              Manage customer addresses
            </p>

          </button>


          {/* ORDER */}

          <button
            type="button"
            className="dashboard-card"
            onClick={onManage}
          >

            <div className="dashboard-icon">
              📦
            </div>

            <h3>Orders</h3>

            <p>
              Manage customer orders
            </p>

          </button>

        </div>


        <div className="dashboard-action">

          <h2>
            Ready to manage your data?
          </h2>

          <button
            type="button"
            onClick={onManage}
          >
            Go to Customer Management →
          </button>

        </div>

      </main>

    </div>
  )
}

export default Dashboard