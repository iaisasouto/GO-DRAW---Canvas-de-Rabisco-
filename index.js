// Pega o elemento canvas do HTML
const canvas = document.getElementById('draw');

// Pega o contexto 2D para poder desenhar no canvas
const ctx = canvas.getContext('2d');

colorPicker.addEventListener('input', (e) => {
  currentColor = e.target.value; // Atualiza a cor quando o usuário escolher uma nova
});

// Variável para identificar se o mouse está pressionado ou não
// Se estiver pressionado, significa que o usuário está desenhando
let desenhando = false;

// Diz: quando o botão do mouse é pressionado dentro do canvas, começa a desenhar
canvas.addEventListener('mousedown', () => {
  desenhando = true; // Desenhando é ativado
});
// Diz: quando o botão do mouse é solto, para de desenhar
canvas.addEventListener('mouseup', () => {
  desenhando = false; // Desenhando é desativado
  ctx.beginPath();    // reseta o caminho para evitar linhas ligando os desenhos
});

// Diz: se o mouse está se movendo, executa a função abaixo, caso contrário, não faz nada
canvas.addEventListener('mousemove', (e) => {
  if (!desenhando) return;

  // Pega as coordenadas x e y do mouse dentro do canvas
  const x = e.offsetX;
  const y = e.offsetY;

  // Define a largura da linha que vamos desenhar
  ctx.lineWidth = 2;

  // Define o formato das pontas das linhas como arredondadas (mais bonitinho)
  ctx.lineCap = 'round';

  // "Define" a cor escolhida para o desenho      
  ctx.strokeStyle = currentColor;

  // Cria uma linha até as coordenadas atuais do mouse
  ctx.lineTo(x, y);

  // Desenha a linha na tela
  ctx.stroke();

  // Reseta o caminho, para não ligar a linha atual com a próxima
  ctx.beginPath();

  // Move o ponto inicial do próximo traço para as coordenadas atuais do mouse
  ctx.moveTo(x, y);
});