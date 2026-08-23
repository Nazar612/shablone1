const user = {
  name: "Artem",
  age: 15,
};

const modele = document.querySelector("#modele").innerHTML;
console.log(modele);

const mustaches = Handlebars.compile(modele);
const html = mustaches(user)
console.log(html);
document.body.insertAdjacentHTML("afterbegin", html)