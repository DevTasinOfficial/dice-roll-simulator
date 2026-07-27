
const myH1 = document.getElementById('myH1');
const myBtn = document.getElementById('myBtn');
const result = document.getElementById('result');
let randomNum;
let min = 1;
let max = 6;

myBtn.onclick = () => {
    randomNum = Math.floor(Math.random() * (max - min +1)) + 1;
    result.innerHTML = randomNum;
}