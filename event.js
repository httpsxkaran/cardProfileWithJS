/// kuch screen par ho and apko uspe reaction dena ho
// event mean kuchh action hua
// event listner ka matlb hua apne koi action ka reaction diya

// let h1 = document.querySelector("h1");
// h1.addEventListener("click", ()=>{
//     h1.classList.toggle("color")
// })
// h1.addEventListener("dblclick", ()=> h1.classList.toggle("green"))

// common events --> click, input , change, submit, mouseover, keyup;
// let a =[];
// let input = document.querySelector("input");
// input.addEventListener("input", (evt)=>{
//    console.log(evt.target.value);

// })


// let a = document.querySelector("input");
// a.addEventListener("input", (data)=>{
//   if(data.data!==null && data.data!==" ") console.log(data.target.value);
  
// })

// let a = document.querySelector("select");
// let b = document.querySelector("h1");
// a.addEventListener("change", (val)=> {
//   console.log(val.target.value)
//   b.textContent = `You're device is ${val.target.value}`;
// })
// b.style.color = "blue"


// let a = document.querySelector("h1");
// window.addEventListener("keydown", (val)=>{
//  console.dir(val);
//   if(val.key===" ") a.textContent = "spc"
//   else
//  a.textContent = val.key; 
// })

// let btn = document.querySelector("#btn");
// let input = document.querySelector("input")
// btn.addEventListener("click", ()=>{
//     input.click();
// })
// input.addEventListener("change", (val)=>{
//  let file = val.target.files[0];
//  if(file)
//     btn.textContent = file.name;
// })

// submit event, and prevent default;
let a = document.querySelector("form");
let b = document.querySelectorAll("input");
let c = document.querySelectorAll("#a");
a.addEventListener("submit", (evt)=>{
    evt.preventDefault();
    c[0].setAttribute("id", "card")
    // b.forEach( val => {
    //      console.log(val.value);
                  
    // });
    c[0].setAttribute("src",b[3].value);
    c[1].textContent = b[0].value;
    c[2].textContent = b[1].value;  
    c[3].textContent = b[2].value;
    
} )


