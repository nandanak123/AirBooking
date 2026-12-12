from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from accounts.models import User


# Register your models here.

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display=('username','email','approval_status','is_staff')
    list_filter=('approval_status','is_staff')
    search_fields=('username','email')

    fieldsets=UserAdmin.fieldsets+(
        ('Approval Information',{
            'fields':('approval_status',)
         }),
        )