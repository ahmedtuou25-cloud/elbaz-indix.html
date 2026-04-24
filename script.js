let data = JSON.parse(localStorage.getItem("items")) || [];
let cardsContainer = document.getElementById("cards");

/* LOGIN */
function login(){
  let pass = document.getElementById("password").value;

  if(pass === "2050"){
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
  } else {
    alert("كلمة السر غلط");
  }
}

/* LOGOUT */
function logout(){
  location.reload();
}

/* RENDER */
function render(){
  cardsContainer.innerHTML = data.map(item => `
    <div class="card">
      <button class="delete" onclick="deleteItem(${item.id})">X</button>
      <img src="${item.image}">
      <h4>${item.name}</h4>
      <p>${item.code}</p>
    </div>
  `).join("");
}

window.onload = render;

/* ADD */
function addItem(){
  let name = document.getElementById("name").value;
  let code = document.getElementById("code").value;
  let image = document.getElementById("image").files[0];

  if(!name || !code || !image){
    return alert("كمل البيانات");
  }

  let reader = new FileReader();

  reader.onload = function(e){

    let item = {
      id: Date.now(),
      name,
      code,
      image: e.target.result
    };

    data.push(item);
    localStorage.setItem("items", JSON.stringify(data));
    render();

    document.getElementById("name").value = "";
    document.getElementById("code").value = "";
    document.getElementById("image").value = "";
  };

  reader.readAsDataURL(image);
}

/* DELETE */
function deleteItem(id){
  data = data.filter(i => i.id !== id);
  localStorage.setItem("items", JSON.stringify(data));
  render();
}