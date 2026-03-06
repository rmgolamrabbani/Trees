
// console.log("hello world");

const categoryContainer = document.getElementById("categoryContainer");
const treeContainer = document.getElementById("treeContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const allTreesBtn = document.getElementById("allTreesBtn");
const treeDetailsModal = document.getElementById("tree-details-modal");
const cartContainer = document.getElementById("cartContainer");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const totalAmount = document.getElementById("totalAmount");
const emptyCartMessage = document.getElementById("emptyCartMessage");
let cart = [];

async function loadCategories() {
    const res  = await fetch("https://openapi.programming-hero.com/api/categories");
   
    const data = await res.json();
    // console.log(data);

    data.categories.forEach(category => {
        // console.log(category);

        const btn = document.createElement("button");
        btn.className = "btn btn-outline w-full";
        btn.innerText = category.category_name;
       
        btn.onclick = () => 
        selectCategory(category.id, btn);
        categoryContainer.appendChild(btn);



    });


};

async function selectCategory(categoryId, btn) {
    console.log(categoryId, btn);
    showLoading();

    const allButtons = document.querySelectorAll("#categoryContainer button , #allTreesBtn");
    allButtons.forEach(btn => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    });

    btn.classList.add("btn-primary");
    btn.classList.remove("btn-outline");

    const res = await fetch(
    `https://openapi.programming-hero.com/api/category/${categoryId}`,
  );
  const data = await res.json();
  console.log(data);
  displayTrees(data.plants);

  hideLoading();
}

allTreesBtn.onclick = () => {
    loadTrees();
    const allButtons = document.querySelectorAll("#categoryContainer button , #allTreesBtn");
    allButtons.forEach(btn => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    });

    allTreesBtn.classList.add("btn-primary");
    allTreesBtn.classList.remove("btn-outline");
};


function showLoading(){
    loadingSpinner.classList.remove("hidden");
    treeContainer.innerHTML = "";

}

function hideLoading(){
    loadingSpinner.classList.add("hidden");
   
}

async function loadTrees() {
    showLoading();
    const res = await fetch("https://openapi.programming-hero.com/api/plants");
    const data = await res.json();
    // console.log(data);
    hideLoading();
    displayTrees(data.plants);
}

async function displayTrees(trees) {
    // console.log(trees);
    treeContainer.innerHTML = "";
    trees.forEach(tree => {
        // console.log(tree);
        const card = document.createElement("div");
        card.className = "card bg-base-100  shadow-sm";
        card.innerHTML = `<figure>
                <img
                    src="${tree.image}"
                    alt="${tree.name}"
                    title="${tree.name}"
                    class="h-48 w-full object-cover hover:cursor-pointer hover:opacity-90"
                    onclick="openTreeModal(${tree.id})"
                />
                </figure>
                <div class="card-body">
                 <h2 class="card-title cursor-pointer hover:text-green-500" onclick="openTreeModal(${tree.id})">${tree.name}</h2>
                 <p class="line-clamp-2">${tree.description}</p>
                 <div class="badge badge-success">${tree.category}</div>
                    <div class="flex justify-between items-center mt-3">
                        <h2 class="text-green-600 font-bold">$${tree.price.toFixed(2)}  </h2>
                        <button class="btn btn-primary" onclick="addToCart(${tree.id}, '${tree.name}', ${tree.price})">Add</button>
                    </div>
                </div>
            `;
        treeContainer.appendChild(card);

    });
    
}
    
 async function openTreeModal(treeId) {
    console.log(treeId, "open modal");

        const res = await fetch(`https://openapi.programming-hero.com/api/plant/${treeId}`);
        const data = await res.json();
        console.log(data, "modal data");
        const plantDetails = data.plants;
        console.log(plantDetails, "plant details");

        modalTitle.innerText = plantDetails.name;
        modalImage.src = plantDetails.image;
        modalImage.alt = plantDetails.name;
        modalCategory.innerText = plantDetails.category;
        modalDescription.innerText = plantDetails.description;
        modalPrice.innerText = `$${plantDetails.price.toFixed(2)}`;

    treeDetailsModal.showModal();
}

function addToCart(id, name, price) {
    // console.log("Add to cart:", id, name, price);
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
    cart.push({ 
        id,
        name,
        price,
        quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    cartContainer.innerHTML = "";
    // console.log(cart);
    if (cart.length === 0) {
        emptyCartMessage.classList.remove("hidden");
        totalAmount.innerText = `$ ${0.00.toFixed(2)}`;
        return;
    }
        emptyCartMessage.classList.add("hidden");

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement("div");
        cartItem.className = " bg-slate-100 p-4 rounded-lg font-semibold ";
        cartItem.innerHTML = `
        <div class="flex justify-between text-center">
                 <div>
                    <h2 class="text-sm text-gray-500 text-left">${item.name}</h2>
                    <p class="text-sm text-gray-500 text-left"> $${item.price.toFixed(2)} × ${item.quantity}</p>
                </div>
                <button class="btn btn-ghost" onclick="removeFromCart(${item.id})">X</button>
            </div>
        <p class="text-right font-semibold text-xl">$${(item.price * item.quantity).toFixed(2)}</p>
        `
        cartContainer.appendChild(cartItem);
    });
    totalAmount.innerText = `Total: $${total.toFixed(2)}`;
}


function removeFromCart(treeId) {
    console.log("Remove from cart:", treeId);
    const updatedCartElements = cart.filter(item => item.id !== treeId);
    cart = updatedCartElements;
    updateCart();
}

loadCategories();
loadTrees();



