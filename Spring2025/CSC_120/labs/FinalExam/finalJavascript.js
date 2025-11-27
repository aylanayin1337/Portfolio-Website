function multiplyNumbers(num1, num2) {
  const result = num1 * num2;
  alert(`The result of multiplying ${num1} and ${num2} is ${result}.`);
}


function checkExamGrade() {
  const examGrade = parseFloat(document.getElementById('examInput').value);
  const resultParagraph = document.getElementById('examGrade');

  if (examGrade > 65) {
    resultParagraph.innerHTML = "Congrats you passed";
  } else {
    resultParagraph.innerHTML = "I'm sorry you have not passed";
  }
}
