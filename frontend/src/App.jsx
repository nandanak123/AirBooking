import { Routes, Route, Link } from 'react-router-dom'
import { use, useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Home() {
  return (
    <div>
      <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
        <div className='container'>
          <Link className='navbar-brand fw-bold' to='/'>AirBooking</Link>

          <div>
            <Link to='/login' className='btn btn-outline-light me-2'>
              Login
            </Link>
            <Link to='/register' className='btn btn-light'>
              Register
            </Link>
          </div>
        </div>
      </nav>
      <div className='container text-center py-5'>
        <h1 className='display-4 fw-bold'>Find Your Next Flight</h1>
        <p className='lead text-muted'>
          Book your flights easily and travel with comfort.
        </p>
        <Link to='/login' className='btn btn-dark btn-lg mt-3' >
          Book Now
        </Link>
      </div>
    </div>

  )
}

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()


    try {
      const response = await axios.post('http://127.0.0.1:8000/api/accounts/login/', formData)

      localStorage.setItem('access', response.data.access)
      localStorage.setItem('refresh', response.data.refresh)

      alert('Login successful')

      if (response.data.is_staff) {
        navigate('/admin-dashboard')
      }
      else {
        navigate('/dashboard')
      }

    } catch (error) {
      alert(
        error.response?.data?.detail || 'Login failed. check your username and password'
      )
    }
  }
  return (
    <div className='container mt-5' style={{ maxWidth: '450px' }}>
      <h2 className='text-center mb-4'>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className='mb-3'>
          <label className='form-label'>Username:</label>
          <input type="text" className='form-control' placeholder='Enter username'
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })}
            required />
        </div>

        <div className='mb-3'>
          <label className='form-label'>Password:</label>
          <input type="password" className='form-control' placeholder='Enter password'
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })}
            required />
        </div>

        <button type='submit' className='btn btn-dark w-100'>
          Login
        </button>
      </form>

      <p className='text-center mt-3'>
        Don't have an account? <Link to='/register'>Register</Link>
      </p>
    </div>
  )
}

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/api/accounts/register/', formData
      )
      alert('Registration successful! wait for admin approval.')

      setFormData({
        username: '',
        email: '',
        password: ''
      })
    } catch (error) {
      alert(JSON.stringify(error.response?.data || 'Registration failed'))
    }
  }

  return (
    <div className='container mt-5' style={{ maxWidth: '450px' }}>
      <h2 className='text-center mb-4'>Create Account</h2>

      <form onSubmit={handleSubmit}>
        <div className='mb-3'>
          <label className='form-label'>Username</label>
          <input type="text" className='form-control' placeholder='Enter username' value={formData.username} onChange={(e) => setFormData({ ...FormData, username: e.target.value })} required />
        </div>

        <div className='mb-3'>
          <label className='form-label'>Email</label>
          <input type="email" className='form-control' placeholder='Enter email' value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
        </div>

        <div className='mb-3'>
          <label className='form-label'>Password</label>
          <input type="password" className='form-control' placeholder='Create password' value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
        </div>

        <button type='submit' className='btn btn-dark w-100'>
          Register
        </button>
      </form>

      <p className='text-center mt-3'>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}

function Dashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  return (
    <div>
      <nav className='navbar navbar-dark bg-dark'>
        <div className='container'>
          <Link className='navbar-brand fw-bold' to="/">
            AirBooking</Link>

          <button className='btn btn-outline-light' onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className='container mt-5'>
        <h2>Welcome to AirBooking!</h2>
        <p className='text-muted'>
          Manage your flights and bookings from here.
        </p>

        <div className='row mt-4'>
          <div className='col-md-4'>
            <div className='card p-4 shadow-sm'>
              <h5>Search Flights</h5>
              <p>Find available flights.</p>
              <button className='btn btn-dark' onClick={() => navigate('/flights')}>View Flights</button>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='card p-4 shadow-sm'>
              <h5>My Trips</h5>
              <p>View your bookings.</p>
              <button className='btn btn-dark' onClick={() => navigate('/my-trips')}>My Bookings</button>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='card p-4 shadow-sm'>
              <h5>Flight Status</h5>
              <p>Track your flight status.</p>
              <button
                className='btn btn-dark'
                onClick={() => navigate('/flight-status')}
              >
                Check Status
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Flights() {
  const [flights, setFlights] = useState([])

  const [search, setSearch] = useState({
    source: '',
    destination: '',
    date: '',
    seats: 1
  })

  const fetchFlights = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/flights/', { params: search })
      setFlights(response.data)
    } catch (error) {
      alert('unable to load flights')
    }
  }

  const bookFlight = async (flightId) => {
    const seats = prompt('Enter number of seats:')

    if (!seats || Number(seats) < 1) {
      alert('please enter a valid number of seats')
      return
    }

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/booking/', {
        flight: flightId,
        number_of_seats: Number(seats)
      },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`
          }
        })
      alert('Booking successful! Total price: ₹' + response.data.total_price)
      fetchFlights()
    } catch (error) {
      alert(JSON.stringify(error.response?.data || 'Booking failed'))
    }
  }

  useEffect(() => {
    fetchFlights()
  }, [])

  return (
    <div className='container mt-5'>
      <h2 className='mb-4'>Available Flights</h2>
      <div className='row'>
        <form className='row g-3 mb-4' onSubmit={(e) => {
          e.preventDefault()
          fetchFlights()
        }}>

          <div className='col-md-3'>
            <input className='form-control' placeholder='Form' value={search.source} onChange={(e) => setSearch({ ...search, source: e.target.value })} />
          </div>

          <div className='col-md-3'>
            <input className='form-control' placeholder='To' value={search.destination} onChange={(e) => setSearch({ ...search, destination: e.target.value })} />
          </div>

          <div className='col-md-2'>
            <input type="date" className='form-control' value={search.date} onChange={(e) => setSearch({ ...search, date: e.target.value })} />
          </div>

          <div className='col-md-2'>
            <input type="Number" min='1' className='form-control' value={search.seats} onChange={(e) => setSearch({ ...search, seats: e.target.value })} />
          </div>

          <div className='col-md-2'>
            <button className='btn btn-dark w-100' type='submit'>
              Search
            </button>
          </div>
        </form>

        {flights.map((flight) => (
          <div className='col-md-6 mb-3' key={flight.id}>
            <div className='card p-3 shadow-sm'>
              <h5>{flight.airline} - {flight.flight_number}</h5>
              <p>{flight.source} → {flight.destination} </p>
              <p>Price: ₹{flight.price}</p>
              <p>Status: {flight.status}</p>
              <button className='btn btn-dark' onClick={() => bookFlight(flight.id)}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MyTrips() {
  const [bookings, setBookings] = useState([])

  const fetchBookings = async () => {
    try {
      const response = await axios.get(
        'http://127.0.0.1:8000/api/booking/',
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`
          }
        }
      )
      setBookings(response.data)
    } catch (error) {
      alert('Unable to load bookings')
    }
  }

  const makePayment = async (bookingId) => {
    try {
      const response = await axios.post(`http://127.0.0.1:8000/api/booking/${bookingId}/pay/`,
        { success: true }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access')}`
        }
      })
      alert(response.data.message)
      fetchBookings()
    } catch (error) {
      alert(JSON.stringify(error.response?.data || 'payment failed'))
    }

  }

  const cancelBooking = async (bookingId) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/api/booking/${bookingId}/cancel/`,
        {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access')}`
        }
      })
      alert('Booking cancelled successfuly')
      fetchBookings()
    } catch (error) {
      alert(JSON.stringify(error.response?.data || 'Cancellation failed'))
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  return (
    <div className='container mt-5'>
      <h2 className='mb-4'>My Trips</h2>

      <div className='row'>
        {bookings.map((booking) => (
          <div className='col-md-6 mb-3' key={booking.id}>
            <div className='card p-3 shadow-sm'>
              <h5> Booking #{booking.id}</h5>

              <p>Flight ID: {booking.flight}</p>
              <p>Seats: {booking.number_of_seats}</p>
              <p>Total Price: ₹{booking.total_price}</p>
              <p>Booking Status: {booking.booking_status}</p>
              <p>Payment Status: {booking.payment_status}</p>
              {booking.payment_status !== 'Paid' && booking.booking_status !== 'Cancelled' && (
                <button className='btn btn-success me-2' onClick={() => makePayment(booking.id)}>
                  Pay Now
                </button>
              )}

              {booking.booking_status !== 'Cancelled' && (
                <button className='btn btn-danger' onClick={() => cancelBooking(booking.id)}>
                  Cancel Booking
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      {bookings.length === 0 && (
        <p className="text-muted">You have no bookings yet.</p>
      )}
    </div>
  )
}

function AdminDashboard() {

  const navigate = useNavigate()

  const [stats, setStats] = useState({})

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/booking/admin-dashboard/',
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('access')}` }
        }
      )
      setStats(response.data)
    } catch (error) {
      console.log(error.response?.status)
      console.log(error.response?.data)
      alert(JSON.stringify(error.response?.data || 'Unable to load admin dashboard'))
    }
  }
  useEffect(() => { fetchStats() }, [])

  return (
    <div className='container mt-5'>
      <h2 className='mb-4'>Admin Dashboard</h2>

      <button className='btn btn-primary mb-4 ms-2' onClick={() => navigate('/flight-management')}>
        Manage Flights
      </button>

      <button className='btn btn-dark mb-4 ms-2' onClick={() => navigate('/user-management')}>
        Manage Users
      </button>

      <div className='row'>
        {Object.entries(stats).map(([key, value]) => (
          <div className='col-md-4 mb-3' key={key}>
            <div className='card shadow-sm p-4'>
              <h6 className='text-muted'>
                {key.replaceAll('_', ' ').toUpperCase()}
              </h6>
              <h3>{value}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function UserManagement() {
  const [users, setUsers] = useState([])

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/accounts/users/', {
        headers: { Authorization: `Bearer ${localStorage.getItem('access')}` }
      })
      setUsers(response.data)
    } catch (error) {
      console.log(error)
      alert('unable to load users')
    }
  }
  useEffect(() => { fetchUsers() }, [])

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/api/accounts/approve/${id}/`, { approval_status: status },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('access')}` }
        }
      )
      alert(`User ${status}`)
      fetchUsers()
    } catch (error) {
      console.log(error.response?.status)
      console.log(error.response?.data)
      alert(JSON.stringify(error.response?.data || error.message))
    }
  }
  return (
    <div className='container mt-5'>
      <h2 className='mb-4'>User Management</h2>

      <div className='table-responsive'>
        <table className='table table-bordered table-striped'>
          <thead className='table-dark'>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.approval_status}</td>
                <td>
                  <button className='btn btn-success btn-sm me-2' onClick={() => updateStatus(user.id, 'Approved')}>
                    Approve
                  </button>

                  <button
                    className='btn btn-danger btn-sm'
                    onClick={() => updateStatus(user.id, 'Rejected')}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function PendingUsers() {
  const [users, setUsers] = useState([])

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/accounts/users/', {
        headers: { Authorization: `Bearer ${localStorage.getItem('access')}` }
      })
      setUsers(response.data)
    } catch (error) {
      alert('Unable to load users')
    }
  }
  useEffect(() => { fetchUsers() }, [])

  return (
    <div className='container mt-5'>
      <h2>User Management</h2>
      {users.map((user) => {
        <div className='card p-3 mb-3' key={user.id}>
          <h5>{user.username}</h5>
          <p>{user.email}</p>
          <p>Status: {user.approval_status}</p>
        </div>
      })}
    </div>
  )
}

function FlightManagement() {

  const [flights, setFlights] = useState([])

  const fetchFlights = async () => {
    try {
      const response = await axios.get(
        'http://127.0.0.1:8000/api/flights/'
      )
      setFlights(response.data)
    } catch (error) {
      console.log(error)
      alert('Unable to load flights')
    }
  }

  useEffect(() => {
    fetchFlights()
  }, [])

  const [formData, setFormData] = useState({
    flight_number: '',
    airline: '',
    source: '',
    destination: '',
    departure_time: '',
    arrival_time: '',
    price: '',
    available_seats: '',
    status: 'On-time'
  })

  const [editId, setEditId] = useState(null)

  const addFlight = async (e) => {
    e.preventDefault()

    try {
      await axios.post(
        'http://127.0.0.1:8000/api/flights/',
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`
          }
        }
      )

      alert('Flight added successfully!')

      setFormData({
        flight_number: '',
        airline: '',
        source: '',
        destination: '',
        departure_time: '',
        arrival_time: '',
        price: '',
        available_seats: '',
        status: 'On-time'
      })

      fetchFlights()

    } catch (error) {
      console.log(error.response?.data)
      alert('Unable to add flight')
    }
  }

  const editFlight = (flight) => {
    setEditId(flight.id)

    setFormData({
      flight_number: flight.flight_number,
      airline: flight.airline,
      source: flight.source,
      destination: flight.destination,
      departure_time: flight.departure_time.slice(0, 16),
      arrival_time: flight.arrival_time.slice(0, 16),
      price: flight.price,
      available_seats: flight.available_seats,
      status: flight.status
    })
  }

  const updateFlight = async (e) => {
    e.preventDefault()

    try {
      await axios.put(
        `http://127.0.0.1:8000/api/flights/${editId}/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`
          }
        }
      )

      alert('Flight updated successfully!')

      setEditId(null)

      setFormData({
        flight_number: '',
        airline: '',
        source: '',
        destination: '',
        departure_time: '',
        arrival_time: '',
        price: '',
        available_seats: '',
        status: 'On-time'
      })

      fetchFlights()

    } catch (error) {
      console.log(error.response?.data)
      alert('Unable to update flight')
    }
  }

  const deleteFlight = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this flight?')

    if (!confirmDelete) return

    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/flights/${id}/`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`
          }
        }
      )

      alert('Flight deleted successfully!')
      fetchFlights()

    } catch (error) {
      console.log(error.response?.data)
      alert('Unable to delete flight')
    }
  }

  return (
    <div className='container mt-5'>
      <h2 className='mb-4'>Flight Management</h2>

      <button type='submit' className='btn btn-dark' onClick={editId ? updateFlight : addFlight}>
        {editId ? 'Update Flight' : 'Add Flight'}
      </button>

      <form className='card p-4 mb-4 shadow-sm'>
        <div className='row'>
          <div className='col-md-6 mb-3'>
            <label>Flight Number</label>
            <input className='form-control' type='text'
              value={formData.flight_number}
              onChange={(e) => setFormData({ ...formData, flight_number: e.target.value })}
            />
          </div>

          <div className='col-md-6 mb-3'>
            <label>Airline</label>
            <input className='form-control' type='text'
              value={formData.airline}
              onChange={(e) => setFormData({ ...formData, airline: e.target.value })}
            />
          </div>

          <div className='col-md-6 mb-3'>
            <label>Source</label>
            <input className='form-control' type='text'
              value={formData.source}
              onChange={(e) => setFormData({ ...formData, source: e.target.value })}
            />
          </div>

          <div className='col-md-6 mb-3'>
            <label>Destination</label>
            <input className='form-control' type='text'
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            />
          </div>

          <div className='col-md-6 mb-3'>
            <label>Departure Time</label>
            <input className='form-control' type='datetime-local'
              value={formData.departure_time}
              onChange={(e) => setFormData({ ...formData, departure_time: e.target.value })}
            />
          </div>

          <div className='col-md-6 mb-3'>
            <label>Arrival Time</label>
            <input className='form-control' type='datetime-local'
              value={formData.arrival_time}
              onChange={(e) => setFormData({ ...formData, arrival_time: e.target.value })}
            />
          </div>

          <div className='col-md-6 mb-3'>
            <label>Price</label>
            <input className='form-control' type='number'
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>

          <div className='col-md-6 mb-3'>
            <label>Available Seats</label>
            <input className='form-control' type='number'
              value={formData.available_seats}
              onChange={(e) => setFormData({ ...formData, available_seats: e.target.value })}
            />
          </div>

        </div>
      </form>

      <div className='table-responsive'>
        <table className='table table-bordered table-striped'>
          <thead className='table-dark'>
            <tr>
              <th>Flight</th>
              <th>Airline</th>
              <th>Source</th>
              <th>Destination</th>
              <th>Price</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {flights.map((flight) => (
              <tr key={flight.id}>
                <td>{flight.flight_number}</td>
                <td>{flight.airline}</td>
                <td>{flight.source}</td>
                <td>{flight.destination}</td>
                <td>₹{flight.price}</td>
                <td>{flight.available_seats}</td>
                <td>{flight.status}</td>
                <td>
                  <button className='btn btn-primary btn-sm'
                    onClick={() => editFlight(flight)}>Edit</button>

                  <button className='btn btn-danger btn-sm ms-2'
                    onClick={() => deleteFlight(flight.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function FlightStatus() {

  const [flightNumber, setFlightNumber] = useState('')
  const [flightData, setFlightData] = useState([])
  const [loading, setLoading] = useState(false)

  const searchStatus = async (e) => {
    e.preventDefault()

    setLoading(true)
    setFlightData([])

    try {
      const response = await axios.get(
        'http://127.0.0.1:8000/api/flights/status/',
        {
          params: { flight_number: flightNumber }
        }
      )

      setFlightData(response.data)

    } catch (error) {
      console.log(error.response?.data)
      alert(error.response?.data?.message || 'Unable to fetch flight status')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='container mt-5'>
      <h2 className='mb-4'>Flight Status Tracking</h2>

      <form onSubmit={searchStatus} className='card p-4 shadow-sm'>
        <label className='form-label'>Flight Number</label>

        <input
          type='text'
          className='form-control mb-3'
          placeholder='Enter flight number (Eg: AI101)'
          value={flightNumber}
          onChange={(e) => setFlightNumber(e.target.value)}
          required
        />

        <button className='btn btn-dark' type='submit' disabled={loading}>
          {loading ? 'Searching...' : 'Check Status'}
        </button>
      </form>

      {flightData.length > 0 && (
        <div className='card p-4 mt-4 shadow-sm'>
          {flightData.map((flight, index) => (
            <div key={index}>
              <h5>{flight.flight_iata || flight.flight_number}</h5>
              <p>Status: {flight.status || 'Not available'}</p>
              <p>Departure: {flight.dep_iata || 'N/A'}</p>
              <p>Arrival: {flight.arr_iata || 'N/A'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/dashboard' element={<Dashboard />} />
      <Route path='/flights' element={<Flights />} />
      <Route path='/my-trips' element={<MyTrips />} />
      <Route path='/admin-dashboard' element={<AdminDashboard />} />
      <Route path='/user-management' element={<UserManagement />} />
      <Route path='/flight-management' element={<FlightManagement />} />
      <Route path='/flight-status' element={<FlightStatus />} />
    </Routes>
  )
}

export default App