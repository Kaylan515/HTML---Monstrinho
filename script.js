//1. Esperar a pagina carregar
// window - representa a janela do navegador
// addEventListener ()- adiciona um evento
// load = significa quando toda pagina terminar de carregar (HTML, Vídeo, imagens)
// () = {} é uma função arrow que executa o código dentro dela.
// Tudo que estiver dentro desse bloco, so vai rodar depois que a pagina carregar
window.addEventListener("load", () => {


  //2. Criando um elemento de vídeo
  //documento - representa o HTML da página
  //createElement("video"); - cria um elemento <video> dinamico com JS
  // <video> </video>
  const video = document.createElement("video");


  //3. Esta parte seleciona a div criada no HTML
  //querySelector(".divVideo") = ele faz uma busca pelo elemento no html, classe chamada divVideo
  //o JS pega essa div criada pra colocar o video dentro dela
  const divVideo = document.querySelector(".divVideo");

  //4. Definindo o arquivo do video
  //src = é o caminho do video, é a pasta onde estara o video
  video.src = "img/villain.mp4";

  //5. esta parte faz o video tocar automaticamente
  video.autoplay = true;

  //6. deixo o video sem som
  video.muted = true;

  //7. melhor funcionamento no celular
  //playsInline = impede que o video abra em tela cheia no celular
  //continuar dentro da página
  video.playsInline = true;

  //8. Faz o video repetir
  video.loop = true;

  //9. deixa o video invisivel no inicio
  //opacity controla a transparência, 0 totalmente invisível e 1 totalmente visível
  video.style.opacity = 0;


  //10. Espere o vídeo carregar totalmente
  //Canplaythrough evento que acontece quando o video ja carregou o suficiente pra
  //executar sem travar
  video.addEventListener("canplaythrough", () => { //Evento Canplaythrough})

    //11. tornar o video visível
    //quanto estiver ok ele aparece na tela
    //evita problemas no video

    video.style.opacity = 1;
  });

  //12. <div class="divVideo"> </div>
  // <video src="img...mp4"></video>
  // 

  divVideo.appendChild(video);

  const botao = document.getElementById("botaoMonstro");
  const mensagem = document.getElementById("mensagemMonstro");
  const frases = [
    "Olá humano!",
    "Você gosta de programar?",
    "JavaScript é divertido!",
    "Continue estudando programação!",
    "Vamos aprender mais código!"
  ];

  let indice = 0;
  if (mensagem) mensagem.textContent = "";

  if (botao) {
    botao.addEventListener("click", () => {
      if (!mensagem) return;
      mensagem.textContent = frases[indice];
      indice = (indice + 1) % frases.length;
    });
  }

});
