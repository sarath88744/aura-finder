from django.urls import path
from .views import detect_aura

urlpatterns = [
    path('detect-aura/', detect_aura, name='detect_aura'),
]