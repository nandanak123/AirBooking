from django.shortcuts import render
from rest_framework.generics import ListCreateAPIView,RetrieveUpdateDestroyAPIView
from rest_framework.permissions import AllowAny,IsAdminUser
from flights.models import Flight
from flights.serializers import FlightSerializer
import requests
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status 


# Create your views here.
class FlightListCreateView(ListCreateAPIView):
    queryset=Flight.objects.all()
    serializer_class=FlightSerializer
    
    def get_permissions(self):
            if self.request.method == 'GET':
                return [AllowAny()]
            return [IsAdminUser()]

    def get_queryset(self):
        queryset=Flight.objects.all()

        source=self.request.query_params.get('source')
        destination=self.request.query_params.get('destination')
        date=self.request.query_params.get('date')
        seats=self.request.query_params.get('seats')

        if source:
            queryset=queryset.filter(source__icontains=source)

        if destination:
            queryset=queryset.filter(destination__icontains=destination)

        if date:
            queryset=queryset.filter(departure_time__date=date)

        if seats:
            queryset=queryset.filter(available_seats__gte=seats)

        return queryset  

    

class FlightDetailView(RetrieveUpdateDestroyAPIView):
    queryset=Flight.objects.all()
    serializer_class=FlightSerializer

    def get_permissions(self):
                if self.request.method == 'GET':
                    return [AllowAny()]
                return [IsAdminUser()]


class FlightStatusView(APIView):
    permission_classes = [AllowAny]

    def get(self,request):
        flight_number=request.query_params.get('flight_number')

        if not flight_number:
            return Response({"error":"Flight number is required"},status=status.HTTP_400_BAD_REQUEST)     

        if not settings.AIRLABS_API_KEY:
            return Response({"error": "AirLabs API key is not configured"},status=status.HTTP_503_SERVICE_UNAVAILABLE)
        
        url = "https://airlabs.co/api/v9/flights"

        params ={'api_key':settings.AIRLABS_API_KEY,'flight_iata':flight_number.strip().upper()}

        try:
            response= requests.get(url,params=params, timeout=15)
            data=response.json()
            
            if response.status_code != 200:
                return Response({"error":"Unable to fetch flight status"},status=status.HTTP_502_BAD_GATEWAY)

            if 'error' in data:
                return Response({"error":"AirLabs API error"},status=status.HTTP_502_BAD_GATEWAY)
            
            flights = data.get('response',[])

            if not flights:
                return Response({"message":"no flight information found"},status=status.HTTP_404_NOT_FOUND)

            return Response(flights)
        
        except requests.RequestException as e:
            print("AIrlabs error type:",type(e).__name__)

            return Response({"error":"Flight status service is unavailable"},status=status.HTTP_503_SERVICE_UNAVAILABLE)
        
        except ValueError:
            return Response({"error":"Invalid response from Airlabs"},status=status.HTTP_502_BAD_GATEWAY)