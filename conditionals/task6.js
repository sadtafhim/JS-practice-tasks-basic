let age = 59;
let fare = 800;
if (age < 10) {
  fare = 0;
} else if (age <= 18) {
  fare = fare / 2;
} else if (age >= 60) {
  fare = fare - fare * (15 / 100);
} else {
  fare = fare;
}
console.log(fare);
