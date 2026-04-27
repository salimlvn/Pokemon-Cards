let display = document.getElementById("pokedex-container");

fetch("pokedex.json")
  .then((response) => response.json())
  .then((pokedex) => {
    let cards = "";

    pokedex.forEach((pokemon) => {
      let id = pokemon.id;
      let name = pokemon.name.english;
      let image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
      let types = pokemon.type;
      let typesForCard = "";
      let TypeClass = types[0].toLowerCase();

      types.forEach((type) => {
        typesForCard += `
            <span class="${type.toLowerCase()}">${type}</span>
        `;
      });

      cards += `
        <div class="pokemon-cards" ${TypeClass}>
            <div class="pokemon-content-wrapper">
                <img src="${image}" alt="${name}">
                <h5>${id}</h5>
                <a href="https://pokemondb.net/pokedex/${name}" target="_blank">${name}</a>
                <div class="pokemon-type">
                    ${typesForCard}
                </div>
            </div>
        </div>
      `;
    });   
    display.innerHTML = cards;
  });
