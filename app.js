function  updateColor() {
let colorPicker = document.getElementById("color-picker")
let colorCode = document.getElementById("colorCode")
let dabba = document.getElementById("dabba")

let SelectedColor = colorPicker.value;
colorCode.textContent = SelectedColor;
dabba.style.backgroundColor = SelectedColor;
}