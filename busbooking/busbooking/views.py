from django.http import HttpResponse
from django.http import JsonResponse
from booking.models import Bus

def about_page(request):
    return HttpResponse("hello world!")
def home(request):
    return JsonResponse({"message":"successful"})





buses = [
    {
        "id": 1,
        "name": "Express Travels",
        "from": "Bangalore",
        "to": "Chennai",
        "time": "08:00 AM",
        "price": 700
    },
    {
        "id": 2,
        "name": "Orange Travels",
        "from": "Bangalore",
        "to": "Chennai",
        "time": "10:00 PM",
        "price": 900
    },
    {
        "id": 3,
        "name": "Green Travels",
        "from": "Hyderabad",
        "to": "Bangalore",
        "time": "09:00 PM",
        "price": 800
    }
]

def search_buses(request):
    source = request.GET.get("from", "").strip()
    destination = request.GET.get("to", "").strip()

    results = []
    for bus in buses:
        if (bus["from"].lower() == source.lower()
        and bus["to"].lower() == destination.lower()):
            results.append(bus)
    

    return JsonResponse({"buses": results})
