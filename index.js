const btnEl = document.getElementById("btn");
const animeContainerEl = document.querySelector(".anime-container");
const animeImgEl = document.querySelector(".anime-img");
const animeNameEl = document.querySelector(".anime-name");

btnEl.addEventListener("click", async function() {
   try{
    btnEl.disabled = true;//kliklenende muveqqeti deaktiv olur ve loading bildirisi verir
    btnEl.innerText = "Loading...";

    const randomId = Math.floor(Math.random() * 1000) + 1;
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
    const data = await response.json();

    const pokeName = data.name;//Pokemon adi
    const pokeImg = data.sprites.front_default;//pokemon sekli

    //Ekranda gorunen qisim
    animeImgEl.src = pokeImg;
    //bas herfi boyutdum
    animeNameEl.innerText = pokeName.charAt(0).toUpperCase()+pokeName.slice(1);

    animeContainerEl.style.display = "block";
   }
   catch (error){
    console.error("Error");
    animeNameEl.innerText = "Pokemon isn't found.";
   }finally{
    btnEl.disabled = false;
    btnEl.innerText = "Pokemon"
   }
});