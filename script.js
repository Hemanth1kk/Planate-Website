const planets = [
    {
        name: "Mercury",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg",
        description: "Mercury is the smallest planet and closest to the Sun."
    },
    {
        name: "Venus",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg",
        description: "Venus is the hottest planet due to its thick atmosphere."
    },
    {
        name: "Earth",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
        description: "Earth is the only known planet that supports life."
    },
    {
        name: "Mars",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg",
        description: "Mars is known as the Red Planet."
    },
    {
        name: "Jupiter",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg",
        description: "Jupiter is the largest planet in our solar system."
    },
    {
        name: "Saturn",
        image: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
        description: "Saturn is famous for its beautiful ring system."
    },
    {
        name: "Uranus",
        image: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg",
        description: "Uranus rotates on its side."
    },
    {
        name: "Neptune",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg",
        description: "Neptune is the farthest planet from the Sun."
    }
];

const container = document.getElementById("planet-container");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const closeBtn = document.getElementById("close");

planets.forEach(planet => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${planet.image}" alt="${planet.name}">
        <h3>${planet.name}</h3>
        <button onclick="openModal('${planet.name}', '${planet.description}')">Explore</button>
    `;

    container.appendChild(card);
});

function openModal(name, description) {
    modalTitle.textContent = name;
    modalDescription.textContent = description;
    modal.style.display = "flex";
}

closeBtn.onclick = function() {
    modal.style.display = "none";
};

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};
