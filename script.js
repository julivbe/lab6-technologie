const SUPABASE_URL = 'https://qzhdirnykrsejvpguxmn.supabase.co/rest/v1/';
const SUPABASE_KEY = 'sb_publishable_wVz7rHj6zvvNORDTzydvjw_Be4WXnuB';

const headers = {
    'apikey': SUPABASE_KEY,
    'Authorization': `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json'
};

async function pobierzArtykuly() {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/article?select=*`, { headers });
    const articles = await response.json();
    
    const list = document.getElementById('articles-list');
    list.innerHTML = '';

    articles.forEach(article => {
        const div = document.createElement('div');
        div.className = 'bg-white p-6 rounded-lg shadow-md';
        div.innerHTML = `
            <h3 class="text-2xl font-bold text-gray-800">${article.title}</h3>
            <h4 class="text-lg text-gray-600 mb-2">${article.subtitle}</h4>
            <p class="text-sm text-blue-500 mb-4 font-semibold">
                Autor: ${article.author} | Data: ${new Date(article.created_at).toLocaleString()}
            </p>
            <p class="text-gray-700">${article.content}</p>
        `;
        list.appendChild(div);
    });
}

document.getElementById('add-article-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const newArticle = {
        title: document.getElementById('title').value,
        subtitle: document.getElementById('subtitle').value,
        author: document.getElementById('author').value,
        content: document.getElementById('content').value
    };

    await fetch(`${SUPABASE_URL}/rest/v1/article`, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(newArticle)
    });

    document.getElementById('add-article-form').reset();
    pobierzArtykuly();
});

pobierzArtykuly();