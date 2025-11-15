let getUser = JSON.parse(localStorage.getItem('students'))
console.log(getUser);

let locationbtn =document.querySelector(`.location`)
let aboutimg = document.querySelector('.avatar')
let aboutimg2 = document.querySelector(`.avatar2`)
let stars = document.querySelector(`.natija`)
let classinfo = document.querySelector(`.class-info`)
let footerinfo = document.querySelector(`.footer-info`)
let html = document.documentElement
let darkmode = document.querySelector(`.DarkMode`)
let logo =document.querySelector(`.logo`)
let btn =document.querySelectorAll(`button`)

darkmode.addEventListener("click", () => {
  if (html.getAttribute("data-theme") === "dark") {
    html.setAttribute("data-theme", "light")
    logo.style.color=`black`
    
  } else {
    html.setAttribute("data-theme", "dark")
    logo.style.color=`white`
  }
})



aboutimg.src = getUser.profilRasimi
aboutimg2.src=getUser.profilRasimi

let surname = document.querySelector(`.name`)
surname.textContent = `${getUser.names}-${getUser.surname}`
classinfo.textContent = `${getUser.qaysiGUrux} ${getUser.ustoziniIsmi}`
footerinfo.innerHTML = `
  <span>${getUser.coin} 🪙</span>
  <span>${getUser.quvvat} 🏅</span>
`

footerinfo.style.display=`flex`
footerinfo.style.justifyContent=`between`
locationbtn.addEventListener(`click`,(e)=>{
  window.location.href = "../ikkinchi/shop.html";

})



