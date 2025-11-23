const dorsoCarta = 0;
const asDeCopas = 1;
const dosDeCopas = 2;
const tresDeCopas = 3;
const cuatroDeCopas = 4;
const cincoDeCopas = 5;
const seisDeCopas = 6;
const sieteDeCopas = 7;
const sotaDeCopas = 10;
const caballoDeCopas = 11;
const reyDeCopas = 12;
const sonidoCarta: HTMLAudioElement = new Audio('sounds/flipcard-91468.mp3');
const sonidoBarajar: HTMLAudioElement = new Audio('sounds/shuffle-cards-46455.mp3');

var puntuacionJugador = 0;

const muestraPuntuacion = () => {
    const elementoPuntuacion = document.getElementById("puntuacion");
    if (elementoPuntuacion !== null && elementoPuntuacion !== undefined) {
        elementoPuntuacion.textContent = `Puntuación: ${puntuacionJugador}`;
    }};

const dameCarta = () => {
  let numero = Math.floor(Math.random() * 10) + 1;

  if (numero > 7) numero += 2;

  return numero;
};


const botonPedirCarta = document.getElementById("pedir-carta") as HTMLButtonElement;
if (botonPedirCarta !== null && botonPedirCarta !== undefined) {
    botonPedirCarta.addEventListener("click", () => {
      const carta = dameCarta();
      sonidoCarta.currentTime = 0;
      sonidoCarta.play();
      console.log(`Carta obtenida: ${carta}`);
      mostrarCarta(carta);
      sumarPuntuacion(carta);

  if (puntuacionJugador > 7.5) {
    alert("Game Over");
    botonPedirCarta.disabled = true;
    botonMePlanto.disabled = true;

  }
});
}

const mostrarCarta = (carta: number): void => {
  const elementoCarta = document.getElementById("carta") as HTMLImageElement;

  if (!elementoCarta) return;

  let url = "";

  switch (carta) {
    case asDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/1_as-copas.jpg";
      break;
    case dosDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/2_dos-copas.jpg";
      break;
    case tresDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/3_tres-copas.jpg";
      break;
    case cuatroDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/4_cuatro-copas.jpg";
      break;
    case cincoDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/5_cinco-copas.jpg";
      break;
    case seisDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/6_seis-copas.jpg";
      break;
    case sieteDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/7_siete-copas.jpg";
      break;
    case sotaDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/10_sota-copas.jpg";
      break;
    case caballoDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/11_caballo-copas.jpg";
      break;
    case reyDeCopas:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/copas/12_rey-copas.jpg";
      break;
    default:
      url = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/back.jpg";
  }

  elementoCarta.src = url;
};

const valorCarta = (carta: number): number => {
  if (carta >= 10) {
    return 0.5;
  }
  return carta;
};

const sumarPuntuacion = (carta: number): void => {
  puntuacionJugador += valorCarta(carta);
  muestraPuntuacion();
};


const botonMePlanto = document.getElementById("me-planto") as HTMLButtonElement;
const plantarse = () => {
  botonPedirCarta.disabled = true;
  botonMePlanto.disabled = true;

  let mensaje = "";

  if (puntuacionJugador < 4) {
    mensaje = "Has sido muy conservador.";
  } else if (puntuacionJugador === 5) {
    mensaje = "Te ha entrado el canguelo eh?";
  } else if (puntuacionJugador === 6 || puntuacionJugador === 7) {
    mensaje = "Casi casi...";
  } else if (puntuacionJugador === 7.5) {
    mensaje = "¡Lo has clavado! ¡Enhorabuena!";
  }
  

  alert(mensaje);
};

botonMePlanto.addEventListener("click", plantarse);

const botonNuevaPartida = document.getElementById("nueva-partida") as HTMLButtonElement;
const nuevaPartida = () => {
  puntuacionJugador = 0;
  muestraPuntuacion();
  sonidoBarajar.currentTime = 0;
      sonidoBarajar.play();
   
  const elementoCarta = document.getElementById("carta") as HTMLImageElement;
  if (elementoCarta) {
    elementoCarta.src = "https://raw.githubusercontent.com/Lemoncode/fotos-ejemplos/main/cartas/back.jpg";
  }
  botonPedirCarta.disabled = false;
  botonMePlanto.disabled = false;
}

botonNuevaPartida.addEventListener("click", nuevaPartida);