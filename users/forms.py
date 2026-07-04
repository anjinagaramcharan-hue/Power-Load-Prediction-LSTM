from django import forms
from .models import UserRegistrationModel


class UserRegistrationForm(forms.ModelForm):
    class Meta:
        model = UserRegistrationModel
        fields = ['name', 'mobile', 'locality', 'address', 'city', 'state']
        widgets = {
            'name': forms.TextInput(attrs={'maxlength': 100}),
            'mobile': forms.TextInput(attrs={'maxlength': 100}),
            'locality': forms.TextInput(attrs={'maxlength': 100}),
            'address': forms.Textarea(attrs={'rows': 4, 'cols': 22, 'maxlength': 250}),
            'city': forms.TextInput(attrs={'autocomplete': 'off', 'maxlength': 100}),
            'state': forms.TextInput(attrs={'autocomplete': 'off', 'maxlength': 100}),
        }