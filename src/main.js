import templatess from "../src/templates/users.hbs"

const user = {
  name: "Artem",
  age: 15,
};

 const users = [
  {
    name: "Alex",
    age: 20,
  },
  {
    name: "Kate",
    age: 18,
  },
  {
    name: "John",
    age: 25,
  },
];


document.querySelector(".lllliiiist").innerHTML = templatess({users});


const modele = document.querySelector("#modele").innerHTML;
console.log(modele);

const mustaches = Handlebars.compile(modele);
const html = mustaches(user)
console.log(html);
document.body.insertAdjacentHTML("afterbegin", html)


const modele2_users = document.querySelector("#modele2_users").innerHTML;
let compileShablone = Handlebars.compile(modele2_users);
const html2 = compileShablone({users})
console.log(html2);

const list = document.querySelector(".list");
list.insertAdjacentHTML("beforeend", html2)


