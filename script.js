const apiKey = "fc65b1d9f23c4bb8aa15745d901689f6";  // daftar di https://newsapi.org/

const newsContainer = document.getElementById("newsContainer");

// Fungsi ambil berita terkini
async function getTopHeadlines() {
  try {
    const res = await fetch(`https://newsapi.org/v2/top-headlines?country=id&apiKey=${apiKey}`);
    const data = await res.json();

    if (data.articles.length === 0) {
      newsContainer.innerHTML = "<p>Tidak ada berita terkini.</p>";
      return;
    }

    displayNews(data.articles);
  } catch (error) {
    newsContainer.innerHTML = "<p style='color:red'>Gagal memuat berita.</p>";
    console.error(error);
  }
}

// Fungsi cari berita
async function searchNews() {
  const keyword = document.getElementById("searchInput").value.trim();
  if (!keyword) {
    getTopHeadlines();
    return;
  }

  try {
    const res = await fetch(`https://newsapi.org/v2/everything?q=${keyword}&language=id&sortBy=publishedAt&apiKey=${apiKey}`);
    const data = await res.json();

    if (data.articles.length === 0) {
      newsContainer.innerHTML = "<p>Tidak ada berita untuk kata kunci tersebut.</p>";
      return;
    }

    displayNews(data.articles);
  } catch (error) {
    newsContainer.innerHTML = "<p style='color:red'>Gagal mencari berita.</p>";
    console.error(error);
  }
}

// Fungsi tampilkan berita
function displayNews(articles) {
  newsContainer.innerHTML = "";
  articles.forEach(article => {
    const card = document.createElement("div");
    card.className = "news-card";

    card.innerHTML = `
      <img src="${article.urlToImage || 'https://via.placeholder.com/800x400'}" alt="Gambar Berita">
      <h2>${article.title}</h2>
      <p>${article.description || ""}</p>
      <a href="${article.url}" target="_blank">Baca selengkapnya</a>
    `;

    newsContainer.appendChild(card);
  });

  fetch('https://newsapi.org/v2/top-headlines?country=id&apiKey=fc65b1d9f23c4bb8aa15745d901689f6')
  .then(res => res.json())
  .then(data => {
     // tampilkan data
  })
  .catch(() => {
     document.getElementById("berita").innerHTML = "Gagal memuat berita.";
  });
}


// Load berita saat pertama dibuka
getTopHeadlines();
