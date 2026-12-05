const lists = {
  stories: document.querySelector("#stories"),
  archive: document.querySelector("#archive"),
};

for (const episode of episodes) {
  const item = document.createElement("li");
  item.className = "episode";

  const image = document.createElement("img");
  image.src = episode.thumbnail;
  image.alt = `Episode ${episode.episode}: ${episode.title}`;
  image.width = 1080;
  image.height = 1920;
  image.loading = "lazy";

  const url = (episode.url || "").trim();
  if (url) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.append(image);
    item.append(link);
  } else {
    const card = document.createElement("div");
    card.className = "card";
    card.append(image);
    item.append(card);
  }

  const list = episode.series === "stories" ? lists.stories : lists.archive;
  list.append(item);
}

// Hide a section that has no episodes yet.
for (const list of Object.values(lists)) {
  if (!list.children.length) list.closest("section").hidden = true;
}
