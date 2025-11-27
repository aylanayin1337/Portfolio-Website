let i = 27;
while (i < 350) {
  document.write("i is equal to " + i + "<br>");
  i++;
}

function flipCoin() {
  const coinImage = document.getElementById("coinImage");

  coinImage.src = "spinningCoin.gif";

  setTimeout(() => {
    const result = Math.random() < 0.5 ? "heads" : "tails";
    coinImage.src = result + ".gif";

    setTimeout(() => {
      coinImage.src = "spinningCoin.gif";
    }, 3000);
  }, 500); 
}