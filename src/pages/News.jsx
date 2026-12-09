
import { useState } from 'react';
import '../styles/news.css';
import { publicAsset } from '../utils/publicAsset';

const articles = [
  {
    id: 1,
    category: 'SPOTTED TOGETHER',
    date: 'EXCLUSIVE — J&J NEWS',
    title: 'Jennie and Jungkook spark conversation after being spotted together.',
    image: publicAsset('images/news/paparazzi.jpg'),
    imageAlt: 'Jennie and Jungkook photographed together by paparazzi',
    featured: true,
    paragraphs: [
      'Jennie and Jungkook are once again at the center of online conversations after being photographed together during a quiet outing.',
      'The candid pictures quickly circulated across social media, with fans discussing their coordinated looks and the relaxed atmosphere of the moment.',
      'Despite their busy schedules and international projects, the two continue to find time away from the spotlight.',
    ],
  },
  {
    id: 2,
    category: 'FASHION & CAMPAIGNS',
    date: 'GLOBAL CAMPAIGN',
    title: 'Jennie and Jungkook join forces for a Calvin Klein campaign.',
    image: publicAsset('images/news/calvin-klein.jpg'),
    imageAlt: 'Jennie and Jungkook in a Calvin Klein fashion campaign',
    featured: false,
    paragraphs: [
      'Two global icons, one campaign. Jennie and Jungkook come together for a special Calvin Klein collaboration, bringing their individual styles into one visual story.',
      'The campaign combines minimalist styling, denim silhouettes and a confident aesthetic, highlighting the chemistry between the two artists.',
      'The photographs quickly became a talking point among fashion fans, with the duo appearing in both individual portraits and joint campaign images.',
    ],
  },
  {
    id: 3,
    category: 'MUSIC & TOUR',
    date: 'TOUR CONCLUSION',
    title: 'The Ruby Experience concludes, leaving a lasting impression on K-pop.',
    image: publicAsset('images/news/ruby-experience.jpg'),
    imageAlt: 'Jennie performing on stage during The Ruby Experience',
    featured: false,
    paragraphs: [
      'The Ruby Experience has officially come to an end. After a run of unforgettable performances, Jennie closes an important chapter in her solo career.',
      'The tour continues to be celebrated by fans and music commentators as one of the standout solo K-pop touring experiences, praised for its visual direction, live performances and artistic identity.',
      'From the opening moments to the final night, The Ruby Experience transformed the Ruby era into a full live experience — one that fans will remember for years to come.',
    ],
  },
  {
    id: 4,
    category: 'MUSIC & TOUR',
    date: 'WORLD TOUR',
    title: 'Jungkook takes his solo music to stages around the world.',
    image: publicAsset('images/news/jungkook-tour.jpg'),
    imageAlt: 'Jungkook performing during his solo world tour',
    featured: false,
    paragraphs: [
      'Jungkook continues to expand his solo career with a tour dedicated to his music, performances and evolving artistic identity.',
      'With powerful live vocals, carefully produced stages and a setlist celebrating different moments of his career, the tour has become a major highlight for his fans around the world.',
      'Each stop brings a new connection with the audience, reinforcing his presence as a global solo performer.',
    ],
  },
];

function News() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section className="news-section" id="news">

      <div className="news-heading">
        <span className="news-eyebrow">THE LATEST — J&J EDITION</span>

        <h2>
          IN THE
          <br />
          <span>SPOTLIGHT.</span>
        </h2>

        <p>
          The latest stories, appearances, campaigns
          and milestones from Jennie and Jungkook.
        </p>
      </div>

      <div className="news-topline">
        <span>NEWS & EDITORIAL</span>
        <span>JENNIE / JUNGKOOK / TOGETHER</span>
      </div>

      <div className="news-featured">
        <button
          className="news-featured-image"
          onClick={() => setSelectedArticle(articles[0])}
          aria-label="Read the story about Jennie and Jungkook being spotted together"
        >
          <img
            src={articles[0].image}
            alt={articles[0].imageAlt}
            loading="lazy"
          />
          <span>EXCLUSIVE STORY ↗</span>
        </button>

        <div className="news-featured-content">
          <span className="news-category">{articles[0].category}</span>
          <span className="news-date">{articles[0].date}</span>

          <h3>{articles[0].title}</h3>

          <p>
            A quiet outing turns into one of the most discussed
            celebrity moments of the week.
          </p>

          <button onClick={() => setSelectedArticle(articles[0])}>
            READ THE STORY →
          </button>
        </div>
      </div>

      <div className="news-latest-heading">
        <div>
          <span className="news-eyebrow">LATEST STORIES</span>
          <h3>More than a headline.</h3>
        </div>

        <span>02 — 04 / THE ARCHIVE</span>
      </div>

      <div className="news-grid">
        {articles.slice(1).map((article, index) => (
          <article className="news-card" key={article.id}>
            <button
              className="news-card-image"
              onClick={() => setSelectedArticle(article)}
              aria-label={`Read ${article.title}`}
            >
              <img
                src={article.image}
                alt={article.imageAlt}
                loading="lazy"
              />
              <span>0{index + 2}</span>
            </button>

            <div className="news-card-content">
              <div className="news-card-meta">
                <span className="news-category">{article.category}</span>
                <span>{article.date}</span>
              </div>

              <h4>{article.title}</h4>

              <button onClick={() => setSelectedArticle(article)}>
                READ MORE →
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="news-bottom">
        <span>J&J — THE OFFICIAL ARCHIVE</span>
        <p>EVERY MOMENT BECOMES A STORY.</p>
      </div>

      {selectedArticle && (
        <div
          className="news-modal"
          onClick={() => setSelectedArticle(null)}
          role="presentation"
        >
          <button
            className="news-modal-close"
            onClick={() => setSelectedArticle(null)}
            aria-label="Close article"
          >
            ×
          </button>

          <article
            className="news-modal-content"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <img
              src={selectedArticle.image}
              alt={selectedArticle.imageAlt}
            />

            <div className="news-modal-body">
              <span className="news-category">
                {selectedArticle.category}
              </span>

              <span className="news-date">
                {selectedArticle.date}
              </span>

              <h3>{selectedArticle.title}</h3>

              {selectedArticle.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <span className="news-signature">
                J&J — THE OFFICIAL ARCHIVE
              </span>
            </div>
          </article>
        </div>
      )}

    </section>
  );
}

export default News;
