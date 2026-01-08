const btn = document.querySelector("#btn");

btn.addEventListener("click", function() {
    const input = document.querySelector("#number");
    const inputNumber = Number(input.value);
    const meterFeet = document.querySelector("#meter-feet");
    const literGallon = document.querySelector("#liters-gallons");
    const kiloPound = document.querySelector("#kilo-pound");
    if (inputNumber === 1) {
        meterFeet.textContent = `${inputNumber} meter = ${(inputNumber * 3.281).toFixed(2)} feets | ${inputNumber} feet = ${(inputNumber * 0.3048).toFixed(2)} meters`;
        literGallon.textContent = `${inputNumber} liter = ${(inputNumber * 0.264).toFixed(2)} gallons | ${inputNumber} gallon = ${(inputNumber * 3.78541).toFixed(2)} liters`
        kiloPound.textContent = `${inputNumber} kilo = ${(inputNumber * 2.204).toFixed(2)} pounds | ${inputNumber} pound = ${(inputNumber * 0.453592).toFixed(2)} kilos`
    } else {
        meterFeet.textContent = `${inputNumber} meters = ${(inputNumber * 3.281).toFixed(2)} feets | ${inputNumber} feets = ${(inputNumber * 0.3048).toFixed(2)} meters`;
        literGallon.textContent = `${inputNumber} liters = ${(inputNumber * 0.264).toFixed(2)} gallons | ${inputNumber} gallons = ${(inputNumber * 3.78541).toFixed(2)} liters`
        kiloPound.textContent = `${inputNumber} kilos = ${(inputNumber * 2.204).toFixed(2)} pounds | ${inputNumber} pounds = ${(inputNumber * 0.453592).toFixed(2)} kilos`
    }
})