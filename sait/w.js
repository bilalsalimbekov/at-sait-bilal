// Сатып алуу кнопкасы
function buyHorse(name) {
    alert('Сиз ' + name + ' сатып алууга арыз бердиңиз!');
}

// Байланыш формасы
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Билдирүү жөнөтүлдү!');
    this.reset();
});