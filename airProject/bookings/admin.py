from django.contrib import admin
from bookings.models import Booking

# Register your models here.

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display=('user','flight','number_of_seats','total_price','payment_status','booking_status')
    list_filter=('payment_status','booking_status')
    search_fields=('user__username','flight__flight_number')