from django.urls import path
from accounts import views

urlpatterns=[
    path('register/',views.RegisterView.as_view(),name='register'),
    path('login/',views.CustomTokenObtainPairView.as_view(),name='login'),
    path('approve/<int:pk>/',views.UserApprovalView.as_view(),name='approve_user'),
    path('users/',views.UserListView.as_view(),name='user_list'),
]