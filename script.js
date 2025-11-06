// Script simples: exibe alerta ao clicar em um card
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        alert('Você abriu o card: ' + card.querySelector('h2').textContent);
    });
});