const main = document.querySelector("#main");

const h1 = main.firstElementChild;

const section = h1.nextElementSibling;

const div = section.firstElementChild;

const h2 = div.firstElementChild;

const article = h2.nextElementSibling;

// console.log(article);

const products = article.children;
console.log(products);

const productArray = Array.from(products);
console.log(productArray);

productArray.forEach((p) => {
  p.addEventListener("click", () => {
    const h5 = document.createElement("h5");
    h5.innerText = p.firstElementChild.nextElementSibling.innerText;
    cart.appendChild(h5);
    h5.classList.add(
      "bg-yellow-500",
      "border-b",
      "border-gray-300",
      "py-2",
      "text-lg"
    );
  });
});
// 

const cart = main.firstElementChild.nextElementSibling.lastElementChild;

console.log(cart);
