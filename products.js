const products= [
    {
        name: "Men's T-Shirt",
        price: 799,
        image: "mens wear.jpg"
    },

    {
       name: "Women's Dress",
        price: 1299,
        image: "women wear.jpg" 
    },

     {
       name: "Sneakers",
        price: 2299,
        image: "ImageTrackList.jpg" 
    },

    {
       name: "Accessories",
        price: 1499,
        image: "ImageTrackList.jpg" 
    },
];



const productContainer = document.getElementById("products");
const search = document.getElementById("search");

function displayProducts(items){
    productContainer.innerHTML="";


products.forEach(product=>{
    productContainer.innerHTML += 
   ` <div class="product-card">
        <img src="${product.image}" alt="$ {product.name}">
        </img>
        <h3>${product.name}</h3>
        <p>${product.price}</p>
        <button>Add to Cart</button>
    </div>
   ` ;
});
}

alert("Product added to cart!")

displayProducts(products);
search.addEventListener("keyup",()=>{
    const value = search.value.toLowerCase();

    const filteredProducts = products.filter(product=>
        product.name.toLowerCase().includes(value));

        displayProducts(filteredProducts);
    });

