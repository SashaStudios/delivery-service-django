from django.urls import path
from . import views
urlpatterns = [
    path('', views.index, name='home'),
    path('about-us', views.about, name='about'),
    path('Services', views.Services, name='Services'),
    path('Questions-and-answers', views.QAA, name='QAA'),
    path('Offices', views.Offices, name='Offices'),
    path('Payment', views.Payment, name='Payment'),
    path('Reserch', views.Reserch, name='Reserch'),
    path('Tracking', views.Tracking, name='Tracking')
]