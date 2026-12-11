
$('.order').click(function (e) {

    e.preventDefault();

    var firstName = document.getElementById("id_firstname").value;
    if (firstName === '') {

        alert('Вы не заполнили контактное лицо отправителя.');
        return;
    }


    var Emails = document.getElementById("id_Emails").value;
    if (Emails === '') {

        alert('Вы не заполнили эл.почту отправителя.');
        return;
    } else {

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(Emails)) {

            alert('Неправильный формат эл.почты.');
            return;
        }
    }
     var phoneNumber = document.getElementById("id_number").value;
        if (phoneNumber === '') {

            alert('Вы не заполнили телефон отправителя.');
            return;
        } else {

            var phonePattern = /^\+7\d{10}$/;
            if (!phonePattern.test(phoneNumber)) {

                alert('Вы неправильно ввели номер телефона отправителя (например, +7(XXX)XXX-XX-XX).');
                return;
            }
        }
    var populatedArea = document.getElementById("id_adressciry").value;
    if (populatedArea === '') {

        alert('Вы не заполнили населённый пункт отправителя.');
        return;
    }

    var homeadress = document.getElementById("id_adresshome").value;
    if (homeadress === '') {

        alert('Вы не заполнили улицу отправителя.');
        return;
    }

    var houseNumber = document.getElementById("id_home").value;
    var houseNumberInt = parseInt(houseNumber);

    if (houseNumber === '') {
        alert('Вы не заполнили номер дома отправителя.');
        return;
    } else if (isNaN(houseNumberInt)) {
        alert('Введите корректный номер дома отправителя.');
        return;
    }



    var apartamentNumber = document.getElementById("id_apartment").value;
    if (apartamentNumber === '') {
        alert('Вы не заполнили номер квартиры или дома отправителя.');
        return;
    } else {
        var apartamentNumberInt = parseInt(apartamentNumber);
        if (isNaN(apartamentNumberInt)) {
            alert('Введите номер квартиры или номера дома отправителя.');
            return;
        }
    }

    var EntranceNumber = document.getElementById("id_Entrance").value;
    if (EntranceNumber === '') {
        alert('Вы не заполнили номер подъезда отправителя.');
        return;
    } else {
        var EntranceNumberInt = parseInt(EntranceNumber);
        if (isNaN(EntranceNumberInt)) {
            alert('Введите номер подъезда отправителя.');
            return;
        }
    }

    var IntercomNumber = document.getElementById("id_Intercom").value;
    if (IntercomNumber === '') {
        alert('Вы не заполнили номер домофона или кода отправителя.');
        return;
    } else {
        var IntercomNumberInt = parseInt(IntercomNumber);
        if (isNaN(IntercomNumberInt)) {
            alert('Введите номер домофона или кода отправителя.');
            return;
        }
    }

    var FloorNumber = document.getElementById("id_Floor").value;
    if (FloorNumber === '') {
        alert('Вы не заполнили этаж отправителя.');
        return;
    } else {
        var FloorNumberInt = parseInt(FloorNumber);
        if (isNaN(FloorNumberInt)) {
            alert('Введите число этажа отправителя.');
            return;
        }
    }



// Получатель

    var firstName2 = document.getElementById("id_firstname2").value;
    if (firstName2 === '') {

        alert('Вы не заполнили контактное лицо получателя.');
        return;
    }

    var Emails2 = document.getElementById("id_Emails2").value;
    if (Emails2 === '') {

        alert('Вы не заполнили эл.почту получателя.');
        return;
    } else {

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(Emails2)) {

            alert('Неправильный формат эл.почты.');
            return;
        }
    }
     var phoneNumber2 = document.getElementById("id_number2").value;
        if (phoneNumber2 === '') {

            alert('Вы не заполнили телефон получателя.');
            return;
        } else {

            var phonePattern2 = /^\+7\d{10}$/;
            if (!phonePattern.test(phoneNumber2)) {

                alert('Вы неправильно ввели номер телефона получателя (например, +7(XXX)XXX-XX-XX).');
                return;
            }
        }
    var populatedArea2 = document.getElementById("id_adressciry2").value;
    if (populatedArea2 === '') {

        alert('Вы не заполнили населённый пункт получателя.');
        return;
    }

    var homeadress2 = document.getElementById("id_adresshome2").value;
    if (homeadress2 === '') {

        alert('Вы не заполнили улицу получателя.');
        return;
    }

    var houseNumber2 = document.getElementById("id_home2").value;
    if (houseNumber2 === '') {
        alert('Вы не заполнили номер дома получателя.');
        return;
    } else{
   var houseNumberInt2 = parseInt(houseNumber2);
    if (isNaN(houseNumberInt2)) {
        alert('Введите корректный номер дома получателя.');
        return;
    }
}


    var apartamentNumber2 = document.getElementById("id_apartment2").value;
    if (apartamentNumber2 === '') {
        alert('Вы не заполнили номер квартиры или дома отправителя.');
        return;
    } else {
        var apartamentNumberInt2 = parseInt(apartamentNumber2);
        if (isNaN(apartamentNumberInt2)) {
            alert('Введите номер квартиры или номера дома отправителя.');
            return;
        }
    }

    var EntranceNumber2 = document.getElementById("id_Entrance2").value;
    if (EntranceNumber2 === '') {
        alert('Вы не заполнили номер подъезда получателя.');
        return;
    } else {
        var EntranceNumberInt2 = parseInt(EntranceNumber2);
        if (isNaN(EntranceNumberInt2)) {
            alert('Введите номер подъезда получателя.');
            return;
        }
}

    var IntercomNumber2 = document.getElementById("id_Intercom2").value;
    if (IntercomNumber2 === '') {
        alert('Вы не заполнили номер домофона или кода получателя.');
        return;
    } else {
        var IntercomNumberInt2 = parseInt(IntercomNumber2);
        if (isNaN(IntercomNumberInt2)) {
            alert('Введите номер домофона или кода получателя.');
            return;
        }
}

    var FloorNumber2 = document.getElementById("id_Floor2").value;
    if (FloorNumber2 === '') {
        alert('Вы не заполнили этаж получателя.');
        return;
    } else {
        var FloorNumberInt2 = parseInt(FloorNumber2);
        if (isNaN(FloorNumberInt2)) {
            alert('Введите число этажа получателя.');
            return;
        }
}




    let button = $(this);

    if (!button.hasClass('animate')) {
        button.addClass('animate');
        setTimeout(() => {
            button.removeClass('animate');

        }, 10000);
}
    var formData = $(this).serialize(); // Сериализуем данные формы в строку
  // Устанавливаем задержку в 12 секунд перед отправкой формы
    setTimeout(function() {
        $.ajax({
            url: $(this).attr('action'), // Получаем URL-адрес из атрибута action формы
            method: 'POST', // Отправляем POST запрос
            data: formData, // Передаем сериализованные данные формы
            success: function(response) {
                // Обработка успешного ответа
                console.log('Данные успешно отправлены в базу данных');
            },
            error: function(xhr, status, error) {
                // Обработка ошибки
                console.error('Произошла ошибка:', error);
            }
        });
    }, 12000); // 12 секунд (12000 миллисекунд) задержки

});

