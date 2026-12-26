const products=[
{id:1,name:"Creamy Tikka Pizza",category:"pizza",price:1499,description:"A rich, creamy chicken-inspired pizza concept with a cheesy finish.",emoji:"🍕",label:"Popular"},
{id:2,name:"Pepperoni Melt Pizza",category:"pizza",price:1599,description:"A savoury, cheesy classic concept made for sharing.",emoji:"🍕",label:"Fan favourite"},
{id:3,name:"Cheese Lover Pizza",category:"pizza",price:1399,description:"A little extra cheese for the days that need it.",emoji:"🧀",label:"Cheesy pick"},
{id:4,name:"Crispy Chicken Burger",category:"burger",price:699,description:"A crispy, crunchy chicken burger concept with bold flavour.",emoji:"🍔",label:"Popular"},
{id:5,name:"Double Stack Burger",category:"burger",price:899,description:"A bigger bite concept for a bigger appetite.",emoji:"🍔",label:"Big bite"},
{id:6,name:"Creamy Chicken Pasta",category:"pasta",price:799,description:"A comforting pasta concept with a creamy sauce.",emoji:"🍝",label:"Comfort pick"},
{id:7,name:"Loaded Fries",category:"sides",price:449,description:"Golden fries with a loaded-up twist.",emoji:"🍟",label:"Perfect side"},
{id:8,name:"Garlic Bread",category:"sides",price:299,description:"A warm, savoury side to round out your meal.",emoji:"🥖",label:"Sidekick"},
{id:9,name:"Chilled Drink",category:"drinks",price:180,description:"A refreshing drink to go with your favourites.",emoji:"🥤",label:"Refresh"}
];
let activeFilter="all",cart={},searchTerm="";
const money=n=>"Rs. "+n.toLocaleString("en-PK");
const $=id=>document.getElementById(id);
function renderProducts(){
 const visible=products.filter(p=>(activeFilter==="all"||p.category===activeFilter)&&(`${p.name} ${p.description}`.toLowerCase().includes(searchTerm)));
 $("resultsCount").textContent=`${visible.length} item${visible.length===1?"":"s"}`;
 $("productGrid").innerHTML=visible.length?visible.map(p=>`<article class="product-card"><div class="product-image"><span class="product-label">${p.label}</span><span class="product-emoji">${p.emoji}</span></div><div class="product-info"><div class="product-title-row"><h3>${p.name}</h3><span class="product-price">${money(p.price)}</span></div><p>${p.description}</p><div class="product-actions"><button class="add-button" onclick="addToCart(${p.id})">＋ ADD TO CART</button><button class="customize-button" onclick="customize(${p.id})">Details</button></div></div></article>`).join(""):`<div class="empty-results">No menu items match that search. Try another name or category.</div>`;
}
function setFilter(filter){activeFilter=filter;document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("selected",b.dataset.filter===filter));renderProducts();}
document.querySelectorAll(".filter-chip").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>{setFilter(b.dataset.category);$("menu").scrollIntoView({behavior:"smooth"});}));
$("menuSearch").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();renderProducts()});
function addToCart(id){cart[id]=(cart[id]||0)+1;updateCart();toast("Added to your cart")};
function customize(id){const p=products.find(x=>x.id===id);toast(`${p.name} — customization is a demo feature`)}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];updateCart()}
function updateCart(){
 const count=Object.values(cart).reduce((a,b)=>a+b,0);$("cartCount").textContent=count;
 const entries=Object.entries(cart);const content=$("cartContent");
 if(!entries.length)content.innerHTML='<div class="cart-empty">Your cart is ready for something delicious.<br><br>Pick a favourite from the menu. 🍕</div>';
 else content.innerHTML=entries.map(([id,qty])=>{const p=products.find(x=>x.id==id);return `<div class="cart-line"><div><b>${p.name}</b><small>${money(p.price)} each</small><div class="quantity-control"><button onclick="changeQty(${id},-1)" aria-label="Decrease quantity">−</button><span>${qty}</span><button onclick="changeQty(${id},1)" aria-label="Increase quantity">＋</button></div></div><span class="cart-line-price">${money(p.price*qty)}</span></div>`}).join("");
 const subtotal=entries.reduce((sum,[id,q])=>sum+products.find(p=>p.id==id).price*q,0);$("cartSubtotal").textContent=money(subtotal);
}
function openOverlay(id){$(id).classList.add("open");document.body.classList.add("no-scroll");$(id).setAttribute("aria-hidden","false")}
function closeOverlay(id){$(id).classList.remove("open");if(!document.querySelector(".overlay.open"))document.body.classList.remove("no-scroll");$(id).setAttribute("aria-hidden","true")}
$("cartOpen").addEventListener("click",()=>openOverlay("cartOverlay"));
$("locationOpen").addEventListener("click",()=>openOverlay("locationOverlay"));
$("locationOpen2").addEventListener("click",()=>openOverlay("locationOverlay"));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeOverlay(b.dataset.close)));
document.querySelectorAll(".overlay").forEach(o=>o.addEventListener("click",e=>{if(e.target===o)closeOverlay(o.id)}));
$("saveLocation").addEventListener("click",()=>{const val=$("areaSelect").value;if(!val){toast("Please choose an area first");return}$("selectedLocation").textContent=val;closeOverlay("locationOverlay");toast("Location preference saved")});
$("checkoutButton").addEventListener("click",()=>{if(!Object.keys(cart).length){toast("Your cart is empty");return}openOverlay("checkoutOverlay")});
$("checkoutForm").addEventListener("submit",e=>{e.preventDefault();closeOverlay("checkoutOverlay");toast("Demo order reviewed — no order was placed")});
$("mobileMenu").addEventListener("click",()=>{$("mainNav").classList.toggle("open")});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
function toast(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2100)}
renderProducts();updateCart();
