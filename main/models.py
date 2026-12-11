from django.db import models


class Person(models.Model):

    firstname = models.CharField('Контактное лицо', max_length=70,  null=True)
    Emails = models.CharField('Email', max_length=100,  null=True)
    number = models.CharField('Номер телефона', max_length=12,  null=True)
    adressciry = models.CharField('Населённый пункт', max_length=20,  null=True)
    adresshome = models.CharField('Улица', max_length=120,  null=True)
    home = models.CharField('Дом, корпус, строение', max_length=15,  null=True)
    apartment = models.CharField('Офис, квартира', max_length=6,  null=True)
    Entrance = models.CharField('Подъезд', max_length=3,  null=True)
    Intercom = models.CharField('Домофон или код', max_length=4,  null=True)
    Floor = models.CharField('Этаж', max_length=3,  null=True)
    firstname2 = models.CharField('Контактное лицо', max_length=70,  null=True)
    Emails2 = models.CharField('Email', max_length=100,  null=True)
    number2 = models.CharField('Номер телефона', max_length=12,  null=True)
    adressciry2 = models.CharField('Населённый пункт', max_length=20,  null=True)
    adresshome2 = models.CharField('Улица', max_length=120,  null=True)
    home2 = models.CharField('Дом, корпус, строение', max_length=15,  null=True)
    apartment2 = models.CharField('Офис, квартира', max_length=6,  null=True)
    Entrance2 = models.CharField('Подъезд', max_length=3,  null=True)
    Intercom2 = models.CharField('Домофон или код', max_length=4,  null=True)
    Floor2 = models.CharField('Этаж', max_length=3,  null=True)
    departure = models.CharField('Номер заказа', max_length=13,  null=True)