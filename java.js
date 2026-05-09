
  function searchProduct() {
    let productName =
      document.getElementById("searchInput").value;

    document.getElementById("result").innerHTML =
      "محصول جستجو شده: " + productName;

  }


const products = [
  {
    img: "./images/im 10.jpg",
    date: "10 JUN 2026",
    title: "Welcome to New Product",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
  {
    img: "./images/img 11.jpg",
    date: "10 JUN 2026",
    title: "Welcome to New Product",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
  {
    img: "./images/img 12.jpg",
    date: "10 JUN 2026",
    title: "Welcome to New Product",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
   {
    img: "./images/img13.jpg",
    date: "10 JUN 2026",
    title: "Welcome to New Product",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
   {
    img: "./images/img14.jpg",
    date: "10 JUN 2026",
    title: "Welcome to New Product",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
   {
    img: "./images/img 15.jpg",
    date: "10 JUN 2026",
    title: "Welcome to New Product",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
    {
    img: "./images/img13.jpg",
    date: "10 JUN 2026",
    title: "Welcome to New Product",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
    {
    img: "./images/img 16.jpg",
    date: "10 JUN 2026",
    title: "Welcome to New Product",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
];

const container = document.getElementById("product-container");

products.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("cart");

  card.innerHTML = `
    <img src="${product.img}" alt="">
    <h5>${product.date}</h5>
    <h4>${product.title}</h4>
    <p>${product.desc}</p>
    <a href="#">Continue Reading...</a>
  `;

  container.appendChild(card);
});