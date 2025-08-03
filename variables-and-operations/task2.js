const marks = "75.25, 65, 80, 35.45, 99.50";
let marksheet = marks.split(",");
let total = 0;
let num = marksheet.length;
for (let n of marksheet) {
  n = parseFloat(n);
  total = total + n;
}
let average = total / num;
console.log(average.toFixed(2));
