let son1 = prompt("1chi sonni kiriting")
let amal = prompt("1) + \n2) -")
let son2 = prompt("2chi sonni kiriting")
let num1 = document.querySelector(".num1")
let num2 = document.querySelector(".num2")
let test = document.querySelector(".test")
let btn = document.querySelector(".btn")
let Javobi = document.querySelector(".Javobi")


if (amal == 1) {
    test.textContent = "+"
} else if (amal == 2) {
    test.textContent = "-"
}



num1.textContent = son1
num2.textContent = son2


function Answer() {
    let natija;

    let n1 = Number(son1);
    let n2 = Number(son2);

    if (amal === "1") {
        natija = n1 + n2;
    } else if (amal === "2") {
        natija = n1 - n2;
    }

    Javobi.textContent = natija;
}

btn.addEventListener("click", Answer);















