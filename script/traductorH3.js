const btnTraducir=document.getElementById("btnTraP");
let idiomaActual="espanol";

btnTraducir.addEventListener('click', ()=>{
    if (idiomaActual==="espanol") {
        idiomaActual="ingles";
        espanolAingles();
    } else {
        idiomaActual="espanol";
        inglesAespanol();
    }
    return;
});

// de español a inglés
function espanolAingles(){
    document.getElementById("h1Proj").textContent="My portfolio";
    document.getElementById("smaProj").textContent="Web developer";
    document.getElementById("iniProj").textContent="Home";
    document.getElementById("habProj").textContent="Skills";
    btnTraducir.textContent="Translate";
    document.getElementById("h2Proj").textContent="JavaScript Games with Phaser 3";
    document.getElementById("cuProj").textContent="Hungry Cockroach Game";
    document.getElementById("textCu").textContent="A game created using JavaScript and the Phaser 3 framework. It was developed to improve my programming skills by utilizing a framework to help manage scenes and collisions between elements on the canvas. The game features a cockroach that must consume food to grow while dodging larger insects; as it grows, it becomes capable of eating other characters that appear on the screen.";
    document.getElementById("caProj").textContent="Chaos game";
    document.getElementById("textCa").textContent="A game also created using the Phaser 3 framework. It was developed to further improve my JavaScript programming skills, as well as my experience with using scenes and managing game levels. The game features a dinosaur that must destroy everything in its path while defending itself against the military forces trying to stop it.";
}
// de inglés a español
function inglesAespanol(){
    document.getElementById("h1Proj").textContent="Mi portafolio";
    document.getElementById("smaProj").textContent="Desarrollador web";
    document.getElementById("iniProj").textContent="Inicio";
    document.getElementById("habProj").textContent="Habilidades";
    btnTraducir.textContent="Traducir";
    document.getElementById("h2Proj").textContent="Juegos JavaScript con Phaser 3";
    document.getElementById("cuProj").textContent="Juego de la cucaracha hambrienta";
    document.getElementById("textCu").textContent="Juego creado con JavaScript y con el framework de Phaser 3. Es un juego hecho para mejorar mis conocimientos de programación mediante el uso de un framework para ayudarme a manejar las escenas y las colisiones entre los elementos del canvas. El juego trata de una cucaracha que tiene que ir comiendo alimento para crecer y esquivar a los insectos más grandes que ella, a medida que va creciendo podrá comerse a otros personajes que van apareciendo por la pantalla.";
    document.getElementById("caProj").textContent="Juego del caos";
    document.getElementById("textCa").textContent="Juego creado también con el framework Phaser 3. Hecho para seguir mejorando mi nivel de programación con JavaScript y el uso de escenas y el control de niveles. El juego consiste en un dinosaurio que debe destruir todo lo que encuentra a su paso y defenderse de las fuerzas militares que intentan detenerlo.";

}

// botón de volver arriba
const btnArriba=document.getElementById("arriba");

window.addEventListener("scroll", function(){
    if (window.scrollY>250) btnArriba.style.display="block";
    else btnArriba.style.display="none";
});

btnArriba.addEventListener("click", function(){
    window.scrollTo({
        top: 0, behavior: "smooth"
    });
});