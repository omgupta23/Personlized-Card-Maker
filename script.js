let form=document.querySelector("form");
let input=document.querySelectorAll("input");
let main=document.querySelector(".main");
form.addEventListener("submit",(dets)=>{
dets.preventDefault();


let card=document.createElement("div");
card.classList.add("card");
let profilepic=document.createElement("div");
profilepic.classList.add("profilepic");
let img=document.createElement("img");
img.setAttribute("src",input[0].value)
let h1=document.createElement("h1");
h1.textContent= input[1].value;
let h2=document.createElement("h2");
h2.textContent=input[2].value;
let p=document.createElement("p");
p.textContent=input[3].value;
profilepic.appendChild(img);
card.appendChild(profilepic);
card.appendChild(h1);
card.appendChild(h2);
card.appendChild(p);
main.appendChild(card);

}
);


