// console.log('Salom dunyo');
// 1-masala (3 ta sonning o'rta arifmetigi);
// const a:number = Number(prompt("a ni kirit"));
// const b:number = Number(prompt("b ni kirit"));
// const c:number = Number(prompt("c ni kirit"));
// let result = (a + b + c)/3;
// console.log(result);

// 2-masala (Kvadratning tomoni):
// const a:number = Number(prompt("Kvadratning tomonini kiriting:"));
// const P = 4 * a;
// console.log(P);

// 3-masala (To'g'ri to'rtburchakning yuzi va perimetri):
// const a = Number(prompt("To'rtburchakning a tomonini kiriting:"));
// const b = Number(prompt("To'rtburchakning b tomonini kiriting:"));
// let S = (a * b);
// let P = 2*(a + b);
// console.log(`To'rtburchakning yuzasi S=${S}`);
// console.log(`To'rtburchakning perimetri P=${P}`);

// 4-masala (Kubning hajmi va to'li sirti yuzasini topish):
// const a = Number(prompt(`Kubning tomonini kiriting:`));
// const V = a*a*a;
// const S = 6 * a**2;
// console.log(`Kubning hajmi V=${V}`);
// console.log(`Kubning to'la yuzasi S=${S}`);

// 5-masala (qiymatlarni almashtirish):
// let A: number = 1;
// let B: number = 2;
// let C: number = 3;
// console.log(`A=${A}, B=${B}, C=${C}`);
// let yangi: number = A;
// A = C;
// C = B;
// B = yangi;
// console.log(`A=${A}, B=${B}, C=${C}`);

// 6-masala
// let a: number = Number(prompt(`Son kiriting`));
// const squre: number = a*a;
// console.log(squre);

// 7-masala: (somni dollarga almashtirish)
// let money: number = Number(prompt(`Almashtirmoqchi bo'lgan so'mingizni kiriting:`));
// let pay: number = money / 11200;
// console.log(`Pulingizni oling: $${pay}`);

// 8-masala:
// let a = 4529;
// let b = 7206;
// let son1 = Math.floor(a / 1000) * (Math.floor(a / 10) % 10);
// let son2 = Math.floor(b / 1000) * (Math.floor(b / 10) % 10);
// console.log(son1);
// console.log(son2);

// 9-masala:
// const a = 1452;
// const b = 4789;
// const num1 = Math.trunc(a / 10) % 10;
// const num2 = Math.trunc(b / 10) % 10;
// console.log(num1, num2);

// 10-masala
// let a: number = 2;
// let a2: number = a * a;
// let a4: number = a2 * a2;
// let a6: number = a4 * a2;
// let a7: number = a6 * a;
// console.log(a7);

// 11-masala:
// let L = prompt(`Necha santimetrni metrga almashtirmoqchisiz ?`);
// let metr = L / 100;
// console.log(`${L} santimetr = ${metr} metr`);

// 12-masala:
// let num: number = Number(prompt(`Uch xonali son kiriting:`));
// console.log('kiritlgan son = ', num);
// console.log('Kiritilgan sonning yuzlar xonasidagi raqami = ', Math.floor(num/100));

// 13-masala:
// let num:number = Number(prompt('Uch xonali son kiriting:'));
// let a:number = Math.floor(num/100);
// let b:number = Math.floor((num / 10) % 10);
// let c:number = (num % 10);
// console.log("Siz kiritgan son =", num);
// console.log("Natija = ", b * 100 + c * 10 + a);

// 14-masala:
// let num: number = Number(prompt("Uch xonali son kiriting:"));
// let a: number = Math.floor(num / 100);
// let b: number = Math.floor((num / 10) % 10);
// let c: number = num % 10;
// console.log("Kiritilgan son =", num);
// console.log("Natija = ", c * 100 + b * 10 + a);

// 15-masala
// let num: number = Number(prompt("To'rt xonali son kiriting"));
// let a:number = Math.floor(num / 1000);
// let b:number = Math.floor((num / 100) % 10);
// let c:number = Math.floor((num / 10) % 10);
// let d:number = num % 10;
// console.log("Kiritilgan son = ", num);
// console.log(a, b, c, d);
// console.log("Natija = ", a * b * c * d);

// 16-masala
// let num:number = Number(prompt('Uch xonali son kiriting:'));
// let a:number = Math.floor(num / 100);
// let b:number = Math.floor((num / 10) % 10);
// let c:number = num % 10;
// console.log("Kiritilgan son =", num);
// console.log("Raqamlar ko'paytmasi =", a * b * c);

// 17-masala:
// let num: number = Number(prompt("Qancha baytligini kiriting:"));
// let res = Math.floor(num / 1024);
// console.log("Kiritilgan = " + num + " bayt");
// console.log(`Natija = ${res} kilobayt`);

// 18-masala:
// let sek: number = Number(prompt('Necha soniyani hisoblamoqchisiz ?'));
// let hour: number = Math.floor(sek / 3600);
// let minute: number = Math.floor((sek - hour * 3600) / 60);
// let secunde: number = sek - hour * 3600 - minute * 60;
// console.log(`${sek} sekund = ${hour} soat ${minute} daqiqa ${secunde} soniya`);

// 19-masala:
// let a: number = 4;
// let b: number = 3;

// a = a + b;
// b = a - b;
// a = a - b;
// console.log("a =", a, "b =", b);

// 20 - masala;
// let x: number = 4567;
// let b: number = Math.floor(x / 1000);
// let res:number = Math.floor((x - b * 1000) / 100);
// console.log("Natija =", res);

// 21 - masala:
// let num: number = 347;
// let c: number = num % 10;
// let b: number = Math.floor(num / 10);
// console.log("Natija =",c * 100 + b);

// 22-masala:
// let a: number = 7;
// let b: number = 0;
// let res: number = (a * 24 * 60) + (b * 60);
// console.log(`Natija = ${res} daqiqa`);

// 23-masala:
// let S: number = Number(prompt("Shaharlar orasidagi masofani ko'rsating"));
// let hour: number = Math.floor(S / 7);
// let minut: number = Math.floor(((S / 7) - hour) * 60);
// let sec: number = Math.round(((((S / 7) - hour) * 60) - minut) * 60);
// console.log(`Siz bu ${S} km masofani ${hour} soat, ${minut} daqiqa, ${sec} soniyada bosib o'tishingiz mumkin.`);

// 24-masala:
// let a: number = 7; // hafta;
// let b: number = 0; // sutka;
// let hour: number = (b * 24 + a * 7 * 24);
// console.log(`Jami soatlar = ${hour} soat`);

// 25-masala:
// let v: number = 750;
// let s: number = 1.8;
// let t: number = Math.round(s * 1024 * 1024 / v);
// console.log(`Jami: ${t} soniyada uzatiladi`);

// 26-masala:
// let sec: number = Number(prompt("Necha soniyani soatga o'tkazishimni xohlaysiz yozing."));
// let hour: number = Math.floor(sec / 3600);
// let minut: number = Math.floor(((sec / 3600) - hour) * 60);
// let secunde: number = Math.round(((((sec / 3600) - hour) * 60) - minut) * 60);
// let res = (`Berilgan ${sec} soniya = ${hour} soat, ${minut} daqiqa, ${secunde} soniyaga teng.`);
// console.log(res);

// 27-masala:
// let sec: number = Number(prompt("soniyani yozing."));
// let day: number = Math.floor(sec / 86400);
// let hour: number = Math.floor(((sec / 86400) - day) * 24);
// let minut: number = Math.floor(((((sec / 86400) - day) * 24) - hour) * 60);
// let secunde: number = Math.round(((((((sec / 86400) - day) * 24) - hour) * 60) - minut) * 60);
// let res = (`Berilgan ${sec} soniya = ${day} kun, ${hour} soat, ${minut} daqiqa, ${secunde} soniyaga teng.`);
// console.log(res);

// 28-masala:
// let num: number = Number(prompt("Uch xonali son yozing:"));
// let a:number = Math.floor(num / 100);
// let b: number = Math.floor((num / 10) % 10);
// let c: number = num % 10;
// let res = a * b * c;
// console.log(`${num} ning raqamlar ko'paytmasi = ${res}`);

// 29-masala: (Aylana uzunligi)
// let R: number = Number(prompt("Aylana radiusini kiriting:"));
// let length: number = 2 * Math.PI *R;
// console.log(`Radiusi ${R} birlikka ega bo'lgan aylana uzunligi L = ${length}`);

// 30-masala:
// let a: number = Number(prompt("Faylning Kbayt lardagi hajmini kiriting."));
// let res: number = a * 1024 / 2;
// console.log(`Faylda ${res} ta belgi bor ekan`);

// 31-masala:
// let num: number = 358;
// let a: number = Math.floor(num / 100);
// let b: number = Math.floor((num / 10) % 10);
// let c: number = num % 10;
// console.log(b * 100 + a * 10 + c);

// 32-masala:
// let num: number = Number(prompt("To'rt xonali son kiriting:"));
// let a = Math.floor(num / 1000) === 3;
// let b = Math.floor(num / 100) % 10 === 3;
// let c = Math.floor(num / 10) % 10 === 3;
// let d = num % 10 === 3;
// console.log(num , a || b || c || d);

// 33-masala:
// let a = 23;
// let b = -43;
// let c = 0;
// let d = 0;
// let f = 76;
// let negative = 0;
// let positive = 0;
// let nol = 0;

// // a ni tekshiradi:
// if (a > 0) {
//     positive += 1;
// } else if (a === 0) {
//     nol += 1;
// } else {
//     negative += 1;
// }

// // b ni tekshiradi:
// if (b > 0) {
//     positive += 1;
// } else if (b === 0) {
//     nol += 1;
// } else {
//     negative += 1;
// }

// // c ni tekshiradi:
// if (c > 0) {
//     positive += 1;
// } else if (c === 0) {
//     nol += 1;
// } else {
//     negative += 1;
// }

// // d ni tekshiradi:
// if (d > 0) {
//     positive += 1;
// } else if (d === 0) {
//     nol += 1;
// } else {
//     negative += 1;
// }
// if (f > 0) {
//     positive += 1;
// } else if (f === 0) {
//     nol += 1;
// } else {
//     negative += 1;
// }
// console.log(nol);
// console.log(positive);
// console.log(negative);

// 34-masala:
// let numMonth: number = Number(prompt("Nechanchi oy ekanligini kiriting:"))
// if (numMonth >= 1 && numMonth <=2 || numMonth === 12) {
//     console.log('Qish fasli');
// } else if (numMonth >= 3 && numMonth <= 5) {
//     console.log('Bahor fasli');
// } else if (numMonth >= 6 && numMonth <= 8) {
//     console.log('Yoz fasli');
// } else if (numMonth >= 9 && numMonth <= 11) {
//     console.log('Kuz fasli');
// } else {
//     console.log('Yilda faqat 12 oy bor.');
// }

// 35 - masala:
// let score: number = Number(prompt("Imtihonda necha ball to'pladingiz?"));
// if (score >= 85 && score <= 100) {
//     console.log("Baho: 5 (a'lo)");
// } else if (score >= 71 && score <= 84) {
//     console.log("Baho: 4 (yaxshi)");
// } else if (score >= 55 && score <= 70) {
//     console.log("Baho: 3 (qoniqarli)");
// } else if (score >= 0 && score <= 54) {
//     console.log("Baho 2 (qoniqarsiz)");
// } else {
//     console.log("Ballar faqat 0 dan 100 gacha");
// }

// 36-masala:
// let a = 1;
// let b = 1;
// let c = 0;
// if (a !== b && b !== c && c !== a) {
//     console.log(a, b, c);
// } else if (a === b && b === c) {
//     console.log("=");
// } else if (a === b && c !== a) {
//     console.log(c);
// } else if ( a === c && a !== b) {
//     console.log(b);
// } else {
//     console.log(a);
// }

// 37-masala:
// let a = 9;
// let b = 13;
// if (a + b >= 10 && a + b <= 19) {
//     console.log(20);
// } else {
//     console.log(`Yig'indi: = ${a + b}`);
// }

// 38-masala:
// let num = 8493;
// let a = Math.floor(num / 1000);
// let b = num % 10;
// if (a === 3 || b === 3) {
//     console.log("Ishtirok etgan");
// } else {
//     console.log("Ishtirok etmagan");
// }

// 39-masala:
// let num = 5;
// if (num > 0) {
//     console.log(num * 15);
// } else if (num < 0) {
//     console.log(Math.abs(num));
// } else {
//     console.log(num);
// }

// 40-masala:
// let num = 0;
// if (num > 0) {
//     console.log(num +1);
// } else if (num < 0) {
//     console.log(Math.abs(num) + 2);
// } else {
//     console.log(num / 100);
// }

// 41-masala:
// let a = 16;
// let b = 21;
// let c = 11;
// if (a >= b + 10 || a >= c +10 || b >= a + 10 || b >= c + 10 || c >= a + 10 || c >= b + 10) {
//     console.log(true);
// } else {
//     console.log(false);
// }

// 42-masala:
// let a = 4;
// let b = 3;
// let result = (a > 2) && (b <= 3);
// console.log(result);

// 43-masala:
// let a = 9;
// let b = 0;
// let c = 1;
// let res = (a > 0 && b > 0) || (a > 0 && c > 0) || (b > 0 && c > 0);
// console.log(res);

// 44-masala:
// let num = 789;
// let a = Math.floor(num / 100);
// let b = Math.floor(num / 10) % 10;
// let c = num % 10;
// let res = (a + 1 === b) && (b + 1 === c);
// console.log(res);

// 45-masala:
// let num = 123;
// let a = Math.floor(num / 100);
// let b = Math.floor(num / 10) % 10;
// let c = num % 10;
// let res = ((a + 1 === b) && (b + 1 === c)) || ((a === b + 1) && (b === c + 1));
// console.log(res);

// 46-masala:
// let num = 102;
// let a = Math.floor(num / 100);
// let b = Math.floor(num / 10) % 10;
// let c = num % 10;
// if ((a > b) && (a > c)) {
//     console.log(a);
// } else if ((b > a) && (b > c)) {
//     console.log(b);
// } else {
//     console.log(c);
// }

// 47-masala:
// const num = 70;
// let a = Math.floor(num / 10);
// let b = num % 10;
// let output;
// let outputSmall;
// switch (a * 10) {
//     case 10:
//         output = "o'n";
//         break;
//     case 20:
//         output = "yigirma";
//         break;
//     case 30:
//         output = "o'ttiz";
//         break;
//     case 40:
//         output = "qirq";
//         break;
//     case 50:
//         output = "ellik";
//         break;
//     case 60:
//         output = "oltmish";
//         break;
//     default:
//         output = "Men faqat 10 dan 60 gacha ayta olaman.";
//         break;
// };
// switch (b) {
//     case 1:
//         outputSmall = "bir";
//         break;
//     case 2:
//         outputSmall = "ikki";
//         break;
//     case 3:
//         outputSmall = "uch";
//         break;
//     case 4:
//         outputSmall = "to'rt";
//         break;
//     case 5:
//         outputSmall = "besh";
//         break;
//     case 6:
//         outputSmall = "olti";
//         break;
//     case 7:
//         outputSmall = "yetti";
//         break;
//     case 8:
//         outputSmall = "sakkiz";
//         break;
//     case 9:
//         outputSmall = "to'qqiz";
//         break;
//     default:
//         outputSmall = "";
//         break;
// }

// console.log(`Siz kiritgan ${num} = ${output} ${outputSmall} yosh`);

// 48-masala: **
// const a = 0;
// const b = -10;
// const c = 17;
// let add;
// let mult;
// if (a > 0 && b > 0 && c > 0) {
//     mult = a * b * c;
//     console.log(mult);
// } else if (a > 0 && b > 0 && c <= 0) {
//     add = a + b;
//     console.log(add);
// } else if (a > 0 && c > 0 && b <= 0) {
//     add = a + c;
//     console.log(add);
// } else if (a <= 0 && b > 0 && c > 0) {
//     add = b + c;
//     console.log(add);
// } else {
//     console.log("Kiritilgan sonlar ichida kamida ikkitasi musbat bo'kganlari yo'q");
// }

// 49-masala:
// let a = 9;
// let b = 9;
// let c = 9;
// let d = -9;

// let max = a;
// let min = a;

// if (b > max) max = b;
// if (c > max) max = c;
// if (d > max) max = d;
// if (b < min) min = b;
// if (c < min) min = c;
// if (d < min) min = d;

// if (a === b && b === c && c === d) {
//     console.log(4 * a);
// } else {
//     console.log(max - min);
// }

// 50-masala:
// let a = -52;
// let b = -52;
// let c = -52;
// let mult;
// if (a !== b && b !== c && a !== c) mult = a * b * c;
// if (a !== b && b === c) mult = a;
// if (a !== b && a === c) mult = b;
// if (c !== b && a === b) mult = c;
// if (a === b && b === c) mult = 0;
// console.log(mult);

// 51-masala:
// let a = 22;
// let b = -22;
// if (a <= 0 || b <= 0) {
//     console.log("sonlar manfiy bo'lmasligi va 0 dan katta bo'lishi kerak");
// } else if (a > 21 && b > 21) {
//     console.log(0);
// } else if (a <= 21 && b < a) {
//     console.log(a);
// } else if (b <= 21 && b > a) {
//     console.log(b);
// } else if (a <= 21 && b > 21) {
//     console.log(a);
// } else {
//     console.log(b);
// }

// 52- masala:
// let A: number = Number(prompt("0 va 50000 orlig'idagi yilni kiriting:"));
// let century;
// if (A > 0 && A < 50000) {
//     century = Math.floor((A - 1) / 100) + 1;
//     console.log(`${century} - asr`);
// } else {
//     console.log("0 va 50000 orlig'idagi yilni kiriting dedimku");
// };

// 53-masala;
// let a = 5;
// let b = 3;
// let c = 3;
// let max = c;
// if (b + c === a) max = a;
// if (a + c === b) max = b;
// if (a + b === max || a + c === max || b + c === max) {
//     console.log(true);
// } else {
//     console.log(false);
// }

// 54-masala;
// let a = 5;
// let b = 26;
// let c = 13;
// let max = a + b;
// if (b + c > max) {
//     max = b + c;
//     console.log(b, c);
// } else if (a + c > max) {
//     max = a + c;
//     console.log(b, c);
// } else {
//     console.log(a, b);
// }

// 55-masala:
// let A = 4;
// let B = 2;
// if (A === B * B) {
//     console.log(`${A} = ${B} ning kvadratiga.`);
// } else if (B === A * A) {
//     console.log(`${B} = ${A} ning kvadratiga.`);
// } else {
//     console.log("Biri boshqasining kvadrati emas.");
// }

// 56-masala:
// let a = 99;
// let b = 46;
// let c = 0;
// let d = 78;
// let f = 51;
// let add = 0;
// if (a > 0 && a % 2 !== 0) add += a;
// if (b > 0 && b % 2 !== 0) add += b;
// if (c > 0 && c % 2 !== 0) add += c;
// if (d > 0 && d % 2 !== 0) add += d;
// if (f > 0 && f % 2 !== 0) add += f;
// console.log(add);

// 57-masala:
// let a = 0;
// let b = -2;
// let c = -3;
// if (a + 1 === b && b + 1 === c || a === b + 1 && b === c + 1) {
//     a *= 2;
//     b *= 2;
//     c *= 2;
//     console.log(a, b, c);
// } else {
//     a = -1 * a;
//     b = -1 * b;
//     c = -1 * c;
//     console.log(a, b, c);
// };

// 58-masala:
// let num = -9;
// if (num > 0) {
//     num += 1;
//     console.log(num);
// } else if (num < 0) {
//     num -= 2;
//     console.log(num);
// } else {
//     num = 10;
//     console.log(num);
// }

// 59-masala:
// let a = 9;
// let b = 2;
// let c = 9;
// let num = 0;
// if (a > 0) num += 1;
// if (b > 0) num += 1;
// if (c > 0) num += 1;
// console.log(num);

// 60-masala:
// let a = -9;
// let b = -16;
// if (a > b) {
//     console.log(a);
//     console.log(b);
// } else if (a < b) {
//     console.log(b);
//     console.log(a);
// } else {
//     console.log("Bu sonlar bir biririga teng.");
// }

// 61-masala:
// let a = 101;
// if (a >= 1 && a < 10 && a % 2 === 0) {
//      console.log(`${a} bu bir xonali juft son`);
// } else if (a >= 1 && a < 10 && a % 2 !== 0) {
//     console.log(`${a} bu bir xonali toq son`)
// } else if (a >= 10 && a < 100 && a % 2 === 0) {
//     console.log(`${a} bu ikki xonali juft son`);
// } else if (a >= 10 && a < 100 && a % 2 !== 0) {
//     console.log(`${a} bu ikki xonali toq son`);
// } else if (a >= 100 && a <= 999 && a % 2 === 0) {
//     console.log(`${a} bu uch xonali juft son`);
// } else if (a >= 100 && a <= 999 && a % 2 !== 0) {
//     console.log(`${a} bu uch xonali toq son`);
// } else {
//     console.log("Faqat 0 dan 999 gacha bo'lgan sonlarni kiriting.");
// }

// 62-masala:
// let a = 5, b = 12, c = 5;
// if ((a > b && b > c) || (a < b && b < c)) {
//     console.log("o'rtadagi son b=" + b);
// } else if ((c > a && a > b) || (c < a && a < b)) {
//     console.log("o'rtadagi son a=" + a);
// } else if ((a > c && c > b) || (a < c && c < b)) {
//     console.log("o'rtadagi son c=" + c);
// } else {
//     console.log("sonlar orasida bir biriga tengi bor");
// }

// 63-masala:
// let a = 8, b = 7, c = 7;
// if (a < b && b < c) {
//     a *= 2;
//     b *= 2;
//     c *= 2;
//     console.log("a = " + a + " b = " + b + " c = " + c);
// } else {
//     a *= -1;
//     b *= -1;
//     c *= -1;
//     console.log("a = " + a + " b = " + b + " c = " + c);
// }

// 64-masal:
// let a = 6, b = 6;
// let add = a + b
// if (a !== b) {
//     a = add;
//     b = add;
//     console.log(a, b);
// } else {
//     a = 0;
//     b = 0;
//     console.log(a, b);
// }

// 65-masala:
// let num = 13;
// if ((num >= 1 && num <= 2) || num === 12) {
//     console.log(num + " - oy Qish fasli");
// } else if (num >= 3 && num <= 5) {
//     console.log(num + " - oy Bahor fasli");
// } else if (num >= 6 && num <= 8) {
//     console.log(num + " - oy Yoz fasli");
// } else if (num >= 9 && num <= 11) {
//     console.log(num + " - oy Kuz fasli");
// } else {
//     console.log("1 yilda 12 oy bor");
// }

// 66-masala:
// let num = 7;
// let day;
// switch (num) {
//     case 1:
//         day = "Dushanba";
//         break;
//     case 2:
//         day = "Seshanba";
//         break;
//     case 3:
//         day = "Chorshanba";
//         break;
//     case 4:
//         day = "Payshanba";
//         break;
//     case 5:
//         day = "Juma";
//         break;
//     case 6:
//         day = "Shanba";
//         break;
//     case 7:
//         day = "Yakshanba";
//         break;
//     default:
//         day = "Haftada 7 kun bor";
//         break;
// };
// console.log(day);

// 67-masala:
// let num = 13;
// let days;
// if (num === 1 || num === 3 || num === 5 || num === 7 || num === 8 || num === 10 || num === 12) {
//     days = 31;
// } else if (num === 4 || num === 6 || num === 9 || num === 11) {
//     days = 30;
// } else if (num === 2) {
//     days = 28;
// } else {
//     days = "Bir yilda 12 oy bor";
// };
// console.log(days);

// 68-masala:
// let age = 40;
// let a = Math.floor(age / 10) * 10;
// let b = age % 10;
// let num;
// let son;

// if (age >= 20 && age <= 69) {
//     switch (a) {
//         case 20:
//             num = "yigirma";
//             break;
//         case 30:
//             num = "o'ttiz";
//             break;
//         case 40:
//             num = "qirq";
//             break;
//         case 50:
//             num = "ellik";
//             break;
//         case 60:
//             num = "oltmish";
//             break;
//         // default:
//         //     num = "20 dan oltmishgacha kiriting.";
//         //     break;
//     };
//     switch (b) {
//         case 1:
//             son = "bir";
//             break;
//         case 2:
//             son = "ikki";
//             break;
//         case 3:
//             son = "uch";
//             break;
//         case 4:
//             son = "to'rt";
//             break;
//         case 5:
//             son = "besh";
//             break;
//         case 6:
//             son = "olti";
//             break;
//         case 7:
//             son = "yetti";
//             break;
//         case 8:
//             son = "sakkiz";
//             break;
//         case 9:
//             son = "to'qqiz";
//             break;
//         default:
//             son = "";
//             break;
// };
//     console.log(`${age} ${num} ${son} yosh`);
// } else {
//     console.log("Faqat 20 dan 69 gacha kiriting.");
// };

// 69-masala:
// for (let a = 0; a <= 100; a += 2) {
//     console.log(a);
// };
// for (let i = 1; i < 100; i += 2) {
//     console.log(i);
// }

// 70-masala:
// let a = 2, b = 10;
// for (let i = 1; i <= b; i++) {
//     console.log(a);
// }

// 71-masala:
// let a = 2, b = 9;
// let sum = 0;
// for (let i = a + 1; i < b; i++) {
//     sum += i;
// };
// console.log(sum);

// 72-masala:
// let a = 10, n = 6;
// let mult = 1;
// for (let i = 1; i <= n; i++) {
//     mult *= a;
// };
// console.log(mult);

// 73-masala:
// let a = 2, b = 5;
// let mult = 1;
// for (let i = a; i <= b; i++) {
//     mult *= i;
// };
// console.log(mult);

// 74-masala:
// let sum = 0;
// let count = 0;
// for (let i = 1; i <= 100; i++) {
//     if (i % 2 !== 0 && i % 3 === 0 && i % 5 !== 0) {
//         sum += i;
//         count += 1;
//         console.log(i);
//     };
// };
// console.log(count);
// console.log(sum);

// // 75-masala:
// let n = 80;
// let mult = 1;
// for (; mult < n;) {
//     mult *= 3
//     console.log(mult);

// };
//  if (mult === n) {
//         console.log("Berilgan son 3 ning darajasi");
// } else {
//         console.log("berilgan son 3 ning darajasi emas");
// }

// 76-masala:
// let a = 40;
// let b = 80;
// let num = 0;

// for (let i = a + 1; i < b; i++) {
//    if (i % 4 === 0) {
//      console.log(i);
//    };
// }

// 77-masala:
// let a = 5;
// let num = 1;

// for (let i = a; i > 0; i--) {
//     num *= i;
// }
// console.log(num);

// 78-masala:
// let a = 5;
// let b = 12;
// let count = 0;

// for (let i = a; i <= b; i++) {
//    console.log(i);
//    count += 1;
// }
// console.log(count);

// 79-masala:
// let a = 10;
// let b = 99;

// for (let i = a; i <= b; i++) {
//    if (Math.floor(i / 10) === 8 || i % 10 === 8) {
//      console.log(i);
//    };
// }

// 80-masala:
// let a = 100;
// let b = 999;

// for (let i = a; i <= b; i++) {
//    if (Math.floor((i % 100) / 10) === 7) {
//      console.log(i);
//    };
// }

// 81-masala:
// let a = 100;
// let b = 999;

// for (let i = a; i <= b; i++) {
//    if (Math.floor(i / 100) === 3 && i % 10 === 3) {
//      console.log(i);
//    };
// }

// 82-masala:
// let a = 100;
// let b = 999;

// for (let i = a; i <= b; i++) {
//    if (Math.floor(i / 100) === i % 10) {
//      console.log(i);
//    };
// }

// 83-masala:
// let a = 10;
// let b = 99;

// for (let i = a; i <= b; i++) {
//    if ((Math.floor(i / 10) + i % 10 === 9) || (Math.floor(i / 10) + i % 10 === 15)) {
//      console.log(i);
//    };
// }

// 84-masala:
// let a = 100;
// let b = 999;

// for (let i = a; i <= b; i++) {
//    if (Math.floor(i / 100) + Math.floor((i % 100) / 10) + i % 10 === 20) {
//      console.log(i);
//    };
// }

// 85-masala:
// let a = 100;
// let b = 999;
// let count = 0;

// for (let i = a; i <= b; i++) {
//    if (i % 3 === 0 && i % 5 === 0) {
//      count += 1;
//    };
// }
// console.log(count);

// 86-masala:
// let a = 10;
// let b = 99;

// for (let i = a; i <= b; i++) {
//    if (Math.floor(i / 10) + i % 10 > 12) {
//     console.log(i);
//    };
// }

// 87-masala:
// let price = 47000;
// let weight = 1;

// for (let i = 10; i <= 20; i++) {
//    weight = price * i / 10;
//    console.log(weight);
// }

// 88-masala:
// let a = 0, N = 10;

// for (let i = a; i <= N; i++) {
//     console.log(Math.sqrt(i));
// }

// 89-masala:
// let a = 4, b = 7;
// let mult = 1;

// for (let i = a; i <= b; i++) {
//     mult *= i;
//     console.log(mult);
// }

// 90-masala:
// let price = 56000;
// let mult = 1;

// for (let i = 1; i <= 10; i++) {
//     mult = i * price / 10;
//     console.log(mult);
// }

// // 91-masala:
// let num: number = 9999999999999;
// let n = num;
// let count = 0;

// if (n === 0) {
//     count = 1;
// } else {
//     while (n > 0) {
//     n = Math.floor(n / 10);
//     count++;
// }
// }
// console.log(count);

// 92-masala:
// let a = 2, b = 6;
// let result = "";

// for (let i = a + 1; i < b; i++) {
//     for (let j = 0; j < i; j++) {
//         result += i + " ";
//     }
// }
// console.log(result);

// 93-masala:
// let n = 789;
// let c = 0;

// while (n > 0) {               // 789 > 0; true       // 78 > 0; true         // 7 > 0               // 0 > 0; false
//     let i = n % 10;           // i = 9;              // i = 8                // i = 7;
//     c = c * 10 + i;           // c = 0 * 10 + 9 = 9; // c = 9 * 10 + 8 = 98; // 98 * 10 + 7 = 987;
//     n = Math.floor(n / 10);   // n = 78;             // n = 7;               //  n = 0;
// }
// console.log(c);

// let num = 357;
// let c = 0;
// for (let i = num; i > 0; i = Math.floor(i / 10)) { // 1) i = 4567; 4567 > 0;
//     let raqam = i % 10;                            //    raqam = 4567 % 10 = 7;
//     c = c * 10 + raqam;                            // c = 0 * 10 + 7 = 7;
// }                                                  // i = Math.floor(4567 / 10) = 456;
//                                                     //  2) i = 456; 456 > 0;
//                                                     //  raqam = 456 % 10 = 6;
//                                                     //  c = 7 * 10 + 6 = 76;
//                                                     //  i = 45;
//                                                     // 3) i = 45; 45 > o;
//                                                     //      raqam = 45 % 10 = 5;
//                                                     //      c = 76 * 10 + 5;
//                                                     //      i = 4;
//                                                     //  4) i = 4; 4 >  0;
//                                                     //      raqam = 4 % 10 = 4;
//                                                     //      c = 765 * 10 + 4 = 7654;
//                                                     //      i = Math.floor(4 / 10) = 0;
//                                                     //  5) i = 0; 0 > 0: false
// console.log(c);

// 94 - masala:
// let N = 5;
// let sum = "";
// for (let i = 0; i < N; i++) {
//     sum += N + " ";
// }
// console.log(sum);

// 95-masala:
// let n = 10;
// let S = 1;
// for (let i = 1; i <= n; i++) {
//     S *= (1 + i / 10);
// }
// console.log(`S = ${S}`);

// 96-masala:
// let count = 0;
// while (true) {
//     let num: number = Number(prompt("Son kiriting, msnfiy son bo'lsa to'xtaydi."));

//     if (num < 0) {
//         break;
//     }

//     if (num % 5 === 0) {
//         count += 1;
//         console.log(num);
//     }
// }
// console.log(count);

// 97-masala:
// let n = 999999999;
// let sum = 0
// let count = 0;

// for (let i = n; i > 0; i = Math.floor(i / 10)) {
//     sum += i % 10;
//     count++;
// }
// console.log(n, sum, count);

// // 98-masala:
// let num = 569;
// let count = false;

// while (num > 0) {
//     let i = num % 10;
//     if (i === 5) {
//         count = true;
//         break;
//     }
//     num = Math.floor(num / 10);
// }

// if (count) {
//     console.log(`5 raqami bor`);

// } else {
//     console.log(`5 raqami yo'q`);

// }

// let n = 789;
// let a = 0;

// for (let i = n; i > 0; i = Math.floor(i / 10)) {
//     let num = i % 10;
//     a = a * 10 + num;
// }
// console.log(a);

// // 100- masala:
// let n = 25;
// let k = 5;
// let floor = 0;

// while (n > 0) {
//      n = n - k;
//      floor++;
//         if (n < k) {
//         break;
// }
// }
// console.log(floor, n);

// 101-masala:
// let n = 97777;
// let num = false;

// while (n > 0) {
//     let i = n % 10;
//     if (i % 2 === 0) {
//         num = true;
//         break;
//     }
//     n = Math.floor(n / 10);
// }
// if (num) {
//     console.log('bor');

// } else {
//     console.log("yo'q");

// }

// 102-masala:
// let N = 5;
// let result = "";

// for (let i = 1; i < N; i++) {
//     let res = "";
//     for (let j = 1; j <= i; j++) {
//         res += i + " ";
//     }
//     console.log(res);
// }
// for (let i = 1; i <= N; i++) {
//     result += i + " ";
// }
// console.log(result);

// 102-masala:
// let N = 5;
// let result = "";

// for (let i = N - 1; i >= 0; i--) {
//     let res = "";
//     let letter = String.fromCharCode(65 + i);
//     for (let j = i; j >= 0; j--) {
//         res += letter + " ";
//     }
//     console.log(res);
// }

// // masala-104;
// let N = 5;
// let sum = "";

// for (let i = 1; i <= N; i++) {
//     sum += i;
//     console.log(sum);
// }

// // 105-masala;
// let N = 5;

// for (let i = N; i > 0; i--) {
//     let line = "";
//     for (let j = 1; j < i; j++) {
//         line += " ";
//     }

//     for (let k = i; k <= N; k++) {
//         line += k;
//     }
//     console.log(line);
// }

// // 106-masala;
// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let line = "";
//     for (let j = 1; j < i; j++) {
//         line += "  ";
//     }

//     for (let k = i; k <= i; k++) {
//         line += k;

//     }
//     console.log(line);
// }

// // 107-masala:
// let N = 5;

// for (let i = N; i > 0; i--) {
//     let line = "";
//     for (let j = 1; j <= N - i; j++) {
//         line += "  ";
//     }
//     for (let k = i; k <= i; k++) {
//         line += i;
//     }
//     console.log(line);

// }

// 108-masala:
// let N = 31;
// let count = 0;
// for (let i = 1; i <= N; i++) {
//     if (N % i === 0) {
//         count++;
//     }
// }

// console.log(count > 2 ? "Murakkab son" : "Tub son");

// 109-masala:
// let N = 30;
// let count = 0;
// for (let i = 1; i <= N; i++) {
//     if (N % i === 0) {
//         count++;
//     }
// }

// console.log(count > 2 ? "Murakkab son" : "Tub son");

// #while-110:
// let a = 2;
// let b = 9;

// while (a <= b) {
//     console.log(a + " karra jadvali:");
//     let i = 1;
//     while (i <= b) {
//         console.log(`${a} x ${i} = ${a * i}`);
//         i++;
//     }
//     console.log("------------");
//     a++;
// }

// #while-111:
// let a = 1, b = 9;

// while (a < b) {
//     console.log(a + " karra jadvali");
//     let i = 1;
//     while (i <= b) {
//         console.log(`${a} x ${i} = ${a * i}`);
//         i++
//     }
//     console.log("-----------");
//     a += 2;
// }

// #while-112:
// let a = 2, b = 9;

// while (a <= b) {
//     console.log(a + " karra jadvali");
//     let i = 1;
//     while (i <= b) {
//         console.log(`${a} x ${i} = ${a * i}`);
//         i++
//     }
//     console.log("----------");
//     a += 2;
// }

// ichi bo'sh rombik
// let n = 5;

// for (let i = 1; i <= n; i++) {
//     let row = "";

//     for (let space = 1; space <= n - i; space++) {
//         row += " ";
//     }

//     for (let star = 1; star <= 2 * i - 1; star++) {
//         if (star === 1 || star === 2 * i - 1) {
//             row += "*";
//         } else {
//             row += " ";
//         }
//     }

//     console.log(row);
// }

// for (let i = n - 1; i >= 1; i--) {
//     let row = "";

//     for (let space = 1; space <= n - i; space++) {
//         row += " ";
//     }

//     for (let star = 1; star <= 2 * i - 1; star++) {
//         if (star === 1 || star === 2 * i - 1) {
//             row += "*"
//         } else {
//             row += " ";
//         }
//     }
//     console.log(row);

// }

// 113-masala:

// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let space = 1;space <= N;space++) {
//         if (i % 2 === 0 && space % 2 === 0) {
//             row += "  ";
//         } else {
//             row += "* ";
//         }
//     }

//     console.log(row);

// }

// // 114-masala:
// let N = 4;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let star = 1; star <= N; star++) {
//         if (i === 1 || i === N || star === 1 || star === N) {
//             row += "* ";
//         } else {
//             row += "  ";
//         }
//     }
//     console.log(row);

// }

// 115-masala:
// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let star = 1; star <= N; star++) {
//         if (star === 1 || star === N || i === (N + 1) / 2) {
//             row += "* ";
//         } else {
//             row += "  ";
//         }
//     }
//     console.log(row);

// }

// // 116-masala:
// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let row = "";
//     for (let star = 1; star <= N; star++) {
//         if (star === i || i + star === N + 1) {
//             row += "* ";
//         } else {
//             row += "  ";
//         }
//     }
//     console.log(row);
// }

// // 117-masala:
// let N: number = Number(prompt("Son kiriting:"));

// for (let i = N; i >= 1; i--) {
//     let row = "";

//     for (let j = i; j <= N; j++) {
//         row += i + " ";
//     }
//     console.log(row);

// }

// // 118-masala:
// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let space = 1; space <= N; space++) {
//         if (space === (N + 1) / 2 || i === (N + 1) / 2) {
//             row += "  ";
//         } else {
//             row += "* ";
//         }
//     }
//     console.log(row)
// }

// // 119-masala:
// let N = 5;

// for (let i = N; i >= 1; i--) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         row += "* ";
//     }

//     console.log(row);
// }

// // 120-masala:
// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let star = 1; star <= N; star++) {
//         if (i + star >= N + 1) {
//             row += " *";
//         } else {
//             row += "  ";
//         }
//     }
//     console.log(row)
// }

// // 121-masala:
// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let space = 1; space < i; space++) {
//             row += "  ";
//         }

//     for (let j = i; j <= N; j++) {
//         row += "* ";
//     }
//     console.log(row);
// }

// // 122-masala:
// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let j = 1; j <= N; j++) {
//         if (i === 1 || j === 1 || j === i || i === N || j === N) {
//             row += "*  ";
//         } else {
//             row += "   ";
//         }
//     }
//     console.log(row);
// }

// // 123-masala:
// let a = 12, b = 20;
// let min = Math.min(a, b);

// for (let i = min; i > 0; i--) {
//     if (a % i === 0 && b % i === 0) {
//         console.log(i);
//         break;
//     }
// }

// // 124-masala:
// let count = 0;

// while (true) {
//     let num: number = Number(prompt("Musbat bo'lmagan son kiritsangiz to'xtaydi"));

//     if (num > 0) {
//         count++;
//     } else {
//         console.log(num);
//         break;
//     }
//     console.log(num);
// }
// console.log(count);

// // 125-masala:
// let a = 3, b = 9;
// let max = Math.max(a, b);

// for (let i = max; i > 0; i++) {
//     if (i % a === 0 && i % b === 0) {
//         console.log(i);
//         break;
//     }
// }

// // 126-masala:
// let a = 14, b = 21;
// let min = Math.min(a, b);
// let ekuk ;

// for (let i = min; i > 0; i--) {
//     if (a % i === 0 && b %  i === 0) {
//         console.log(`EKUB = ${i}`);
//         ekuk = a * b / i
//         console.log(`EKUK = ${ekuk}`);
//         break;
//     }
// }

// // 127-masala:
// let n = 7;
// let S = 0;

// for (let i = 1; i <= n; i++) {
//     S += 1 / i;
// }

// console.log(S);

// // 128-masala:
// let a = 2, b = 6;

// for (let i = a + 1; i < b; i++) {
//     for (let j = 1; j <= i; j++) {
//         console.log(i);
//     }
// }

// // 129-masala:
// let n = 5;

// for (let i = 1; i <= n; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         row += "@ ";
//     }
//     console.log(row);

// }

// // 130-masala:

// // 131-masala:
// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let j = 1; j <= N; j++) {
//         if (j === i || j + i === N + 1) {
//             row += `${N} `;
//         } else {
//             row += "  "
//         }
//     }
//     console.log(row);

// }

// // 132-masala:
// let N = 3;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let j = 1; j <= N; j++) {
//         if (i === 1 || j === 1 || i === N || j === N) {
//             row += `${N} `;
//         } else {
//             row += "  ";
//         }
//     }
//     console.log(row);
// }

// // 133-masala:
// let N = 5;

// for (let i = 1; i <= N; i++) {
//     let row = "";

//     for (let j = 1; j <= N; j++) {
//         if (i === 1 || i === N || j === i || j + i === N + 1) {
//             row += "*  ";
//         } else {
//             row += "   ";
//         }
//     }
//     console.log(row);
// }

// // 134-masala:
// let sum = 0;

// while (true) {
//     let num: number = Number(prompt("0 kiritsangiz to'xtaydi"));
//     if (num > 0) {
//         sum += num;
//     } else if (num === 0) {
//         console.log(num);
//         console.log(sum);
//         break;
//     }
//     console.log(num);
// }

// // 135-masala:
// let str = "C++ lang**23sdsd*";
// let count = 0;

// for (let ch of str) {
//     if (ch === "*") {
//         count++;
//     }
// }
// console.log(count);

// for (let i = 0; i < str.length; i++) {
//     if (str[i] === "*") {
//         count++;
//     }
// }
// console.log(count);

// // 136-masala:
// let str = "=";
// let upperStr = str.toUpperCase();
// let lowerStr = str.toLowerCase();

// if (upperStr === lowerStr) {
//     console.log('harf emas');

// } else if (str === lowerStr) {
//     console.log('Kichik harf');

// } else if (str === upperStr) {
//     console.log('Katta harf');

// }

// // 137-masala:
// let a = 4, b = 5, c = 6, d = 9, e = 56;
// let max = Math.max(a, b, c, d, e);

// if (a === max) {
//     console.log(Math.max(b, c, d, e));
// } else if (b === max) {
//     console.log(Math.max(a, c, d, e));
// } else if (c === max) {
//     console.log(Math.max(a, b, d, e));
// } else if (d === max) {
//     console.log(Math.max(a, b, c, e));
// } else {
//     console.log(Math.max(a, b, c, d));
// }

// // // 138-masala:
// let str = "dff7883h-9d";
// let num = "";

// for (let i = 0; i < str.length; i++) {
//     let ch = str.charAt(i);

//     if (ch >= '0' && ch <= "9") {
//         num += ch;
//     }
// }
// console.log(num);

// // 139-masala:
// let num = 78.8;
// console.log(Math.round(num));
// console.log(Math.floor(num + 0.5));

// // 140-masala:
// let num = 87.8;
// let result = num - Math.floor(num);
// if (num >= 1 && result === 0) {
//     console.log("Natural son");
// } else {
//     console.log("Natural son emas");
// }

// // 141-masala:
// let str = "Salom";
// let i = 2;
// console.log(str[i]);

// // 142-masala:
// let str = "Assalomu Alaykum";
// let count = 0;

// for (let i = 0; i <= str.length; i++) {
//     if (str[i] === "A") {
//         count++;
//     }
// }
// console.log(count);

// // 143-masala:
// let str: string = String(prompt("So'z yozing"));
// let result: string = "";

// for (let i = 0; i < str.length; i++) {
//     if (str[i] === "a") {
//         result += "b";

//     } else if (str[i] === "b") {
//         result += "d";
//     } else {
//         result += str[i];
//     }
// }
// console.log(result);

// // 144-masala:
// let str: string = "Foundation-F296-V5";
// let count: number = 0;

// for (let i = 0; i < str.length; i++) {
//     if (str[i] === "5") {
//         count++;
//     }
// }
// console.log(count);

// // 145-masala:
// let n = 6;
// let max = -Infinity;
// let min = Infinity;

// for (let i = 0; i < n; i++) {
//   let num: number = Number(prompt(`${i + 1} - sonni kiriting:`));
//   console.log(num);
//   if (num > max) {
//     max = num;
//   }
//   if (num < min) {
//     min = num;
//   }
// }
// console.log(min, max);

// // 146-masala:
// function squreCube(num: number) {
//     console.log(num ** (1 / 2));
//     console.log(num ** (1 / 3));
// }
// squreCube(64);

// // 147-masala:
// let str = "SlomDunyo Hammga salom123984kjfd";
// console.log(str.charAt(0), str.charAt(str.length - 1));

// // masala-148:
// let str = "FoundjKtionFdfgjk945583447****__+==----------------";
// let strUpper = str.toUpperCase();
// let strLower = str.toLowerCase();
// // console.log(strLower);

// let countNum = 0;
// let countLet = 0;

// for (let i = 0, j = 0; i < strUpper.length, j < strLower.length; i++, j++) {
//   if (strUpper[i] !== strLower[j]) {
//     countLet++;
//   }
//   if (Number(strUpper[i]) >= 0 || Number(strUpper[i]) <= 9) {
//     countNum++;
//   }
// }
// if (countLet + countNum === str.length / 2) {
//   console.log("Ok");
// } else {
//   console.log("Error");
// }

// // 149-masala:
// let str: string = "Fou***nDatioN-F-296";
// let text: string = "";

// for (let i = 0; i < str.length; i++) {
//   if (str[i]!.toLowerCase() !== str[i]) {
//     text += str[i];
//   }
// }
// let res = text.slice(-2);
// console.log(res);

// // masala-150:
// let str: string = "Foundation F-296";
// console.log(str.toUpperCase());

// // // masala-151:
// let str: string = "Foundation F-296";
// let text: string = "";

// for (let i = 0; i < str.length; i++) {
//   if (str[i] !== str[i].toUpperCase()) {
//     text += str[i];
//   }
// }
// let res: string = text.slice(0, 4);
// console.log(res);

// // 152-masala:
// let str = "BTGr-7978kjlkljlj00";
// let count = 0;

// for (let i = 0; i < str.length; i++) {
//   if (Number(str[i]) >= 0 || Number(str[i]) <= 9) {
//     count++;
//   }
// }
// if (count > 8) {
//   console.log("PDP");
// } else {
//   console.log("ACADEMY");
// }

// // 153-masala:
// let str = "Foundaton-F296-F298";
// let summ = 0;
// for (let i = 0; i < str.length; i++) {
//   if (Number(str[i]) >= 0 || Number(str[i]) <= 9) {
//     summ += +Number(str[i]);
//   }
// }
// console.log(summ);

// // 154-masala:
// let year = 2000;
// if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
//   console.log("Kabisa yili");
// } else {
//   console.log("Kabisa yili emas");
// }

// // 155-masala:
// let str = "Foundaton-F296-F298";
// let countUpperLetters = 0;
// let countNumbers = 0;
// let countLowerLetters = 0;

// for (let i = 0; i < str.length; i++) {
//   if (str.charCodeAt(i) >= 65 && str.charCodeAt(i) <= 90) {
//     countUpperLetters++;
//   } else if (str.charCodeAt(i) >= 97 && str.charCodeAt(i) <= 122) {
//     countLowerLetters++;
//   } else if (str.charCodeAt(i) >= 48 && str.charCodeAt(i) <= 57) {
//     countNumbers++;
//   }
// }
// console.log(
//   `Katta harflar ${countUpperLetters} ta kichik harflar ${countLowerLetters} ta va sonlar ${countNumbers} ta.`
// );

// // 156-masala:
// let n = 100;
// let summ = 0;
// let str = "";
// for (let i = 1; i < n; i++) {
//   if (n % i === 0) {
//     summ += i;
//   }
// }
// if (summ === n) {
//   str = "Mulammal son";
// } else {
//   str = "Mukammal emas";
// }
// console.log(str);

// // 157-masala:
// let str = "Foundation-F296-F298";
// //  str = "foundation-f296-f298";
// //  str = "FOUNDATION-F296-F298";
// let newStr = "";
// for (let i = 0; i < str.length; i++) {
//   if (str.charCodeAt(i) >= 65 && str.charCodeAt(i) <= 90) {
//     newStr += String.fromCharCode(str.charCodeAt(i) + 32);
//   } else if (str.charCodeAt(i) >= 97 && str.charCodeAt(i) <= 122) {
//     newStr += String.fromCharCode(str.charCodeAt(i) - 32);
//   } else {
//     newStr += str[i];
//   }
// }
// console.log(newStr);

// // 158-masala:
// let str = "Fa.8la*";
// let countLet = 0;
// let star = 0;
// let countNumbers = 0;

// if (str.length >= 8) {
//   for (let i = 0; i < str.length; i++) {
//     if (str.charCodeAt(i) >= 97 && str.charCodeAt(i) <= 122) {
//       countLet++;
//     }
//     if (str[i] === "*") {
//       star++;
//     }
//     if (Number(str[i]) >= 0 && Number(str[i]) <= 9) {
//       countNumbers++;
//     }
//   }
// }

// if (countLet >= 1 && star >= 1 && countNumbers >= 1) {
//   console.log("password ishonchli.");
// } else {
//   console.log("password ishonchsiz qaytadan kiriting.");
// }

// // 159-masala:
// let str = "Fondation_F296";
// let text = "";

// for (let i = 0; i < str.length; i++) {
//   if (str.charCodeAt(i) >= 65 && str.charCodeAt(i) <= 90) {
//     text += "*";
//   } else {
//     text += str[i];
//   }
// }
// console.log(text);

// // 160-masala:
// let a = 9, b = 12;
// let c = Math.sqrt(a * a + b * b);
// let S = (a * b) / 2;
// let P = (a + b) * 2;
// console.log(c, S, P);

// // 161-masala:
// let Str = "Foundation-F-296";
// let count = 0;

// for (let i = 0; i < Str.length; i++) {
//   if (
//     (Str.charCodeAt(i) >= 65 && Str.charCodeAt(i) <= 90) ||
//     (Str.charCodeAt(i) >= 97 && Str.charCodeAt(i) <= 122)
//   ) {
//     count++;
//   }
// }
// console.log(count);

// // 162-masala:
// let N = 64;
// let str = `Bo'la olmaydi`;

// if (N > 0) {
//   for (let i = 1; i * i <= N; i++) {
//     if (i * i === N) {
//       str = `Bo'la oladi ${i} va ${-i} ning`;
//     }
//   }
// }
// console.log(str);

// // 163-masala:
// let str = "Salom Hammga HurmatliF-926 talabalari****";
// let text = "";
// for (let i = 0; i < str.length; i++) {
//   if (
//     (str.charCodeAt(i) !== 32 && str.charCodeAt(i) < 65) ||
//     (str.charCodeAt(i) > 90 && str.charCodeAt(i) < 97) ||
//     str.charCodeAt(i) > 122
//   ) {
//     text += str[i];
//   }
// }
// console.log(text);

// // 164-masala:
// let S = -3;
// let n = 2;
// let cube = 1;

// for (let i = 0; i < n; i++) {
//   cube *= S;
// }
// console.log(cube);

// // 165-masala:
// let n = 17;
// let k = 5;
// let butun = 0;

// while (n > k) {
//   n -= k;
//   butun++;
// }
// console.log(n, butun);

// // 166-masala:
// let str = "Foundation F-296";
// let res = "";

// for (let i = str.length - 1; i >= 0; i--) {
//   res += str[i];
// }
// console.log(res);

// // 167-masala:
// let str = "SSSSSfgg****";
// let countLowerLetters = 0;
// let countUpperLetters = 0;

// for (let i = 0; i < str.length; i++) {
//   if (str.charCodeAt(i) >= 65 && str.charCodeAt(i) <= 90) {
//     countUpperLetters++;
//   }
//   if (str.charCodeAt(i) >= 97 && str.charCodeAt(i) <= 122) {
//     countLowerLetters++;
//   }
// }

// if (countUpperLetters > countLowerLetters) {
//   console.log("PDP");
// } else {
//   console.log("AKADEMY");
// }

// // 168-masala:
// let a = 3;
// let b = 11;
// if (a == 7 || b == 7 || a + b == 7 || a - b == 7 || b - a === 7) {
//   console.log(true);
// } else {
//   console.log(false);
// }

// // 169-masala:
// let str = "SalomHammagaFoundation-296-Guruhi9999####(((|||????";
// let text = "";

// for (let i = 0; i < str.length; i++) {
//   if (Number(str[i]) >= 0 && Number(str[i]) <= 9) {
//     text += "";
//   } else {
//     text += str[i];
//   }
// }
// console.log(text);

// // 170-masala:
// let a = 6, b = 8;
// console.log(Math.sqrt(a * b), (a + b) / 2);

// // 171-masala:
// for (let i = 1111; i <= 9999; i += 2) {
//   if (
//     (i % 10) % 2 == 1 &&
//     (Math.floor(i / 10) % 10) % 2 == 1 &&
//     (Math.floor(i / 100) % 10) % 2 == 1 &&
//     Math.floor(i / 1000) % 2 == 1
//   ) {
//     console.log(i);
//   }
// }

// // 172-masala:
// let a = 6,
//   b = 5,
//   c = 7,
//   d = -10;
// let max = Math.max(a, b, c, d);
// let min = Math.min(a, b, c, d);
// let second;

// if (a === min) {
//   second = Math.min(b, c, d);
// }
// if (b === min) {
//   second = Math.min(a, c, d);
// }
// if (c === min) {
//   second = Math.min(b, a, d);
// }
// if (d === min) {
//   second = Math.min(b, a, c);
// }
// let midle = a + b + c + d - min - max - second;
// console.log(max, midle, second, min);

// let s = 32;
// let n = 5;
// let x = s / n;
// let t = 0.0001;
// while (true) {
//   let x_old = x;
//   let mult = 1;

//   for (let i = 0; i < n - 1; i++) {
//     mult *= x;
//   }

//   x = ((n - 1) * x + s / mult) / n;
//   if (x_old - x < t) {
//     break;
//   }
// }
// console.log(x);

// 2,3,5,7,11,13

// let N = 100;
// let counter;

// for (let i = 2; i <= N; i++) {
//     counter = 0;

//     for (let j = 1; j <= i; j++) {
//         if (i % j === 0) {
//             counter++;
//         }
//     }

//     if (counter == 2) {
//         console.log(i);
//     }
// }

// let N = 30;
// let arr: number[] = [];

// for (let i = 0; i < N; i++) {
//   arr.unshift(i + 1);
// }
// console.log(arr);

// for (let i = 0; i < arr.length; i++) {
//   let count = 0;

//   for (let j = 1; j <= arr[i]!; j++) {
//     if (arr[i]! % j === 0) {
//       count++;
//     }
//   }
//   if (count == 2) {
//     console.log(arr[i]);
//   }
// }

// // 270-masala:
// let int: number[] = [12, 2, 13, 5, 13, 23, 45, 13, 13];
// let summ = 0;

// for (let i = 0; i < int.length; i++) {
//   if (int[i] !== 13 && int[i - 1] !== 13) {
//     summ += int[i]!;
//     console.log(int[i]);
//   }
// }
// console.log(summ);

// // 271-masala:
// let nums: number[] = [12, 6, 5, 4, 3, 6, 7, 7, 8, 9];
// let t = true;
// let summ = 0;

// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] === 6) {
//     t = false;
//   }
//   if (t) {
//     summ += nums[i]!;
//   }
//   if (nums[i] === 7) {
//     t = true;
//   }
// }
// console.log(summ);

// // 272-masala:
// let arr: number[] = [2, 2, 1, 2, 2];
// let t = false;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] === 2 && arr[i - 1] === 2) {
//     t = true;
//   }
// }
// console.log(t);

// // 273-masala:
// let arr: number[] = [12, 1, 4, 5, 5];
// let t = true;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] == 1 || arr[i] == 3) {
//     t = false;
//     break;
//   }
// }
// console.log(t);

// // 274-masala:
// let nums: number[] = [12, 2, 4, 45, 2, 4, 2, 2, 4, 5, 9, 2];
// let summ = 0;
// let t = false;

// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] === 2) {
//     summ += nums[i]!;
//   }
// }

// if (summ === 8) {
//   t = true;
// }
// console.log(t);

// // 275-masala:
// let nums: number[] = [1, 2, 2, 3, 4, 1, 6, 1, 4, 1, 4];
// let count = 0;

// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] === 1) {
//     count++;
//   } else if (nums[i] === 4) {
//     count--;
//   }
// }
// console.log(count > 0);

// // 276-masala:
// let nums: number[] = [1, 1, 4, 4, 4, 4, 4, 4];
// let t = true;

// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] !== 1 && nums[i] !== 4) {
//     t = false;
//     break;
//   }
// }
// console.log(t);

// // 277-masala:
// let nums: number[] = [12, 2, 3, 2];
// let t = false;

// for (let i = 2; i < nums.length; i++) {
//   if (nums[i] === nums[i - 2]) {
//     t = true;
//   } else {
//     t = false;
//   }
// }
// console.log(t);

// // 278-masala;
// let arr: number[] = [1, 2, 2, 1, 4, 4];
// let t = false;
// let k = false;
// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] == 2 && arr[i - 1] === 2) t = true;
//   if (arr[i] == 4 && arr[i - 1] === 4) k = true;
// }
// console.log(t !== k);

// // 279-masala:
// let a: number[] = [1, 2, 3, 4];
// let b: number[] = [2, 3, 4, 1];
// let count = 0;

// for (let i = 0; i < a.length && i < b.length; i++) {
//   if (a[i]! + 1 === b[i] || a[i]! + 2 === b[i]) {
//     count++;
//   }
// }
// console.log(count);

// // 280-masala:
// let arr: number[] = [1, 7, 3, 7, 1];
// let t = false;

// for (let i = 2; i < arr.length; i++) {
//   if (
//     (arr[i] === 7 && arr[i - 1] === 7) ||
//     (arr[i] === 7 && arr[i - 2] === 7)
//   ) {
//     t = true;
//     break;
//   }
// }
// console.log(t);

// // 281-masala:
// let arr: number[] = [2, 2, 2, 1, 12, 21, 56, 2];
// let t = false;
// let k = false;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] == 1) {
//     t = true;
//   } else if (arr[i] == 2 && t) {
//     k = true;
//     break;
//   }
// }
// console.log(k);

// // 282-masala:
// let arr: number[] = [21, 1, 2, 2, 67, 12];
// let t = false;

// for (let i = 1; i < arr.length - 1; i++) {
//   console.log(arr[i]);

//   if (
//     (arr[i]! % 2 === 0 && arr[i - 1]! % 2 === 0) ||
//     (arr[i]! % 2 === 0 && arr[i + 1]! % 2 === 0)
//   ) {
//     t = true;
//     break;
//   } else if (
//     arr[i - 1]! % 2 !== 0 &&
//     arr[i]! % 2 !== 0 &&
//     arr[i + 1]! % 2 !== 0
//   ) {
//     t = true;
//     break;
//   }
// }
// console.log(t);

// // 283-masala;
// let arr: number[] = [3, 9, 2, 1, 3, 13, 3];
// let count = 0;
// let t = true;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] == 3) {
//     count++;
//     if ((arr[i + 1] ?? 0) === 3) {
//       t = false;
//       break;
//     }
//   }
// }

// console.log(count === 3 && t);

// // 284-masala:
// let arr: number[] = [2, 3, 4, 5, 6, 2, 3];
// let n = 2;
// let arr1 = arr.slice(0, n);
// let arr2 = arr.slice(arr.length - n);
// let t = true;

// for (let i = 0; i < n; i++) {
//   if (arr1[i] !== arr2[i]) {
//     t = false;
//     break;
//   }
// }
// console.log(t);

// // 285-masala:
// let arr: number[] = [1, 12, 3, 12, 13, 4, 5];
// let ok = false;

// for (let i = 1; i < arr.length - 1; i++) {
//   if (arr[i - 1]! + 2 === arr[i]! + 1 && arr[i + 1]! === arr[i]! + 1) {
//     ok = true;
//     break;
//   }
// }
// console.log(ok);

// // 286-masala:
// let start = 1;
// let end = 8;
// let arr: number[] = [];

// for (let i = start; i < end; i++) {
//   arr.push(i);
// }
// console.log(arr);

// // 287-masala:
// let arr: number[] = [12, 3, 2, 4, 10, 6];
// let t = arr[0];
// arr[0] = arr[arr.length - 1]!;
// arr[arr.length - 1] = t!;
// console.log(arr);

// // 288-masala:
// let arr: number[] = [2, 4, 10, 2, 3, 20, 4, 5];
// let t = 1;
// let ok = false;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i]! % 10 === 0) {
//     t = arr[i]!;
//     ok = true;
//   }
//   if (ok) {
//     arr[i]! = t;
//   }
// }
// console.log(arr);

// // 289-masala:
// let arr: number[] = [2, 2, 1, 2, 3, 4, 5, 6];

// for (let i = 1; i < arr.length - 1; i++) {
//   if (arr[i - 1] !== arr[i] && arr[i] !== arr[i + 1]) {
//     if (arr[i - 1]! >= arr[i + 1]!) {
//       arr[i] = arr[i - 1]!;
//     } else {
//       arr[i] = arr[i + 1]!;
//     }
//   }
// }
// console.log(arr);

// // 290-masala:
// let arr: number[] = [12, 2, 10, 10, 3, 10, 10, 3, 2]; // [12,2,3,3,2,0,0,0,0];

// for (let i = arr.length - 1; i >= 0; i--) {
//   if (arr[i] === 10) {
//     arr.splice(i, 1);
//     arr.push(0);
//   }
// }
// console.log(arr);

// // 291-masala:
// let arr: number[] = [0, 2, 0, 4, 9, 0, 0, 8, 5];

// for (let i = 0; i < arr.length; i++) {
//   let t = -Infinity;
//   if (arr[i] === 0) {
//     for (let j = i; j < arr.length; j++) {
//       if (arr[j]! > t && arr[j]! % 2 !== 0) {
//         t = arr[j]!;
//       }
//     }
//     arr[i] = t;
//   }
// }
// console.log(arr);

// // 292-masala:
// let arr: number[] = [2, 5, 4, 9, 6, 7, 10, 13, 8];

// for (let i = arr.length - 1; i > 0; i--) {
//   let t;
//   if (arr[i]! % 2 !== 0) {
//     arr.push(arr.splice(i, 1)[0]!);
//   }
// }
// console.log(arr);

// // 293-masala:
// let start = 12;
// let end = 19;
// let arr: string[] = [];
// let str1 = "Fizz";
// let str2 = "Buzz";

// for (let i = start; i < end; i++) {
//   if (i % 3 == 0 && i % 5 == 0) {
//     arr.push(str1 + str2);
//   } else if (i % 3 === 0) {
//     arr.push(str1);
//   } else if (i % 5 == 0) {
//     arr.push(str2);
//   } else {
//     arr.push(String(i));
//   }
// }
// console.log(arr);

// 294-masala:
// let arr: number[] = [1, 10, 10, 0, 1];
// let summ = 0;

// for (let i = 0; i < arr.length; i++) {
//   summ += arr[i]!;
// }

// let summLeft = 0;
// let ok = false;

// for (let j = 0; j < arr.length - 1; j++) {
//   summLeft += arr[j]!;

//   if (summ - summLeft === summLeft) {
//     ok = true;
//     break;
//   }
// }
// console.log(ok);

// // 295-masala:
// let a: number[] = [1, 2, 4, 5, 6, 5, 4, 3];
// let b: number[] = [1, 3, 4];
// let t = true;

// for (let i = 0; i < b.length; i++) {
//   if (a.includes(b[i]!) === false) {
//     t = false;
//     break;
//   }
// }
// console.log(t);

// // 296-masala:
/**[0, 0, 0, 1, 0, 0, 2, 1, 0, 3, 2, 1, 4, 3, 2, 1] */
// let n = 5;
// let arr: number[] = [];

// for (let i = 0; i < n; i++) {
//   for (let j = 0; j < n; j++) {
//     if (j + i >= n - 1) {
//       arr.push(n - j);
//     } else {
//       arr.push(0);
//     }
//   }
// }
// console.log(arr);

// // 297-masala:
/** [1,
 *   1, 2,
 *   1, 2, 3,
 *   1, 2, 3, 4] */
// let n = 4;
// let arr: number[] = [];

// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= i; j++) {
//     arr.push(j);
//   }
// }
// console.log(arr);

// // 298-masala:
// let arr: number[] = [9, 3, 5, 1, 2, 3, 4, 3, 2, 1];
// let newArr: number[] = [];

// for (let i = 0; i < arr.length; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] === arr[j]) {
//       newArr.push(i);
//     }
//   }
// }
// console.log(newArr);


// let n = 0;
// let fn = (num: number): number => {
//   if (num === 0) return 1;
//   let count = 0;
//   let t = Math.abs(num);

//   while (t > 0) {
//     count++;
//     t = Math.floor(t / 10);
//   }

//   return count;
// };
// console.log(fn(n));
// type Student = {
//   name: string;
//   age: number;
//   score: number;
// };

// let students: Student[] = [
//   {
//     name: "Ali",
//     age: 19,
//     score: 90,
//   },
//   {
//     name: "Alisher",
//     age: 20,
//     score: 60,
//   },
//   {
//     name: "Adxam",
//     age: 19,
//     score: 58,
//   },
//   {
//     name: "Abdumurod",
//     age: 29,
//     score: 81,
//   },
//   {
//     name: "Alimardon",
//     age: 29,
//     score: 56,
//   },
// ];

// const midleScore1 = (text: Student[]) => {
//   let maxs = text[0]!.score;
//   let str = text[0]!.name;

//   for (let i = 0; i < text.length; i++) {
//     if (text[i]!.score > maxs) {
//       maxs = text[i]!.score;
//       str = text[i]!.name;
//     }
//   }
//   return str;
// };
// console.log(midleScore1(students));
