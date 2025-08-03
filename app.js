let input = document.querySelector('#input');
let calculate = document.querySelector('#calculate');
let result = document.querySelector('#result');
let displayresult = document.querySelector('#displayresult');
let reset = document.querySelector('#reset');
let refresh = document.querySelector('.refresh');

let mytimer;
let age;

calculate.addEventListener('click', function() {
    age = input.value.trim();
    if (age == "") {
        clearInterval(mytimer);
        let alert = document.querySelector('.alert');
        alert.classList.add('active');
        input.value = "";
        mytimer = setInterval(function() {
        alert.classList.remove('active');
        }, 3000);

    } else if (isNaN(age) == true) {
        clearInterval(mytimer);
        let alert2 = document.querySelector('.alert2');
        alert2.classList.add('active');
        input.value = "";
        mytimer = setInterval(function() {
        alert2.classList.remove('active');
        }, 3000);
    }  else if (age > 90) {
        clearInterval(mytimer);
        let alert3 = document.querySelector('.alert3');
        alert3.classList.add('active');
        input.value = "";
        mytimer = setInterval(function() {
        alert3.classList.remove('active');
        }, 3000);
    } else {
        let answer = document.querySelector('.answer');
        answer.classList.add('active');
        result.classList.add('active');
        let years = 90 - age;
        let weeks = years * 52;
        result.innerHTML = weeks;
        input.value = "";
    }
});

reset.addEventListener('click', function() {
    refresh.click();
})