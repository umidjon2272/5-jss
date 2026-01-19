// let a = 2
// let c = 5
// for (let i = 14; i > 3; i -= 2) {
//     c = c + i - a
//     console.log(c);
// }


// let number = +prompt("Son kiriting");

// if (isNaN(number)) {
//     alert("Iltimos, faqat son kiriting!");
// } else if (number % 2 == 0) {
//     alert("Bu juft son");
// } else {
//     alert("Bu toq son");
// }
// for (let i = 0; i < 5; i++) {

//     for (let j = 0; j < 5; j++) {

//         console.log(i);

//     }
// }
// let n = +prompt(`quylar sonini kiritng`)
// let result = ""
// for (let i = 1; i < n; i++) {
//   result += `${i} qo'ylar `;


//     if (i == 1) {
//         result += `${i} qo'y `;
//     } else {

//     }
// }
// console.log(result);
// let n = +prompt(`Qo'ylar sonini kiriting:`);
// let result = "";


let n = +prompt("Qo'ylar sonini kiriting:");

while (isNaN(n) || n === 0) {
    if (n === 0) {
        n = +prompt("Son kiritmadingiz. Iltimos, son kiriting");
    } else {
        n = +prompt("Notog'ri kiritdingiz. Iltimos, qaytadan kiriting");
    }
}

let result = "";

for (let i = 1; i <= n; i++) {
    if (i === 1) {
        result += `${i} qo'y `;
    } else {
        result += `${i} qo'ylar `;
    }
}

console.log(result);
let kvadrat = +prompt("Kvadrat tomonini kiriting");

while (isNaN(kvadrat) || kvadrat === 0) {
    kvadrat = +prompt("Son kiriting iltimos");
}

let turburchak = "";

for (let i = 0; i < kvadrat; i++) {
    for (let j = 0; j < kvadrat; j++) {
        if (i === 0 || i === kvadrat - 1 || j === 0 || j === kvadrat - 1 || i === j) {
            turburchak += "* ";
        } else {
            turburchak += "  ";
        }
    }
    turburchak += "\n";
}

console.log(turburchak);
