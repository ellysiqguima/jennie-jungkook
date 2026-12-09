
import { useState } from 'react';
import '../styles/news.css';
import { publicAsset } from '../utils/publicAsset';

const articles = [
  {
    id: 1,
    category: 'FICTIONAL FAN STORY',
    date: 'FAN-MADE CONCEPT',
    title: 'An imagined story about Jennie and Jungkook meeting privately.',
    image: publicAsset('images/news/paparazzi.jpg'),
    imageAlt: 'Fan-made editorial image of Jennie and Jungkook',
    featured: true,
    paragraphs: [
      'This fictional fan-made story imagines Jennie and Jungkook sharing a quiet moment away from the spotlight.',
      'The scene and its details are creative storytelling, not a report of a real event.',
      'This independent fan project is not affiliated with or endorsed by either artist or their representatives.',
    ],
  },
  {
    id: 2,
    category: 'FICTIONAL CAMPAIGN CONCEPT',
    date: 'FAN-MADE CONCEPT',
    title: 'A fan-made fashion campaign concept starring Jennie and Jungkook.',
    image: publicAsset('images/news/calvin-klein.jpg'),
    imageAlt: 'Fan-made concept imagining Jennie and Jungkook in a fashion campaign',
    featured: false,
    paragraphs: [
      'This fictional concept imagines Jennie and Jungkook in a minimalist fashion campaign.',
      'The styling and story are fan-created and do not represent a real brand collaboration.',
      'This is an unofficial creative tribute, not an endorsement by the artists or brand.',
    ],
  },
  {
    id: 3,
    category: 'FAN-MADE TRIBUTE',
    date: 'EDITORIAL CONCEPT',
    title: 'A fan-made tribute to Jennie’s Ruby era.',
    image: publicAsset('images/news/ruby-experience.jpg'),
    imageAlt: 'Jennie performing on stage during The Ruby Experience',
    featured: false,
    paragraphs: [
      'This fan-made editorial celebrates the visual style and musical identity of Jennie’s Ruby era.',
      'It is an appreciation piece, not an official announcement or news report.',
      'The images and text are presented as part of an independent fan project.',
    ],
  },
  {
    id: 4,
    category: 'FICTIONAL FAN STORY',
    date: 'FAN-MADE CONCEPT',
    title: 'An imagined feature about Jungkook performing around the world.',
    image: publicAsset('images/news/jungkook-tour.jpg'),
    imageAlt: 'Fan-made editorial image of Jungkook performing',
    featured: false,
    paragraphs: [
      'This fictional fan-made feature imagines Jungkook bringing his solo music to stages around the world.',
      'The tour details and scenes are creative storytelling, not confirmed events.',
      'This independent concept is not affiliated with or endorsed by Jungkook or his representatives.',
    ],
  },
];

function News() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section className="news-section" id="news">

      <div className="news-heading">
        <span className="news-eyebrow">FAN-MADE STORIES — FICTIONAL</span>

        <h2>
          IN THE
          <br />
          <span>SPOTLIGHT.</span>
        </h2>

        <p>
          Imagined stories and creative concepts by fans.
          These are not real news or confirmed events.
        </p>
      </div>

      <div className="news-topline">
        <span>FAN FICTION & EDITORIAL</span>
        <span>JENNIE / JUNGKOOK / TOGETHER</span>
      </div>

      <div className="news-featured">
        <button
          className="news-featured-image"
          onClick={() => setSelectedArticle(articles[0])}
          aria-label="Read the fictional fan story about Jennie and Jungkook"
        >
          <img
            src={articles[0].image}
            alt={articles[0].imageAlt}
            loading="lazy"
          />
          <span>FICTIONAL FAN STORY ↗</span>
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
        <span>J&J — FAN-MADE STORY ARCHIVE</span>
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
                J&J — FAN-MADE STORY ARCHIVE
              </span>
            </div>
          </article>
        </div>
      )}

    </section>
  );
}

export default News;
