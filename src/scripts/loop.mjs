// Vídeo do topo: o poster já está na página. O vídeo só é baixado se for tocar, e sempre dá para parar.

/** Toca sozinho, a menos que a pessoa tenha pedido menos movimento ou economia de dados. */
export const playsAlone = ({ reducedMotion, saveData }) => !reducedMotion && !saveData;

export function setupLoop(root, { reducedMotion, saveData }) {
  const video = root.querySelector('video');
  const button = root.querySelector('button');
  let wanted = playsAlone({ reducedMotion, saveData });

  const sync = () => {
    button.textContent = wanted ? button.dataset.pause : button.dataset.play;
  };
  const play = () =>
    video.play().catch((error) => {
      // AbortError é só a rolagem parando o vídeo antes de ele carregar; o resto é o navegador recusando tocar.
      if (error.name === 'AbortError') return;
      wanted = false;
      sync();
    });

  // O vídeo aparece por cima do poster só quando tem imagem para mostrar.
  video.addEventListener('playing', () => video.classList.remove('opacity-0'));
  button.addEventListener('click', () => {
    wanted = !wanted;
    sync();
    if (wanted) play();
    else video.pause();
  });
  // Fora da tela não toca nem baixa.
  new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (wanted) play();
    },
    { threshold: 0.25 },
  ).observe(video);

  sync();
  button.hidden = false;
}
