const defaultCharacters = [
    {
        name: "Mario",
        game: "Super Mario",
        role: "Hero",
        image: "images/mario.png"
    },
    {
        name: "Sonic",
        game: "Sonic the Hedgehog",
        role: "Hero",
        image: "images/sonic.png"
    },
    {
        name: "Lara Croft",
        game: "Tomb Raider",
        role: "Explorer",
        image: "images/lara.png"
    },
    {
        name: "Kratos",
        game: "God of War",
        role: "Warrior",
        image: "images/kratos.png"
    },
    {
        name: "Master Chief",
        game: "Halo",
        role: "Soldier",
        image: "images/master-chief.png"
    },
    {
        name: "Ryu",
        game: "Street Fighter",
        role: "Fighter",
        image: "images/Ryu.png"
    },
    {
        name: "Link",
        game: "The Legend of Zelda",
        role: "Hero",
        image: "images/Link.png"
    },
    {
        name: "Cloud Strife",
        game: "Final Fantasy VII",
        role: "Warrior",
        image: "images/Cloud.png"
    },
    {
        name: "Chun-Li",
        game: "Street Fighter",
        role: "Fighter",
        image: "images/Chun-Li.png",
      },
      {
        name: "Batman",
        game: "Batman Arkham",
        role: "Hero",
        image: "images/batman.png"
    }
];

let savedCharacters = [];

try {
    savedCharacters = JSON.parse(
        localStorage.getItem("characters") || "[]"
    );
} catch (error) {
    savedCharacters = [];
}

let characters = [
    ...defaultCharacters,
    ...savedCharacters.filter(saved =>
        !defaultCharacters.some(character =>
            character.name.toLowerCase() === saved.name.toLowerCase()
        )
    )
];

const container = document.getElementById("characters");
const search = document.getElementById("search");
const form = document.getElementById("character-form");

function saveCharacters() {
    localStorage.setItem("characters", JSON.stringify(characters));
}

function displayCharacters(list) {
    container.innerHTML = "";

    list.forEach(character => {
        const card = document.createElement("div");
        card.className = "character";

        const img = document.createElement("img");
        img.src = character.image;
        img.alt = character.name;

        const title = document.createElement("h3");
        title.textContent = character.name;

        const game = document.createElement("p");
        game.textContent = "Game: " + character.game;

        const role = document.createElement("p");
        role.textContent = "Role: " + character.role;

        card.append(img, title, game, role);
        container.appendChild(card);
    });
}

search.addEventListener("input", function() {
    const query = this.value.toLowerCase();

    const filtered = characters.filter(character =>
        character.name.toLowerCase().includes(query) ||
        character.game.toLowerCase().includes(query)
    );

    displayCharacters(filtered);
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const newCharacter = {
        name: document.getElementById("name").value.trim(),
        game: document.getElementById("game").value.trim(),
        role: document.getElementById("role").value.trim(),
        image: document.getElementById("image").value.trim()
    };

    characters.push(newCharacter);

    saveCharacters();
    displayCharacters(characters);
    form.reset();

    alert("Character saved successfully!");
});

saveCharacters();
displayCharacters(characters);