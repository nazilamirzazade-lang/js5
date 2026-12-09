/* Задание 1 */
 
let numberInput = prompt(" Dörd rəqəmli ədəd daxil edin (Введите четырехзначное число):");

let sum = Number(numberInput[0]) + Number(numberInput[1]) + Number(numberInput[2]) + Number(numberInput[3]);

console.log("Rəqəmlərin cəmi:", sum);



/* Задание 2 */

let dateInput = prompt(" Tarixi YYYY.MM.DD formatında daxil edin (Misal ucun, 2019.05.12):");

let parts = dateInput.split(".");
let year = parts[0];
let monthIndex = Number(parts[1]) - 1;
let day = Number(parts[2]);

let months = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"
];

let formattedDate = `${day} ${months[monthIndex]} ${year}-cu il`;

console.log("Tarixin təsviri :", formattedDate);