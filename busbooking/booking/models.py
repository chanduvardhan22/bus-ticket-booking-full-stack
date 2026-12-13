from django.db import models

# Create your models here.



class Bus(models.Model):

    name = models.CharField(max_length=100)

    source = models.CharField(max_length=100)

    destination = models.CharField(max_length=100)

    departure_time = models.TimeField()

    price = models.DecimalField(max_digits=8, decimal_places=2)

    def __str__(self):
        return self.name

