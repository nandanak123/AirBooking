from django.db import models
from django.conf import settings
from flights.models import Flight

# Create your models here.
class Booking(models.Model):
    PAYMENT_STATUS = [
        ('Pending','Pending'),
        ('Paid','Paid'),
        ('Failed','Failed')
    ]

    BOOKING_STATUS=[
        ('Pending','Pending'),
        ('Confirmed','Confirmed'),
        ('Cancelled','Cancelled')
    ]

    user=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE,related_name='bookings')

    flight=models.ForeignKey(Flight,on_delete=models.CASCADE,related_name='bookings')

    booking_date=models.DateTimeField(auto_now_add=True)
    number_of_seats=models.PositiveIntegerField(default=1)
    total_price=models.DecimalField(max_digits=10,decimal_places=2)
    payment_status=models.CharField(max_length=20,choices=PAYMENT_STATUS,default='Pending')

    booking_status=models.CharField(max_length=20,choices=BOOKING_STATUS,default='Pending')

    def __str__(self):
        return f"{self.user.username} - {self.flight.flight_number}"