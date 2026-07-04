from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class LoginActivity(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    login_time = models.DateTimeField(auto_now_add=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    status = models.CharField(max_length=50, default='Success')

    def __str__(self):
        return f"{self.user.username} - {self.login_time}"

    class Meta:
        db_table = 'LoginActivity'
        ordering = ['-login_time']
