console.log(
  "JS #1. Домашнє завдання. Основи JavaScript: Працюємо зі змінними, типами даних",
);

/*
 * #1
 *
 * Створіть змінні зі значеннями.
 */

// ім'я змінної: myNum, значення: 10
// ім'я змінної: myStr, значення: 'some string'
// ім'я змінної: myBool, значення: true
// ім'я змінної: myArr, значення: 1, 2, 3, 4, 5
// ім'я змінної: myObj, значення: first: 'First Name', last: 'Last Name'
let myNum = 10;
console.log(myNum);
let myStr = "some string";
console.log(myStr);
let myBool = 5 > 10;
console.log(myBool);
let myArr = [1, 2, 3, 4, 5];
console.log(myArr);
let myObj = { first: "Olga", last: "Akpınar" };
console.log(myObj);
/*

 * #2
 *
 * Відформатуйте ціле число, яке зберігається в змінній myNum, щоб отримати результат з 2 знаками після коми.
 * Результат збережіть у змінній decimal2.
 */

// decimal2
let num = 10;
console.log(num.toFixed(2));
let decima12 = num.toFixed(2);
console.log(decima12);
/*
 * #3
 *
 * Створіть змінну myBigInt і запишіть в неї число 123n (BigInt).
 * Потім збільште його на 1 та запищіть в цю ж саму змінну.
 */
let myBigInt = 123n;
console.log(myBigInt);
let myBigInt2 = ++myBigInt;
console.log(myBigInt2);
let myBitInt = myBigInt2;
console.log(myBigInt);
// myBigInt
