from django.urls import path
from bookings import views

urlpatterns = [
    path('',views.BookingListCreateView.as_view(),name='booking_list_create'),
    path('<int:pk>/cancel/',views.BookingCancelView.as_view(),name='booking_cancel'),
    path('<int:pk>/pay/',views.PaymentView.as_view(),name='booking_payment'),
    path('admin-dashboard/',views.AdminDashboardView.as_view(),name='admin_dashboard'),
]