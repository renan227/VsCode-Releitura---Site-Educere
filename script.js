// Mensagem de confirmação no console para mostrar que o JS está ativo
console.log("Sistema da Fundação Educere carregado com sucesso!");

// Interatividade: Muda a cor do título ao passar o mouse
const titulo = document.querySelector('.hero h1');

titulo.addEventListener('mouseover', () => {
    titulo.style.color = '#ffc107'; // Muda para amarelo
});

titulo.addEventListener('mouseout', () => {
    titulo.style.color = 'white'; // Volta para branco
});