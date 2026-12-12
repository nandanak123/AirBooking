from django.urls import path
from flights import views

urlpatterns=[
    path('',views.FlightListCreateView.as_view(),name='flight_list_create'),
    path('<int:pk>/',views.FlightDetailView.as_view(),name='flight_detail'),
    path('status/',views.FlightStatusView.as_view(),name='flight_status')
]