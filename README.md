
# AirBooking – Flight Booking Platform

## Project Overview

AirBooking is a full-stack flight booking application developed using React and Django REST Framework.

It allows users to register, search flights, book tickets, make payments, view their trips, and track flight status.

Admins can manage users, approve or reject registrations, manage flights, and monitor booking statistics.

## Technologies Used

### Frontend
- React.js
- Bootstrap
- Axios
- React Router DOM

### Backend
- Python
- Django
- Django REST Framework
- JWT Authentication

### Database
- SQLite

### External API
- AirLabs API for flight status tracking

## Main Features

### User
- User registration and login
- Admin approval before login
- Search available flights
- Book flights
- View My Trips
- Cancel bookings
- Payment status management
- Flight status tracking

### Admin
- Admin dashboard with statistics
- View and approve/reject users
- Add, edit and delete flights
- Manage flight availability and status



## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AirBooking
```

### 2. Backend Setup

```bash
cd airProject

python -m venv env
```

Activate virtual environment:

**Windows**
```bash
env\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py migrate
```

Start Django server:

```bash
python manage.py runserver
```

Backend runs at:
http://127.0.0.1:8000/

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:
http://localhost:5173/


## Environment Variables

Create a `.env` file inside the `airProject` folder.

Add the following variables:

```env
SECRET_KEY=your_django_secret_key
AIRLABS_API_KEY=your_airlabs_api_key
```

Replace the placeholder values with your own credentials.

**Note:** Never upload the `.env` file or secret API keys to GitHub.


## API Endpoints

### Accounts
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/accounts/register/` | User registration |
| POST | `/api/accounts/login/` | User login |
| GET | `/api/accounts/users/` | View users (Admin) |
| PATCH | `/api/accounts/approve/<id>/` | Approve or reject user |

### Flights
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/flights/` | List and search flights |
| POST | `/api/flights/` | Add flight (Admin) |
| GET | `/api/flights/<id>/` | Flight details |
| PUT | `/api/flights/<id>/` | Update flight (Admin) |
| DELETE | `/api/flights/<id>/` | Delete flight (Admin) |
| GET | `/api/flights/status/?flight_number=AI101` | Track flight status |

### Bookings
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/booking/` | View user bookings |
| POST | `/api/booking/` | Create booking |
| PATCH | `/api/booking/<id>/cancel/` | Cancel booking |
| POST | `/api/booking/<id>/pay/` | Process payment |
| GET | `/api/booking/admin-dashboard/` | Admin booking statistics |



## Testing

The following functionalities have been tested:

- User registration and JWT login
- Admin user approval and rejection
- Flight listing, searching and filtering
- Flight creation, update and deletion
- Booking creation and seat availability validation
- Payment success and failure handling
- Booking cancellation
- User and admin dashboards
- Flight status tracking using AirLabs API

## Limitations

- Payment processing is simulated; no real payment gateway is integrated.
- Email notifications currently use Django's console email backend.
- Celery-based asynchronous email processing is not implemented.
- Live flight information depends on AirLabs API availability and data coverage.
