from django.shortcuts import render
from .forms import PersonForm
from django.shortcuts import redirect

def index(request):
    return render(request, 'main/index.html')

def about(request):
    return render(request, 'main/about.html')

def Services(request):
    return render(request, 'main/Services.html')


def QAA(request):
    return render(request, 'main/QAA.html')


def Offices(request):
    return render(request, 'main/Offices.html')

def Payment(request):
    error = ''
    if request.method == 'POST':
        form = PersonForm(request.POST)
        if form.is_valid():
            # Перенаправление исключает повторную отправку при обновлении страницы.
            form.save()
            return redirect("Payment")
        else:
            error = form.errors
    else:
        form = PersonForm()
    context = {
        'form' : form,
        'error' : error
    }
    return render(request, 'main/Payment.html', context)

def Reserch(request):
    return render(request, 'main/Reserch.html')

def Tracking(request):
    return render(request, 'main/Tracking.html')

