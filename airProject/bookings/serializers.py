from rest_framework import serializers
from bookings.models import Booking

class BookingSerializer(serializers.ModelSerializer):
    total_price = serializers.DecimalField(max_digits=10,decimal_places=2,read_only=True)
    class Meta:
        model=Booking
        fields='__all__'
        read_only_fields =['id','user','booking_date','booking_price','payment_status','booking_status']