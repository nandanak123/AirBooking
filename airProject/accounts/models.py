from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.

class User(AbstractUser):

    APPROVAL_CHOICES = [
        ('Pending','Pending'),
        ('Approved','Approved'),
        ('Rejected','Rejected')
    ]

    email = models.EmailField(unique=True)
    approval_status = models.CharField(max_length=20,choices=APPROVAL_CHOICES,default='Pending')

    def __str__(self):
        return self.username