const mutibtn = document.querySelectorAll(".coffee-button");
const tbody = document.querySelector('#itemTable');
let coffees = [];
mutibtn.forEach(btn => {
    btn.addEventListener("click", ()=>{

        const coffeename = btn.textContent;
        const coffeeprice = checkPrice(coffeename);
        const tr = document.createElement("tr");
        const tname = document.createElement("td");
        const tprice = document.createElement("td");
        const tamount = document.createElement("td");
        
        let search = coffees.findIndex(c => c.name == coffeename);
        
        if (search < 0){
            coffees.push({
            name:coffeename,
            amount:1});
            tname.appendChild(document.createTextNode(coffeename));
            tprice.appendChild(document.createTextNode(coffeeprice));
            tamount.appendChild(document.createTextNode(1));
        }
        else{
            coffees[search].amount ++;
        }
            
        
        tr.appendChild(tname);
        tr.appendChild(tprice);
        tbody.appendChild(tr);

    });
});

function checkPrice(coffeename){
    switch (coffeename){
        case "Latte": return 60;
        case "Espresso":return 55;
        case "Americano": return 50;
        case "Cappuccino": return 70;
        default: return 0;
    }
}