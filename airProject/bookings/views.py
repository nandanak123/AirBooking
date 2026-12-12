from django.shortcuts import render
from rest_framework.generics import ListCreateAPIView,UpdateAPIView
from rest_framework.permissions import IsAuthenticated,IsAdminUser
from bookings.models import Booking
from flights.models import Flight
from accounts.models import User
from bookings.serializers import BookingSerializer
from rest_framework.exceptions import ValidationError
from django.db import transaction
from django.db.models import F
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

# Create your views here.
class BookingListCreateView(ListCreateAPIView):
    serializer_class=BookingSerializer
    permission_classes=[IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)
    
    @transaction.atomic
    def perform_create(self, serializer):
        flight = Flight.objects.select_for_update().get(id=serializer.validated_data['flight'].id)
        seats = serializer.validated_data['number_of_seats']

        if seats <= 0 :
            raise ValidationError("Number of seats must be atleast 1")

        if flight.available_seats<seats:
            raise ValidationError('No enough seats available')

        total_price = flight.price * seats
        flight.available_seats -= seats
        flight.save()

        serializer.save(
            user=self.request.user,total_price=total_price
        )

class BookingCancelView(UpdateAPIView):
    queryset=Booking.objects.all()
    serializer_class=BookingSerializer
    permission_classes=[IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)


    def perform_update(self, serializer):
        booking=self.get_object()

        if booking.booking_status == 'Cancelled':
            raise ValidationError('Booking is already cancelled') 

        if booking.payment_status != 'Paid':
            raise ValidationError('Only paid bookings can be cancelled')

        booking.flight.available_seats += booking.number_of_seats
        booking.flight.save()

        serializer.save(booking_status='Cancelled')    


class PaymentView(APIView):
    permission_classes=[IsAuthenticated]

    def post(self,request,pk):
        try:
            booking = Booking.objects.get(id=pk,user=request.user)
        except Booking.DoesNotExist:
            return Response({"error":"Booking not found"},status=status.HTTP_404_NOT_FOUND)

        if booking.booking_status == 'Cancelled':
            return Response({"message":"This booking is already cancelled"},
                            status=status.HTTP_400_BAD_REQUEST)
        
        if booking.payment_status == 'Paid':
            return Response({"message":"Payment already completed"},status=status.HTTP_400_BAD_REQUEST)
        payment_success=request.data.get('success')

        if payment_success is True:
            booking.payment_status = 'Paid'
            booking.booking_status = 'Confirmed'
            booking.save()
            return Response({"message":"Payment successful.","payment_status":booking.payment_status})
        
        elif payment_success is False:
            booking.payment_status = 'Failed'
            booking.booking_status = 'Cancelled'
            booking.flight.available_seats += booking.number_of_seats
            booking.flight.save()

            booking.save()

            return Response({"message":"Payment failed","payment_status":booking.payment_status})

        return Response({"error":"please provide success as true or false"},status=status.HTTP_400_BAD_REQUEST)

class AdminDashboardView(APIView):
    permission_classes = [IsAuthenticated,IsAdminUser]

    def get(self,request):
        data = {
            'total_users':User.objects.count(),
            'pending_users':User.objects.filter(approval_status='Pending').count(),
            'approved_users':User.objects.filter(approval_status='Approved').count(),
            'total_flights':Flight.objects.count(),
            'total_bookings':Booking.objects.count(),
            'confirmed_bookings':Booking.objects.filter(booking_status='Confirmed').count(),
            'cancelled_bookings':Booking.objects.filter(booking_status='Cancelled').count(),
            'paid_payments':Booking.objects.filter(payment_status='Paid').count(),
            'pending_payments':Booking.objects.filter(payment_status='Pending').count()
        }    

        return Response(data)
   