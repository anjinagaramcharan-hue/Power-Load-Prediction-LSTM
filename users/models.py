from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class UserRegistrationModel(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile', null=True)
    name = models.CharField(max_length=100, null=True, blank=True)
    mobile = models.CharField(max_length=100, null=True, blank=True)
    locality = models.CharField(max_length=100, null=True, blank=True)
    address = models.CharField(max_length=1000, null=True, blank=True)
    city = models.CharField(max_length=100, null=True, blank=True)
    state = models.CharField(max_length=100, null=True, blank=True)
    status = models.CharField(max_length=100, default='activated') # Changed default to activated for easier testing

    def __str__(self):
        return self.user.username if self.user else self.name

    class Meta:
        db_table = 'UserRegistrations'

class PredictionResult(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    year = models.IntegerField()
    month = models.IntegerField()
    day = models.IntegerField()
    hour = models.IntegerField()
    weekday = models.IntegerField()
    temperature = models.FloatField()
    predicted_load = models.FloatField()
    prediction_time = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Prediction for {self.user.username} - {self.prediction_time}"

    class Meta:
        db_table = 'PredictionResults'
        ordering = ['-prediction_time']