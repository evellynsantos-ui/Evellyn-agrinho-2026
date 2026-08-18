let count = 0;
let curtiu = false;

const likeBtn = document.getElementById('like-btn');
const countElement = document.getElementById('count');
const likeText = document.getElementById('like-text');

likeBtn.addEventListener('click', () => {
  // Adiciona animação de clique
  likeBtn.classList.add('pulsar');
  setTimeout(() => likeBtn.classList.remove('pulsar'), 300);

  // Lógica para curtir/descurtir
  if (!curtiu) {
    count++;
    curtiu = true;
    likeText.innerText = 'Curtido!';
    likeBtn.style.backgroundColor = '#9d4edd';
  } else {
    count--;
    curtiu = false;
    likeText.innerText = 'Curtir';
    likeBtn.style.backgroundColor = '#8a2be2';
  }

  // Atualiza o número na tela
  countElement.innerText = count;
});
