let guessInput = document.getElementById('number')
let check = document.getElementById('check')
let restart =document.getElementById('restart')
let result = document.getElementById('result')

let randomNumber = Math.floor(Math.random()*100) + 1;
check.addEventListener('click' , ()=>{
let guess = Number(guessInput.value)
if(guess < 1 || guess > 100){
    result.textContent = 'Enter a number b/w 1 to 100'
    result.style.color = 'red'
}
else if(guess === randomNumber){
    result.textContent = 'Congratulations , Right Answer 😊'
    result.style.color = 'green'
    check.disabled = true
    restart.style.display = 'block'
}
else{
    result.textContent = guess < randomNumber ? 'Too Low! Try Again 👎🏻' : 'Too High! Try Again 👎🏻'
    result.style.color = 'orange'
}
 guessInput.value = ''
 guessInput.focus()
})

restart.addEventListener('click' , ()=>{
    randomNumber = Math.floor(Math.random()*100) + 1;
    result.textContent = ''
    check.disabled =false
    restart.style.display = 'none'
})