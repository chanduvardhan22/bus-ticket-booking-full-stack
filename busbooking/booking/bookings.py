
from django.http import JsonResponse
from .models import Bus

def get_buses(request):

    buses = Bus.objects.all()

    data = list(buses.values(
        'id',
        'name',
        'source',
        'destination',
        'departure_time',
        'price'
    ))

    return JsonResponse(data, safe=False)

# Create your views here.
