let title = document.getElementById("title");
console.log(title);

let mainDiv = document.querySelector(".main-div")
console.log(mainDiv);

let listItems = document.querySelectorAll("ul.list > li");
console.log(listItems);

title.innerText = "Manipulando el DOM con JavaScript";
title.innerHTML = "<em>Nuevo</em>"

let image = document.querySelector("img");
image.setAttribute("src", "src/iconox.png");
image.classList.add("img-fluid");
mainDiv.style.backgroundColor = "#ffcc00";

let oldDiv = document.querySelector(".old-div");
document.body.removeChild(oldDiv);

let newDIv = document.createElement("div");
newDIv.innerText = "Soy un nuevo div";
document.body.appendChild(newDIv);

let button = document.querySelector("button");

function showMessage(message) {
    alert(message);
}

button.addEventListener("click", showMessage.bind(null, "Boton clickeado!"));

let input = document.querySelector("#itemInput");
let addButton = document.querySelector("#addButton");
let list = document.querySelector("#dynamicList");

addButton.addEventListener("click", function() {
    if (input.value.trim() !== "") { // Se compara si la cadena resultante después de eliminar los espacios NO es igual a una cadena vacía.
        let newItem = document.createElement("li");
        newItem.innerText = input.value;
        list.appendChild(newItem);
        input.value = "";
    }
});

const filterInput = document.querySelector("#filterInput");
const itemsList = document.querySelector(".list");

filterInput.addEventListener("keyup", function() {
    const term = filterInput.value.toLowerCase(); // Para poner todo el texto de busqueda en minuscula
    const items = itemsList.getElementsByTagName("li");

    Array.from(items).forEach(function(item) { // Se crea un array a partir de los items para poder usar forEach
        if (item.textContent.toLowerCase().indexOf(term) !== -1) { // si el item y su contenido en texto basado en minusculas, si existe term dentro del array de items,nos devolvera la posicion en la que se encuentra dentro del array, si no, nos devuelve -1.         
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    })
});

const draggable = document.getElementById("draggable");
const dropzone = document.getElementById("dropzone");

draggable.addEventListener("dragstart", function(event) {
    setTimeout(() => { this.style.display = 'none'; }, 0); // Se usa setTimeout para que el elemento se oculte despues de que inicie el drag
});

dropzone.addEventListener("dragover", function(event) {
    event.preventDefault(); // Evitar cualquier comportamiento por defecto, o evento secundario que pueda pasar
});

dropzone.addEventListener("drop", function(event) {
    draggable.style.display = 'block';
    this.append(draggable); // Se añade el elemento draggable como hijo a la dropzone
});