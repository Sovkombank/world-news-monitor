const API_KEY = '69898a1efa224b858c34bb2aa859aa91'; // Возьмите на newsapi.org

async function fetchNews(query = 'world politics') {
    const grid = document.getElementById('news-grid');
    const loader = document.getElementById('loader');
    
    loader.style.display = 'block';
    grid.innerHTML = '';

    // Формируем запрос: ищем по теме + исключаем мусор
    const url = `https://newsapi.org{query}&language=ru&sortBy=publishedAt&apiKey=${API_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.articles.length === 0) {
            loader.innerText = 'По вашему запросу новостей не найдено.';
            return;
        }

        renderNews(data.articles);
    } catch (error) {
        loader.innerText = 'Ошибка соединения с сервером.';
    }
}

function renderNews(articles) {
    const grid = document.getElementById('news-grid');
    const loader = document.getElementById('loader');
    loader.style.display = 'none';

    articles.forEach(art => {
        if(!art.title || art.title.includes('[Removed]')) return;

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img class="card-img" src="${art.urlToImage || 'https://unsplash.com'}" alt="img">
            <div class="card-content">
                <span class="card-tag">${art.source.name}</span>
                <h3>${art.title}</h3>
                <p>${art.description ? art.description.slice(0, 120) + '...' : 'Нажмите, чтобы узнать подробности этого события.'}</p>
                <a href="${art.url}" target="_blank" style="color: #e50914; text-decoration: none; font-weight: bold; font-size: 0.8rem;">АНАЛИЗ СОБЫТИЯ →</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Загрузка по умолчанию
fetchNews('Trump OR War OR NATO');
