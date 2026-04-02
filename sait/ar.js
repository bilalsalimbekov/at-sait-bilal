// Жылкылардын маалымат базасы
const horseData = [
    { name: "Ахалтеке (Алтын)", price: "$50,000", img: "https://images.unsplash.com/photo-1598974357801-cbca100e65d3?w=500" },
    { name: "Англис Таза Кандуу", price: "$120,000", img: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=500" },
    { name: "Фриз (Кара Сулуу)", price: "$40,000", img: "https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?w=500" },
    { name: "Араб Жылкысы", price: "$60,000", img: "https://images.unsplash.com/photo-1566252315511-5e76a3ad1fa3?w=500" },
    { name: "Шайр (Дөө)", price: "$25,000", img: "https://images.unsplash.com/photo-1601993413317-009d6f345579?w=500" },
    { name: "Кыргыз Жылкысы", price: "$8,000", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500" },
    { name: "Аппалуза", price: "$18,000", img: "https://images.unsplash.com/photo-1530260626688-048279320445?w=500" },
    { name: "Андалуз", price: "$30,000", img: "https://images.unsplash.com/photo-1594220023414-2503930e4635?w=500" },
    { name: "Орлов Рысагы", price: "$22,000", img: "https://images.unsplash.com/photo-1536415474693-013756d1f974?w=500" },
    { name: "Мустанг", price: "$15,000", img: "https://images.unsplash.com/photo-1528659146123-575037d4566c?w=500" },
    // Калган 10 жылкыны автоматтык түрдө кошуу үчүн ушул тизмени көбөйтөбүз
];

// Сайт ачылганда иштей турган функция
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById('horse-grid');
    
    // 20 даана кылып чыгаруу (маалыматты кайталоо менен)
    const fullList = [...horseData, ...horseData]; 

    fullList.forEach(horse => {
        const card = document.createElement('div');
        card.className = 'horse-card';
        
        card.innerHTML = `
            <img src="${horse.img}" alt="${horse.name}" class="horse-img">
            <div class="horse-info">
                <h3 class="horse-name">${horse.name}</h3>
                <p class="horse-price">${horse.price}</p>
                <button class="btn-buy" onclick="buyHorse('${horse.name}')">САТЫП АЛУУ</button>
            </div>
        `;
        grid.appendChild(card);
    });
});

function buyHorse(name) {
    alert(name + " боюнча өтүнмө кабыл алынды! Биздин менеджер жакында сизге байланышат.");
}