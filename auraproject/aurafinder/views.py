from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .aura_engine import analyze_aura

@api_view(['POST'])
def detect_aura(request):
    image_data = request.data.get('image')
    
    if not image_data:
        return Response(
            {'error': 'No image data provided.'}, 
            status=status.HTTP_400_BAD_REQUEST
        )

    aura_result = analyze_aura(image_data)
    
    if 'error' in aura_result:
        return Response(
            {'error': aura_result['error']}, 
            status=status.HTTP_400_BAD_REQUEST
        )

    return Response(aura_result, status=status.HTTP_200_OK)