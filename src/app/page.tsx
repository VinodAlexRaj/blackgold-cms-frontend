// src/app/page.tsx
import React from 'react';

const STRAPI_API_URL = 'https://blackgold-cms-strapi.onrender.com';
const API_TOKEN = '3a939134da45c7a12f9cf03962544ca647c8ddcd564cfe64c3282d5c7a50ed9d17a7ba58d83ae16e4d53de8e1a2c7d243567aec4a524557c1b0b13beba840753a8e3616838f3f6304561ad633b3c8257e9845ad9d375c5eecc89ab95bb499db41395bc2de041766273017e103d23326e401adbc916fe28e88e4bc5afdbe6d2e7';

async function fetchFromStrapi(endpoint: string) {
  const res = await fetch(`${STRAPI_API_URL}/api/${endpoint}`, {
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
    },
    next: { revalidate: 10 }, // ISR: revalidate every 10 seconds
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data from Strapi');
  }

  return res.json();
}

export default async function Home() {
  const articles = await fetchFromStrapi('articles'); // replace 'articles' with your content type

  return (
    <div>
      <h1>Articles</h1>
      <ul>
        {articles.data.map((article: any) => (
          <li key={article.id}>{article.attributes.title}</li>
        ))}
      </ul>
    </div>
  );
}
