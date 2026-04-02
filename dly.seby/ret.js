const horses = [
  {name:"", breed:"Ахалтекин жылкысы", price:5000, img:"https://media.istockphoto.com/id/119391243/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%B7%D0%BE%D0%BB%D0%BE%D1%82%D0%BE%D0%B9-akhal-teke-%D0%BB%D0%BE%D1%88%D0%B0%D0%B4%D1%8C-%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%B0%D0%B5%D1%82-%D0%B3%D0%B0%D0%BB%D0%BE%D0%BF.jpg?s=612x612&w=0&k=20&c=7b3zUDvRAPWzywQj4cduhfVDKusJOJxTwsD55TAyRS8="},
  {name:"", breed:"араб жылкысы", price:4500, img:"https://direct.farm/content/818/818cef47cee647078c2ca315796f1d09507069.webp"},
  {name:"", breed:"англис таза кандуу жылкысы", price:6000, img:"https://direct.farm/content/1b8/1b80283fc69e438184305ebe7c1148d4156373.webp"},
  {name:"", breed:"орлов жорго жылкысы", price:5200, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEt2byRJuW7ib60NOgcIuDz6BRd8vScyAtyPCtzATnrCJRkFrxZPA-JkzAohk1AN6qnUDXqfvr_fdle0caoJOnqFVv3DGIyD-RZBuoMS8&s=10"},
  {name:"", breed:"казак жылкысы", price:4700, img:"https://lh5.googleusercontent.com/proxy/EmKhqeqGXdUhEHEA6sXr-PLiMmRPw8P2CF4oEzMR30BT6aZ30Xl0J0AZSWSR-qHzv4d4bptz1GFSqcAXKiZHYqhDCQ"},
  {name:"", breed:"монгол жылкысы", price:6100, img:"https://cs14.pikabu.ru/post_img/big/2022/01/24/0/1642973996130790989.png"},
  {name:"", breed:"Кыргыз жылкысы", price:5300, img:"https://www.equus-journeys.com/photos/1800x1200/kirghisztan-celestian-mountains-horseback-trails-equus-journeys-16-10801.jpg"},
  {name:"", breed:"башкыр жылкысы", price:4800, img:"https://i.pinimg.com/170x/68/f9/0f/68f90f22008e4b12a86677171fb92c81.jpg"},
  {name:"", breed:"якут жылкысы", price:6200, img:"https://sakhaparliament.ru/images/Burnasheva/2021/February/058ccd14305d483ddda87e7ec90d9796.jpg"},
  {name:"", breed:"дон жылкысы", price:5400, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8XMhlhmcTvJCe0yFz6FoS8sJtJO7TQsRXyyfkQD_42LMw6Y0g3Gl-9leCjjl9goSwhG3hXiSPX8wT89JXK86ylC6noIccZ-o2WFUhzg&s=10"},
  {name:"", breed:"будённый жылкысы", price:4900, img:"https://thepixelnomad.com/wp-content/uploads/2019/08/180922-Budjonny0778.jpg"},
  {name:"", breed:"тракен жылкысы", price:6300, img:"https://i.pinimg.com/736x/fe/36/ac/fe36acdabac1b5b220ee2e7159d2bf2a.jpg"},
  {name:"", breed:"фриз жылкысы", price:5500, img:"https://upload.wikimedia.org/wikipedia/commons/8/87/Bibi_Pferdemarkt_Friese_nach_links.jpg"},
  {name:"", breed:"шайр жылкысы", price:5000, img:"https://img-fotki.yandex.ru/get/6615/137106206.1c3/0_9ccd7_30987e3f_orig.jpg"},
  {name:"", breed:"першерон жылкысы", price:6400, img:"https://upload.wikimedia.org/wikipedia/commons/f/f2/Percherons_attel%C3%A9s_mondial_du_cheval_percheron_2011Cl_J_Weber15_%2824000846981%29.jpg"},
  {name:"", breed:"аппалуза жылкысы", price:5600, img:"https://r3.mt.ru/r11/photo35A9/20563928630-0/jpeg/bp.webp"},
  {name:"", breed:"хафлингер жылкысы", price:5100, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiEaIKr7lpLc4Bin6GovZ7IyYXFoR1CY5Cj8KskQc4Ttzc4SYV2gKPsec0ciOgRTMIibCYRzLYM3VTQ4ZEXaaVuk8GootfFEpNpphRaw&s=10"},
  {name:"", breed:"клайдсдейл жылкысы", price:6500, img:"https://bossagro.kz/glossary/klejdesdal/klejdesdal-poroda-loshadej/"},
  {name:"", breed:"мустанг жылкысы", price:5700, img:"https://townsquare.media/site/102/files/2020/01/PICASSO-2.jpg?w=630&q=75"},
  {name:"", breed:"андалус жылкысы", price:5200, img:"https://konovod.com/ResponsiveFilemanager-master/uploads/%D0%98%D0%9D%D0%A4%D0%9E/%D0%9E_%D0%BB%D0%BE%D1%88%D0%B0%D0%B4%D1%8F%D1%85/%D0%92%D0%B5%D1%80%D1%85%D0%BE%D0%B2%D0%B0%D1%8F%20%D0%B5%D0%B7%D0%B4%D0%B0/%D0%9B%D0%BE%D1%88%D0%B0%D0%B4%D0%BA%D0%B8/%D0%9D%D0%BE%D0%B2%D0%BE%D1%81%D1%82%D0%B8/%D0%9F%D0%BE%D1%80%D0%BE%D0%B4%D1%8B/andalusian_horse_by_ele6767-d5jkfh1.jpg"},
];
const container = document.getElementById("horses-container");
const cartItems = document.getElementById("cart-items");
const totalEI = document.getElementById("total");
const horseSound = document.getElementById("horse-sound");
let cart = [];

horses.forEach(horse => {
  const card = document.createElement("div");
  card.classList.add("horse-card");
  card.innerHTML = `
    <img src="${horse.img}" alt="${horse.name}">
    <div class="info">
      <h2>${horse.name}</h2>
      <p>Тукуму: ${horse.breed}</p>
      <p class="price">$${horse.price}</p>
      <button>Сатып алуу</button>
    </div>
  `;
  card.querySelector("button").addEventListener("click", () => {
    cart.push(horse);
    updateCart();
    horseSound.currentTime = 0;
    horseSound.play();
  });
  container.appendChild(card);
});

function updateCart(){
  cartItems.innerHTML="";
  let total=0;
  cart.forEach(item=>{
    const li=document.createElement("li");
    li.textContent=`${item.name} - $${item.price}`;
    cartItems.appendChild(li);
    total+=item.price;
  });
  totalEl.textContent=total;
}

// PayPal Checkout
paypal.Buttons({
  createOrder: function(data, actions){
    return actions.order.create({purchase_units:[{amount:{value:totalEl.textContent}}]});
  },
  onApprove: function(data, actions){
    return actions.order.capture().then(function(details){
      alert('Төлөм ийгиликтүү болду, рахмат '+details.payer.name.given_name+'!');
      cart=[];
      updateCart();
    });
  }
}).render('#paypal-button-container');
