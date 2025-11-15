let historyProduct = JSON.parse(localStorage.getItem('products'))
console.log(historyProduct);


function historyCard(card) {
  let wrapper2 = document.querySelector('.wrapper2');

  wrapper2.innerHTML = '';
  card.map(e => {
    let div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
          <img src="${e.pic}" alt="${e.name}" />
          <hr />
          <h2 class="title">${e.name}</h2>
          <p class="des">${e.fulldesc.slice(0, 35)}...</p>
          <div class="coins">
              <p class="coin">${e.price}🪙</p> |
              <p class="count">${e.count} dona qoldi</p>
          </div>
          <!-- TUZATISH 1: Tugmaga data-id atributini qo'shamiz -->
          <button class="dalet" data-id="${e.id}">O'chirish</button>
      `;
    wrapper2.append(div);
  });

  let total = card.reduce((sum, item) => sum + (item.price * item.count), 0);

  let totalhon = document.querySelector('.totalhon')
  totalhon.innerHTML = `<h3>Jami summa: ${total} 🪙</h3>`
  attachDeleteListeners();
}

function attachDeleteListeners() {
  let btn13 = document.querySelectorAll('.dalet');
  btn13.forEach(btn => {
    btn.addEventListener('click', (e) => {

      let id = e.target.getAttribute('data-id');
      if (id) {
        removeItem(id);
      }
    });
  });
}

function removeItem(id) {
  let history = JSON.parse(localStorage.getItem('products') || '[]');

  history = history.filter(e => e.id !== id);

  localStorage.setItem('products', JSON.stringify(history));

  historyCard(history);
}
historyCard(historyProduct);





let buyu = document.querySelector('.buyurtma')
buyu.addEventListener("click", () => {
  let wrapper2 = document.querySelector('.wrapper2')
  let liner = document.querySelector('.liner')
  wrapper2.style.maxWidth = "70%";
  liner.style.display = "block";
})

let linerbt = document.querySelector('.linerbt')
linerbt.addEventListener("click", () => {
  let liner = document.querySelector('.liner')
  let wrapper2 = document.querySelector('.wrapper2')
  liner.style.display = "none";
  wrapper2.style.maxWidth = "100%";
})

let buyurtmalig = document.querySelector('.buyurtmalig')
buyurtmalig.addEventListener("click", () => {
  let mili = document.querySelector('.mili')
  mili.style.display = "block";
})


let arr = []
let students = JSON.parse(localStorage.getItem('students'))

function buyProduct() {
  arr.push(students)
  let loginlili = document.querySelector('.loginlili').value
  let passwordlili = document.querySelector('.passwordlili').value

  let jonka = arr.find((e) => loginlili === e.login && passwordlili == e.password)

  if (jonka) {
    let mono = document.querySelector('.mono')
    mono.style.display = "block";
  } else {
    alert('login yoki parol xato ')
  }

}





function buyProduct() {
  arr.push(students)
  let loginlili = document.querySelector('.loginlili').value
  let passwordlili = document.querySelector('.passwordlili').value
  let jonka = arr.find((e) => loginlili === e.login && passwordlili == e.password)
  if (jonka) {
    document.querySelector('.modalka').style.display = "flex";

  } else {
    alert('login yoki parol xato ')
  }
}

let join = JSON.parse(localStorage.getItem('students'))
// console.log(join);
let coin = join.coin
// console.log(coin);

let totalhon = document.querySelector('.totalhon')
// console.log(totalhon);


function lulupa(coin, totalhon) {
  let late = coin => totalhon; // Pul yetadimi yo'qmi tekshiramiz

  let birbalo = document.querySelector('.birbalo');
  let lila = document.querySelector('.lila');

  birbalo.style.display = "block";



  if (late) {
    lila.textContent = "Sotib olindi";
    let liner = document.querySelector('.liner')
    let wrapper2 = document.querySelector('.wrapper2')
    liner.style.display = "none";
    wrapper2.style.maxWidth = "100%";
    let modalka = document.querySelector('.modalka')
    modalka.style.display = "none";
    let mili = document.querySelector('.mili')
    mili.style.display = "none";
    setTimeout(() => {
      birbalo.style.display = "none";
    }, 2000);
    
  } else {
    lila.textContent = "Mablag' yetarli emas";
  }
}



function lulupap() {
  let birbalo = document.querySelector('.birbalo');
  birbalo.style.display = "block";
  let lila = document.querySelector('.lila');
  lila.textContent = "Bekor qilindi";
  let liner = document.querySelector('.liner')
  let wrapper2 = document.querySelector('.wrapper2')
  liner.style.display = "none";
  wrapper2.style.maxWidth = "100%";
  let modalka = document.querySelector('.modalka')
  modalka.style.display = "none";
  let mili = document.querySelector('.mili')
  mili.style.display = "none";
  setTimeout(() => {
    birbalo.style.display = "none";
  }, 2000);
}









