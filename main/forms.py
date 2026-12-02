# forms.py

from django.forms import ModelForm, TextInput
from .models import Person

class PersonForm(ModelForm):
    class Meta:
        model = Person
        fields = ['firstname', 'Emails', 'number', 'adressciry', 'adresshome', 'home', 'apartment', 'Entrance', 'Intercom', 'Floor',
                  'firstname2', 'Emails2', 'number2', 'adressciry2', 'adresshome2', 'home2', 'apartment2', 'Entrance2', 'Intercom2', 'Floor2']
        widgets = {"firstname": TextInput(attrs={'class': 'form-control'}),
                   "Emails": TextInput(attrs={'class': 'form-control'}),
                   "number": TextInput(attrs={'class': 'form-control'}),
                   "adressciry": TextInput(attrs={'class': 'form-control'}),
                   "adresshome": TextInput(attrs={'class': 'form-control'}),
                   "home": TextInput(attrs={'class': 'form-control'}),
                   "apartment": TextInput(attrs={'class': 'form-control'}),
                   "Entrance": TextInput(attrs={'class': 'form-control'}),
                   "Intercom": TextInput(attrs={'class': 'form-control'}),
                   "Floor": TextInput(attrs={'class': 'form-control'}),
                   "firstname2": TextInput(attrs={'class': 'form-control'}),
                   "Emails2": TextInput(attrs={'class': 'form-control'}),
                   "number2": TextInput(attrs={'class': 'form-control'}),
                   "adressciry2": TextInput(attrs={'class': 'form-control'}),
                   "adresshome2": TextInput(attrs={'class': 'form-control'}),
                   "home2": TextInput(attrs={'class': 'form-control'}),
                   "apartment2": TextInput(attrs={'class': 'form-control'}),
                   "Entrance2": TextInput(attrs={'class': 'form-control'}),
                   "Intercom2": TextInput(attrs={'class': 'form-control'}),
                   "Floor2": TextInput(attrs={'class': 'form-control'}),
                   }
