//time
function updateClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString();
  const clock = document.getElementById('clock');
  if (clock) {
    clock.textContent = `Current time: ${timeString}`;
  }
}

setInterval(updateClock, 1000);
updateClock(); 
//buy car
const purchaseForm = document.getElementById('purchaseForm');
if (purchaseForm) {
  purchaseForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    document.getElementById('confirmation').textContent =`Thank you, ${name}! Your order has been submitted. We will contact you shortly.`;
    purchaseForm.reset();
  });
}
// engine
function playEngine() {
      const sound = document.getElementById('engineSound');
      sound.currentTime = 0;
      sound.play();
    }