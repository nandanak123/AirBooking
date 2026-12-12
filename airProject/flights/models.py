from django.db import models

# Create your models here.

class Flight(models.Model):

    STATUS_CHOICES = [
        ('On-time','On-time'),
        ('Delayed','Delayed'),
        ('Cancelled','Cancelled')
    ]
    flight_number = models.CharField(max_length=20,unique=True)
    airline=models.CharField(max_length=100)
    source=models.CharField(max_length=100)
    destination=models.CharField(max_length=100)
    departure_time=models.DateTimeField()
    arrival_time=models.DateTimeField()
    price=models.DecimalField(max_digits=10,decimal_places=2)
    available_seats=models.PositiveIntegerField()
    status=models.CharField(max_length=20,choices=STATUS_CHOICES,default='On-time')
    created_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.flight_number