
const articles = [
  {
    title: "Elon Musk and SpaceX: Next Mars Mission",
    date: "2025-07-28",
    author: "Priyadharshini",
    description: "Read more about Elon Musk's plan for Mars at <a href='https://www.spacex.com/mars' target='_blank'>SpaceX Mars</a>."
  },
  {
    title: "Tesla's AI and Robotaxis Update",
    date: "2025-07-20",
    author: "Tech Analyst",
    description: "Tesla is redefining autonomy. Details here: <a href='https://www.tesla.com/autopilot' target='_blank'>Tesla Autopilot</a>."
  },
  {
    title: "Neuralink’s First Human Trials",
    date: "2025-07-10",
    author: "Neuro Journal",
    description: "A breakthrough in brain-computer interface: <a href='https://www.neuralink.com/' target='_blank'>Neuralink.com</a>."
  }
];

const container = document.getElementById('articles-container');

articles.forEach(article => {
  const tile = document.createElement('div');
  tile.className = 'article-tile';

  tile.innerHTML = `
    <h3>${article.title}</h3>
    <div class="article-meta">${article.date} | by ${article.author}</div>
    <div class="article-description">${article.description}</div>
  `;

  container.appendChild(tile);
});

