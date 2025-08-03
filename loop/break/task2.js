let i = 1;
let total = 0;
while (i < Infinity) {
  if (total >= 100) {
    break;
  } else {
    total += i;
    console.log(total);
    i++;
  }
}
