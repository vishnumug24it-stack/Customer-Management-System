import { useEffect, useState } from 'react'
import axios from 'axios'

function CustomerPage() {
  const [customers, setCustomers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    axios
      .get('http://localhost:8080/api/customers')
      .then((response) => {
        setCustomers(response.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }, [])

  const addCustomer = () => {
    if (!name || !email || !phone) {
      alert('Please fill all fields')
      return
    }

    const customer = {
      name: name,
      email: email,
      phone: phone
    }

    axios
      .post('http://localhost:8080/api/customers', customer)
      .then((response) => {
        setCustomers([...customers, response.data])

        setName('')
        setEmail('')
        setPhone('')

        alert('Customer added successfully!')
      })
      .catch((error) => {
        console.error(error)
        alert('Failed to add customer')
      })
  }

  const deleteCustomer = (id) => {
    axios
      .delete(`http://localhost:8080/api/customers/${id}`)
      .then(() => {
        setCustomers(
          customers.filter((customer) => customer.id !== id)
        )

        alert('Customer deleted successfully!')
      })
      .catch((error) => {
        console.error(error)
        alert('Failed to delete customer')
      })
  }

  return (
    <div>
      <h1>Customer Management</h1>

      <h2>Add Customer</h2>

      <input
        type="text"
        placeholder="Customer Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button onClick={addCustomer}>
        Add Customer
      </button>

      <h2>Customer List</h2>

      {customers.length === 0 ? (
        <p>No customers added yet.</p>
      ) : (
        customers.map((customer) => (
          <div key={customer.id}>
            <h3>{customer.name}</h3>
            <p>Email: {customer.email}</p>
            <p>Phone: {customer.phone}</p>

            <button onClick={() => deleteCustomer(customer.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default CustomerPage