const btn = document.querySelector("button");
const listtask = document.getElementById("alltask").querySelector("tbody");

btn.addEventListener("click", function(){
    document.createElement("td");
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    const td2 = document.createElement("td");
    const td3 = document.createElement("td");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const taskname = document.getElementById("taskname");
    const tasknamenode = document.createTextNode(taskname.value);

    const binicon = document.createElement("img");
    const buttonbin = document.createElement("button");
    buttonbin.style.border = "none";
    buttonbin.style.background = "none";

    buttonbin.appendChild(binicon);

    binicon.src = "img/trash.png";
    binicon.height = 20;

    td1.appendChild(checkbox);
    td2.appendChild(tasknamenode);
    td3.appendChild(buttonbin);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    listtask.append(tr);

    taskname.value = "";
    
    buttonbin.addEventListener("click", function(){
        tr.remove();
        // tbody.remobeChild(tr);
    })
})

