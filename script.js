const redSlider = document.getElementById("redSlider")
const greenSlider = document.getElementById("greenSlider")
const blueSlider = document.getElementById("blueSlider")

const colorBox = document.getElementById("colorBox")

const redValueSpan = document.getElementById("redValue")
const greenValueSpan = document.getElementById("greenValue")
const blueValueSpan = document.getElementById("blueValue")

const copyValueBtn = document.getElementById("copyValueBtn")
const inputValueRGB = document.getElementById("inputValue")

redSlider.addEventListener("input", updateColor)
greenSlider.addEventListener("input", updateColor)
blueSlider.addEventListener("input", updateColor)

copyValueBtn.addEventListener("click", copyRGBColorValue)


function updateColor(){

    const redValue = redSlider.value
    const greenValue = greenSlider.value
    const blueValue = blueSlider.value

    // console.log(redValue, greenValue, blueValue)
    const rgbColor = `rgb(${redValue}, ${greenValue}, ${blueValue})`

    colorBox.style.backgroundColor = rgbColor
    document.body.style.backgroundColor = rgbColor

    redValueSpan.textContent = redValue
    greenValueSpan.textContent = greenValue
    blueValueSpan.textContent = blueValue

    inputValueRGB.textContent = rgbColor


}

updateColor()

function copyRGBColorValue() {

    const redValue = redSlider.value
    const greenValue = greenSlider.value
    const blueValue = blueSlider.value

    const rgbColor = `rgb(${redValue}, ${greenValue}, ${blueValue})`

    navigator.clipboard.writeText(rgbColor)
        .then( () => {
            alert("RGB Color Value Already Copy: " + rgbColor)
        })
        .catch((error) => {
            console.error("Failure to copy RGB Color Value: ", error)
        })
}