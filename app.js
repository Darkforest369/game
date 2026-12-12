const games = [
  {
    title: "Family Feud (Christmas Feud)",
    description:
      "A real-time, multiplayer party game where teams guess the most popular answers. Features a live projector presentation mode.",
    link: "https://online-family-feud.onrender.com",
    status: "Playable Now",
    accent: "#22d3ee"
  },
  {
    title: "Find the Murderer",
    description:
      "A social deduction game based on a Minecraft ARG. Someone in the room is not who they seem...",
    link: "#",
    status: "In Development",
    accent: "#ec4899"
  }
];

const gameGrid = document.querySelector("#game-grid");

function createGameCard(game, index) {
  const card = document.createElement("article");
  card.className = "game-card";
  card.style.setProperty("--card-accent", game.accent);

  const image = document.createElement("div");
  image.className = "game-card__image";
  image.setAttribute("role", "img");
  image.setAttribute(
    "aria-label",
    `Placeholder artwork for ${game.title}`
  );

  const number = document.createElement("span");
  number.className = "game-card__number";
  number.setAttribute("aria-hidden", "true");
  number.textContent = String(index + 1).padStart(2, "0");

  image.appendChild(number);

  const content = document.createElement("div");
  content.className = "game-card__content";

  const topline = document.createElement("div");
  topline.className = "game-card__topline";

  const title = document.createElement("h3");
  title.textContent = game.title;

  const status = document.createElement("span");
  const isPlayable = game.status === "Playable Now";

  status.className = `status ${
    isPlayable ? "status--playable" : "status--development"
  }`;
  status.textContent = game.status;

  topline.append(title, status);

  const description = document.createElement("p");
  description.className = "game-card__description";
  description.textContent = game.description;

  let action;

  if (isPlayable) {
    action = document.createElement("a");
    action.href = game.link;
    action.target = "_blank";
    action.rel = "noopener noreferrer";
    action.className = "game-card__action";
    action.textContent = "Play Now";
    action.setAttribute("aria-label", `Play ${game.title}`);
  } else {
    action = document.createElement("button");
    action.type = "button";
    action.className = "game-card__action";
    action.textContent = "Coming Soon";
    action.disabled = true;
  }

  content.append(topline, description, action);
  card.append(image, content);

  return card;
}

games.forEach((game, index) => {
  gameGrid.appendChild(createGameCard(game, index));
});