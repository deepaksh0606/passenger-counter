// let firstbatch = 5
// let secondbatch = 7


// let count = 5

// count = count + 1  // 5 + 1 = 6

// console.log(count)

//pseudo code for counter

// intialize the count as 0
// listen for clicks on the increment button 
// increment the count variable when the button is clicked
// change the count-el in the html to reflect the new count


let count = 0

//camelCase
let countEl = document.getElementById("count-el")

function increment() {
    count = count + 1
    countEl.innerText = count
}

let prevEle = document.getElementById("save")

function save() {
    let countstr = count + " - "
    prevEle.textContent += countstr
    console.log(count)
    countEl.textContent = 0
    count = 0 
}

// function reset() {
//     count = 0
//     countEl.textContent = count
// }
