let score = 80;
let friendScore = 80;
if (score >= 80) {
  if (friendScore >= 80) {
    console.log("Go for Lunch!");
  } else if (friendScore >= 60 && friendScore < 80) {
    console.log("good luck next time");
  } else if (friendScore >= 40 && friendScore < 60) {
    console.log("unseen");
  } else {
    console.log("blocked");
  }
} else {
  console.log("go to home and sleep and act sad");
}
