from django.shortcuts import render
from rest_framework.generics import CreateAPIView,UpdateAPIView,ListAPIView
from rest_framework.permissions import AllowAny,IsAdminUser
from accounts.serializers import RegisterSerializer,UserApprovalSerializer
from accounts.models import User
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework.exceptions import AuthenticationFailed
from django.core.mail import send_mail
from django.conf import settings

# Create your views here.
class RegisterView(CreateAPIView):
    queryset=User.objects.all()
    serializer_class=RegisterSerializer
    permission_classes=[AllowAny]

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)

        if self.user.approval_status != 'Approved':
            raise AuthenticationFailed(
                'Your account is not approved.'
            )
        data['is_staff'] = self.user.is_staff
        return data

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class=CustomTokenObtainPairSerializer

class UserApprovalView(UpdateAPIView):
    queryset=User.objects.all()
    serializer_class=UserApprovalSerializer
    permission_classes=[IsAdminUser]   

    def perform_update(self, serializer):
        user =serializer.save()

        if user.approval_status == "Approved":
            subject = 'Account Approved'
            message = 'Your Airbooking account has been approved.you can now log in.'

        elif user.approval_status == 'Rejected':
            subject ='Account Rejected'
            message = 'Your Airbooking account registration has been rejected' 

        else:
            return 
        
        send_mail(
            subject,
            message,
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            fail_silently=False)       

class UserListView(ListAPIView):
    queryset=User.objects.all().order_by('-id')
    serializer_class=UserApprovalSerializer
    permission_classes=[IsAdminUser]