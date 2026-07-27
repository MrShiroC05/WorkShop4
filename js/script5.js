
const ul = document.getElementById("productList")
const bin = document.querySelector("button");

bin.addEventListener("click", function(){
    const productsName = document.getElementById("productName");
    
    const list = document.createElement('li');

    list.textContent = productsName.value;

    ul.appendChild(list);
    productsName.value = "";
});