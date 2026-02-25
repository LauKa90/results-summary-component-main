fetch("Data.json")
.then(response => response.json())
.then(data => {

    const container = document.getElementById("summary");
    container.innerHTML = "";
    
  data.forEach(item => {

    const row = document.createElement("div");
    row.classList.add("row");
    row.classList.add(item.category.toLowerCase());

    const left = document.createElement("div");
    left.classList.add("left");

    const rigth = document.createElement("div");
    rigth.classList.add("rigth");

    const img = document.createElement("img");
    img.src = item.icon;
    img.classList.add("summary-icon");

    
    const category = document.createElement("span");
    category.textContent = item.category;


    rigth.appendChild(img);
    rigth.appendChild(category);
 

   
    const score = document.createElement("span");
    score.textContent = item.score;
    score.classList.add("score");

    const total = document.createElement("span");
    total.textContent = " / 100";
    total.classList.add("total");

    left.appendChild(score);
    left.appendChild(total);

    row.appendChild(rigth);
    row.appendChild(left);
   

    container.appendChild(row);
});
})