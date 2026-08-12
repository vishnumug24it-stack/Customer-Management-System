import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import Home from './Home'
import Login from './Login'
import Dashboard from './Dashboard'

function App() {
  const [showHome, setShowHome] = useState(true)
  const [showLogin, setShowLogin] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)

  const [customers, setCustomers] = useState([])
  const [addresses, setAddresses] = useState([])
  const [orders, setOrders] = useState([])

  // CUSTOMER
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [editingCustomerId, setEditingCustomerId] = useState(null)

  // ADDRESS
  const [street, setStreet] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [pincode, setPincode] = useState('')
  const [editingAddressId, setEditingAddressId] = useState(null)

  // ORDER
  const [productName, setProductName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [editingOrderId, setEditingOrderId] = useState(null)

  // =========================
  // GET CUSTOMERS
  // =========================

  useEffect(() => {
    axios
      .get('http://localhost:8080/api/customers')
      .then((response) => setCustomers(response.data))
      .catch((error) =>
        console.error('Customer error:', error)
      )
  }, [])

  // =========================
  // GET ADDRESSES
  // =========================

  useEffect(() => {
    axios
      .get('http://localhost:8080/addresses')
      .then((response) => setAddresses(response.data))
      .catch((error) =>
        console.error('Address error:', error)
      )
  }, [])

  // =========================
  // GET ORDERS
  // =========================

  useEffect(() => {
    axios
      .get('http://localhost:8080/orders')
      .then((response) => setOrders(response.data))
      .catch((error) =>
        console.error('Order error:', error)
      )
  }, [])

  // =====================================================
  // CUSTOMER FUNCTIONS
  // =====================================================

  const addCustomer = () => {
    if (!name || !email || !phone) {
      alert('Please fill all customer fields')
      return
    }

    axios
      .post('http://localhost:8080/api/customers', {
        name,
        email,
        phone
      })
      .then((response) => {
        setCustomers([...customers, response.data])
        setName('')
        setEmail('')
        setPhone('')
        alert('Customer added successfully!')
      })
      .catch((error) => {
        console.error('Customer error:', error)
        alert('Failed to add customer')
      })
  }

  const editCustomer = (customer) => {
    setEditingCustomerId(customer.id)
    setName(customer.name)
    setEmail(customer.email)
    setPhone(customer.phone)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const updateCustomer = () => {
    if (!name || !email || !phone) {
      alert('Please fill all customer fields')
      return
    }

    axios
      .put(
        `http://localhost:8080/api/customers/${editingCustomerId}`,
        {
          name,
          email,
          phone
        }
      )
      .then((response) => {
        setCustomers(
          customers.map((customer) =>
            customer.id === editingCustomerId
              ? response.data
              : customer
          )
        )

        setName('')
        setEmail('')
        setPhone('')
        setEditingCustomerId(null)

        alert('Customer updated successfully!')
      })
      .catch((error) => {
        console.error('Update customer error:', error)
        alert('Failed to update customer')
      })
  }

  const deleteCustomer = (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) {
      return
    }

    axios
      .delete(`http://localhost:8080/api/customers/${id}`)
      .then(() => {
        setCustomers(
          customers.filter(
            (customer) => customer.id !== id
          )
        )

        alert('Customer deleted successfully!')
      })
      .catch((error) => {
        console.error('Delete customer error:', error)
        alert('Failed to delete customer')
      })
  }

  const cancelCustomerEdit = () => {
    setName('')
    setEmail('')
    setPhone('')
    setEditingCustomerId(null)
  }

  // =====================================================
  // ADDRESS FUNCTIONS
  // =====================================================

  const addAddress = () => {
    if (!street || !city || !state || !pincode) {
      alert('Please fill all address fields')
      return
    }

    axios
      .post('http://localhost:8080/addresses', {
        street,
        city,
        state,
        pincode
      })
      .then((response) => {
        setAddresses([...addresses, response.data])

        setStreet('')
        setCity('')
        setState('')
        setPincode('')

        alert('Address added successfully!')
      })
      .catch((error) => {
        console.error('Address error:', error)
        alert('Failed to add address')
      })
  }

  const editAddress = (address) => {
    setEditingAddressId(address.id)

    setStreet(address.street)
    setCity(address.city)
    setState(address.state)
    setPincode(address.pincode)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const updateAddress = () => {
    if (!street || !city || !state || !pincode) {
      alert('Please fill all address fields')
      return
    }

    axios
      .put(
        `http://localhost:8080/addresses/${editingAddressId}`,
        {
          street,
          city,
          state,
          pincode
        }
      )
      .then((response) => {
        setAddresses(
          addresses.map((address) =>
            address.id === editingAddressId
              ? response.data
              : address
          )
        )

        setStreet('')
        setCity('')
        setState('')
        setPincode('')
        setEditingAddressId(null)

        alert('Address updated successfully!')
      })
      .catch((error) => {
        console.error('Update address error:', error)
        alert('Failed to update address')
      })
  }

  const deleteAddress = (id) => {
    if (!window.confirm('Are you sure you want to delete this address?')) {
      return
    }

    axios
      .delete(`http://localhost:8080/addresses/${id}`)
      .then(() => {
        setAddresses(
          addresses.filter(
            (address) => address.id !== id
          )
        )

        alert('Address deleted successfully!')
      })
      .catch((error) => {
        console.error('Delete address error:', error)
        alert('Failed to delete address')
      })
  }

  const cancelAddressEdit = () => {
    setStreet('')
    setCity('')
    setState('')
    setPincode('')
    setEditingAddressId(null)
  }

  // =====================================================
  // ORDER FUNCTIONS
  // =====================================================

  const addOrder = () => {
    if (!productName || !quantity || !price) {
      alert('Please fill all order fields')
      return
    }

    const order = {
      productName,
      quantity: Number(quantity),
      price: Number(price)
    }

    axios
      .post('http://localhost:8080/orders', order)
      .then((response) => {
        setOrders([...orders, response.data])

        setProductName('')
        setQuantity('')
        setPrice('')

        alert('Order added successfully!')
      })
      .catch((error) => {
        console.error('Order error:', error)
        alert('Failed to add order')
      })
  }

  const editOrder = (order) => {
    setEditingOrderId(order.id)

    setProductName(order.productName)
    setQuantity(order.quantity)
    setPrice(order.price)

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    })
  }

  const updateOrder = () => {
    if (!productName || !quantity || !price) {
      alert('Please fill all order fields')
      return
    }

    const updatedOrder = {
      productName,
      quantity: Number(quantity),
      price: Number(price)
    }

    axios
      .put(
        `http://localhost:8080/orders/${editingOrderId}`,
        updatedOrder
      )
      .then((response) => {
        setOrders(
          orders.map((order) =>
            order.id === editingOrderId
              ? response.data
              : order
          )
        )

        setProductName('')
        setQuantity('')
        setPrice('')
        setEditingOrderId(null)

        alert('Order updated successfully!')
      })
      .catch((error) => {
        console.error('Update order error:', error)
        alert('Failed to update order')
      })
  }

  const deleteOrder = (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) {
      return
    }

    axios
      .delete(`http://localhost:8080/orders/${id}`)
      .then(() => {
        setOrders(
          orders.filter(
            (order) => order.id !== id
          )
        )

        alert('Order deleted successfully!')
      })
      .catch((error) => {
        console.error('Delete order error:', error)
        alert('Failed to delete order')
      })
  }

  const cancelOrderEdit = () => {
    setProductName('')
    setQuantity('')
    setPrice('')
    setEditingOrderId(null)
  }

  // =====================================================
  // HOME PAGE
  // =====================================================

  if (showHome) {
    return (
      <Home
        onStart={() => {
          setShowHome(false)
          setShowLogin(true)
        }}
      />
    )
  }

  // =====================================================
  // LOGIN PAGE
  // =====================================================

  if (showLogin) {
    return (
      <Login
        onLogin={() => {
          setShowLogin(false)
          setShowDashboard(true)
        }}
      />
    )
  }

  // =====================================================
  // DASHBOARD PAGE
  // =====================================================

  if (showDashboard) {
    return (
      <Dashboard
        onManage={() => {
          setShowDashboard(false)
        }}
      />
    )
  }

  // =====================================================
  // CUSTOMER MANAGEMENT PAGE
  // =====================================================

  return (
    <div className="app">

      {/* HEADER */}

      <header className="header">

        <div>
          <h1>Customer Management System</h1>
          <p>Manage your customer information easily</p>
        </div>

        <button
          onClick={() => {
            setShowHome(true)
            setShowLogin(false)
            setShowDashboard(false)
          }}
        >
          Home
        </button>

      </header>

      <main className="main-container">

        {/* CUSTOMER FORM */}

        <section className="form-section">

          <h2>
            {editingCustomerId
              ? 'Edit Customer'
              : 'Add Customer'}
          </h2>

          <input
            type="text"
            placeholder="Customer Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
          />

          {editingCustomerId ? (
            <>
              <button onClick={updateCustomer}>
                Update Customer
              </button>

              <button onClick={cancelCustomerEdit}>
                Cancel
              </button>
            </>
          ) : (
            <button onClick={addCustomer}>
              Add Customer
            </button>
          )}

        </section>

        {/* CUSTOMER LIST */}

        <section className="customer-section">

          <h2>Customer List</h2>

          {customers.length === 0 ? (
            <p>No customers added yet.</p>
          ) : (
            customers.map((customer) => (
              <div
                className="customer-card"
                key={customer.id}
              >

                <h3>{customer.name}</h3>

                <p>
                  Email: {customer.email}
                </p>

                <p>
                  Phone: {customer.phone}
                </p>

                <button
                  onClick={() =>
                    editCustomer(customer)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteCustomer(customer.id)
                  }
                >
                  Delete
                </button>

              </div>
            ))
          )}

        </section>

        {/* ADDRESS FORM */}

        <section className="form-section">

          <h2>
            {editingAddressId
              ? 'Edit Address'
              : 'Add Address'}
          </h2>

          <input
            type="text"
            placeholder="Street"
            value={street}
            onChange={(e) =>
              setStreet(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="State"
            value={state}
            onChange={(e) =>
              setState(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Pincode"
            value={pincode}
            onChange={(e) =>
              setPincode(e.target.value)
            }
          />

          {editingAddressId ? (
            <>
              <button onClick={updateAddress}>
                Update Address
              </button>

              <button onClick={cancelAddressEdit}>
                Cancel
              </button>
            </>
          ) : (
            <button onClick={addAddress}>
              Add Address
            </button>
          )}

        </section>

        {/* ADDRESS LIST */}

        <section className="customer-section">

          <h2>Address List</h2>

          {addresses.length === 0 ? (
            <p>No addresses added yet.</p>
          ) : (
            addresses.map((address) => (
              <div
                className="customer-card"
                key={address.id}
              >

                <h3>{address.street}</h3>

                <p>
                  City: {address.city}
                </p>

                <p>
                  State: {address.state}
                </p>

                <p>
                  Pincode: {address.pincode}
                </p>

                <button
                  onClick={() =>
                    editAddress(address)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteAddress(address.id)
                  }
                >
                  Delete
                </button>

              </div>
            ))
          )}

        </section>

        {/* ORDER FORM */}

        <section className="form-section">

          <h2>
            {editingOrderId
              ? 'Edit Order'
              : 'Add Order'}
          </h2>

          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) =>
              setProductName(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) =>
              setQuantity(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
          />

          {editingOrderId ? (
            <>
              <button onClick={updateOrder}>
                Update Order
              </button>

              <button onClick={cancelOrderEdit}>
                Cancel
              </button>
            </>
          ) : (
            <button onClick={addOrder}>
              Add Order
            </button>
          )}

        </section>

        {/* ORDER LIST */}

        <section className="customer-section">

          <h2>Order List</h2>

          {orders.length === 0 ? (
            <p>No orders added yet.</p>
          ) : (
            orders.map((order) => (
              <div
                className="customer-card"
                key={order.id}
              >

                <h3>{order.productName}</h3>

                <p>
                  Quantity: {order.quantity}
                </p>

                <p>
                  Price: {order.price}
                </p>

                <button
                  onClick={() =>
                    editOrder(order)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteOrder(order.id)
                  }
                >
                  Delete
                </button>

              </div>
            ))
          )}

        </section>

      </main>

    </div>
  )
}

export default App