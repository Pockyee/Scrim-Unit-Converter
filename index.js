/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
length = ["meters", "feet", 3.281]
volume = ["liters", "gallons", 0.264]
mass =["kilos", "pounds", 2.204]
const input = document.getElementById("input")
const btn = document.getElementById("btn")

btn.addEventListener("click", render)

function convert(prop){
    let num = Number(input.value)
    return `${num} ${prop[0]} = ${(num*prop[2]).toFixed(3)} ${prop[1]} | ${num} ${prop[1]} = ${(num/prop[2]).toFixed(3)} ${prop[0]}`
}

function render(){
    document.getElementById("length").innerText=convert(length)
    document.getElementById("volume").innerText=convert(volume)
    document.getElementById("mass").innerText=convert(mass)
}

