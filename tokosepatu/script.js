// 1. Data Produk
const products = [ 
  {
    id: 1,
    name: 'Nike G.T Cut 4 EP',
    price: 'Rp 3.269.000',
    image:
      'https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/1b9581d2-f56d-4208-a352-1fb0936241d3/G.T.+CUT+4+CNY+EP.png',
    color: 'bg-red-500',
  },

  {id: 2,
    name: 'Speedcat Leather Sneakers Unisex',
    price: 'Rp 1.599.200',
    image:
      'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_500,h_500/global/403175/03/sv01/fnd/IDN/fmt/png/Speedcat-Leather-Sneakers-Unisex',
    color: 'bg-red-500',
  },
    
  {id: 3,
    name: 'Nie Vomero 18',
    price: 'Rp 2.449.000',
    image:
      'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/efb0e5a1-02e7-459e-90cd-58d4bd294e80/NIKE+VOMERO+18+CM.png',
    color: 'bg-red-500',
  },
    
  {
   id: 4,
   name: 'Samba OG Shoes',
   price: 'Rp 2.000.000',
   image:
      'https://assets.adidas.com/images/w_303,h_303,f_auto,q_auto,fl_lossy,c_fill,g_auto/215d1402dd65461fbe1cf150c6d79a89_9366/samba-og-shoes.jpg',
   color: 'bg-red-500',
  },
    
  { 
  id: 5,
  name: 'Predator Elite Fold-Over Tongue Firm Ground Boots',
  price: 'Rp 4.300.000',
  image:
      'https://assets.adidas.com/images/w_766,h_766,f_auto,q_auto,fl_lossy,c_fill,g_auto/6b85b68960d945c48ad7fc72da9d2000_9366/predator-elite-fold-over-tongue-firm-ground-boots.jpg',
  color: 'bg-red-500',
  },
];

// Render PRODUCTS
const renderProducts = () => {
  const productContainer = document.getElementById('product-container');
  productContainer.innerHTML = '';

  //foreach buat ngulang data produk
  products.forEach((product) => {
    const cardHTML = `
    <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-2 transition duration-300 group">
      <div class="relative overflow-hidden">
       <img src="${product.image}" alt="${product.name}" class="w-full h-80 object-cover transition duration-500 group-hover:scale-110"/>

       <span class="absolute top-2 right-2 bg-red-200 text-red-600 text-s font-bold px-2 py-1 rounded-2xl uppercase tracking-wide ${product.color}">New Arrival</span>

      </div>
    
      <div class="p-5">
        <h3 class="text-lg font-bold text-slate-800 mb-1">${product.name}</h3>
        <p class="text-slate-500 text-sm mb-4">Sepatu Orang Kaya</p>

        <div>
          <span class="text-lg font-bold text-slate-900">${product.price}</span>

          <button class="add-to-cart bg-slate-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-sky-700 transition active:scale-95" data-id="${product.id}">
            + Beli 
          </button>
        </div>
      </div>
    </div>
    `;


    productContainer.innerHTML += cardHTML;


  });
};

//Panggil Fungsinya
renderProducts();


//LOGIC KERANJANG
let cartTotal = 0;
const cartBadge = document.getElementById("cart-count")

//Event Delegasi
document
.getElementById("product-container")
.addEventListener("click", (e) => {
  //Cek apakah yang di klik bener apa ngga
  if(e.target.classList.contains("add-to-cart")){
    cartTotal++;
    cartBadge.innerText = cartTotal;

    cartBadge.classList.add("animate-bounce");
    setTimeout(() => {
      cartBadge.classList.remove("animate-bounce");
    }, 2000)

    const btn = e.target;
    const textAsli = btn.innerText;

    btn.innerText = "✔️Masuk"
    btn.classList.replace("bg-slate-900", "bg-green-600");

    setTimeout(() => {
      btn.innerText = textAsli;
      btn.classList.replace("bg-green-600", "bg-slate-900");
    }, 1000)
  }
})