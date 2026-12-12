from django.contrib import admin
from flights.models import Flight

# Register your models here.
@admin.register(Flight)
class FlightAdmin(admin.ModelAdmin):
    list_display=('flight_number','airline','source','destination','price','available_seats','status')
    list_filter=('status','airline')
    search_fields=('flight_number','source','destination')
