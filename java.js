

const black= "https://login.kg/image/cache/webp/catalog/new/Phones/Infinix/SPARK%2020%20PRO/1-1200x800.webp"
const pink= "https://login.kg/image/cache/webp/catalog/new/Phones/Infinix/SPARK%2020%20PRO/3-1200x800.webp"
const green= "https://login.kg/image/cache/webp/catalog/new/Phones/Infinix/SPARK%2020%20PRO/2-1200x800.webp"

const imgElement = document.querySelector("img")
const colorBtns = document.querySelectorAll(".color ")



colorBtns[0].onclick = function() {
imgElement.src = black   
}

colorBtns[1].onclick = function () {
    imgElement.src = pink
}

colorBtns[2].onclick = function (){
    imgElement.src = green
}

const buttons = document.querySelectorAll(".buttons button");
    
    const contents = document.querySelectorAll(".tecno > div");

    buttons.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            buttons.forEach(btn => { 
                btn.classList.remove("active")
            })
            contents.forEach(div => {
            div.classList.remove("active")
        })
            btn.classList.add("active")
            contents[index].classList.add("active")
        })
    })