function rectangleArea(width:number, height:number): number {
  return width * height;
}

const area = rectangleArea(8,12);
console.log("Area of Rectangel is: ", area);

function sumOfNumbers(...numbers: number[]): number {
  let res = 0;

  for(let num of numbers){
    res += num; 
  }
  return res;
}

console.log("The sum of numbers(using rest parameters): ", sumOfNumbers(10,5,78,22));


enum WeekDays {
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
  Sunday,
}

const todayIndex = new Date().getDay();
const adjustedIndex = todayIndex === 0 ? 6 : todayIndex - 1;
const currentDay = WeekDays[adjustedIndex];
console.log(currentDay);

