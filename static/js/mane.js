function validateForm() {
    var field = document.getElementById("Departure").value;

    if (field == "") {
        alert("Поле должно быть заполнено!");
        return false;
    }

    var numericPattern = /^[0-9]{13,13}$/;
    if (!numericPattern.test(field)) {
        alert("Поле должно содержать 13 цифр!");
        return false;
    }
    return true;


}