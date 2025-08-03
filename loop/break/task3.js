let i = 1;
while (i <= 100) {
  if (Number.isInteger(Math.sqrt(i)) && i != 1) {
    break;
  } else {
    console.log(i);
    i++;
  }
}
