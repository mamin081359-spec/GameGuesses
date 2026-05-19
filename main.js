const $ = id => document.getElementById(id)
const $$ = select => document.querySelector(select)

let screen = $$('.screen')
let btn = $$('.btn-sure')
let input = $('number') 
let range = $('range')
let attepmt = $('attempt') 

let x = 0
let choice;

btn.onclick = () => {
   if (!choice) {
      if (!range.value || !attepmt.value) {
         screen.innerHTML = "Fill Range & Tries! ⚙️"
         return;
      }
      choice = _.random(1, parseInt(range.value))
   }
   
   win()
   clean()
}

function win() {
   if (x >= parseInt(attepmt.value)) {
      screen.innerHTML = `Game Over! ☠️`
      return;
   }

   if (parseInt(input.value) == choice) {
      screen.innerHTML = `Jackpot! 🏆`
      x++ 
   } else if (parseInt(input.value) > choice) {
      screen.innerHTML = `Bring It Down! 🎯`
      x++
   } else if (parseInt(input.value) < choice) {
      screen.innerHTML = `Think Bigger! 🚀`
      x++
   }

   if (x >= parseInt(attepmt.value) && parseInt(input.value) != choice) {
      screen.innerHTML = `Game Over! ☠️`
   }
} 

function clean() {
   input.value = ""
}
