const listRef = document.querySelector(".list");
const itemRef = document.querySelectorAll(".item");
const btnLeftRef = document.querySelector(".btn-left");
const btnRightRef = document.querySelector(".btn-right");
console.log(itemRef);

//ArrowLeft
//ArrowRight

let index = 0;

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    if (index < itemRef.length - 1) {
      index += 1;
      // console.log(index);
      // console.log(itemRef.length - 1);

      moveSlider();
    }
  }
  if (event.key === "ArrowLeft") {
    if (index > 0) {
      index -= 1;
      moveSlider();
    }
  }
});

btnRightRef.addEventListener("click", () => {
  if (index < itemRef.length - 1) {
    index += 1;
    moveSlider();
  }
});

btnLeftRef.addEventListener("click", () => {
  if (index > 0) {
    index -= 1;
    moveSlider();
  }
});

function moveSlider() {
  const update = -index * 100;
  listRef.style.transform = `translateX(${update}%)`;
}












const inputEl = document.querySelector('[type="number"]');
console.log(inputEl);
const createBtn = document.querySelector('[data-action="render"]');
const resetBtn = document.querySelector('[data-action="destroy"]');
const boxEl = document.getElementById("boxes")


let size = 30;




function createBoxes(amount) {
    const element =[]
    for (let i = 0; i < amount; i += 1) {
        const red = Math.round(Math.random() * (255 - 1) + 1);
        const green = Math.round(Math.random() * (255 - 1) + 1);
        const blue = Math.round(Math.random() * (255 - 1) + 1);


        const divEl = document.createElement("div")
        divEl.style.backgroundColor = `rgb(${red},${green},${blue})`
        divEl.style.width = size + "px"
        divEl.style.height = size + "px"
        size += 10
        element.push(divEl)

    }
    boxEl.append(...element)
}


createBtn.addEventListener("click", ()=>{
    const value = inputEl.value
    createBoxes(value)  
    inputEl.value = ""  
})

resetBtn.addEventListener("click",()=> {
boxEl.innerHTML = ""
size = 30
})

