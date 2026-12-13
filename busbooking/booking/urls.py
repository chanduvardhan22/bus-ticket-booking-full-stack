
from django.urls import path
from . import views

urlpatterns = [
    path('buses/', views.get_buses),
    
]
