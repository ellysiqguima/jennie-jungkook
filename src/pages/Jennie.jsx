
import '../styles/jennie.css';
import { publicAsset } from '../utils/publicAsset';

function Jennie() {
  const albums = [
    {
      title: 'HER',
      year: '2022',
      type: 'DEBUT SOLO ALBUM',
      image: publicAsset('images/jennie/her.jpg'),
    },
    {
      title: 'RUBY',
      year: '2024',
      type: 'STUDIO ALBUM',
      image: publicAsset('images/jennie/ruby.jpg'),
    },
    {
      title: 'RUBY (THE COMPLETE COLLECTION)',
      year: '2025',
      type: 'COMPLETE COLLECTION',
      image: publicAsset('images/jennie/ruby-complete.jpg'),
    },
    {
      title: 'FALLEN ANGEL',
      year: '2026',
      type: 'SPECIAL EP',
      image: publicAsset('images/jennie/fallen-angel.jpg'),
    },
  ];

  const highlights = [
    { number: '01', label: 'SINGER & SONGWRITER' },
    { number: '02', label: 'SOLO ARTIST' },
    { number: '03', label: 'VELVET5 MEMBER' },
  ];

  return (
    <section className="jennie-section" id="jennie">

      {/* HERO */}

      <div className="jennie-hero">

        <img
          src={publicAsset('images/jennie/jennie-main.jpg')}
          alt="Kwon Jennie Seo-yun editorial portrait"
          loading="lazy"
        />

        <div className="jennie-hero-overlay"></div>

        <div className="jennie-hero-content">
          <span>THE ARTIST COLLECTION — 02</span>

          <h2>
            KWON
            <br />
            JENNIE<span>.</span>
          </h2>

          <p>THE RUBY ICON</p>

          <a href="#jennie-music">
            EXPLORE HER WORLD ↓
          </a>
        </div>

        <span className="jennie-vertical-text">
          ARTIST / PERFORMER / ICON
        </span>

      </div>

      {/* BIOGRAPHY */}

      <div className="jennie-intro">

        <div className="jennie-intro-heading">
          <span className="jennie-eyebrow">
            01 — THE ARTIST
          </span>

          <h3>
            Born to
            <br />
            <span>shine.</span>
          </h3>
        </div>

        <div className="jennie-bio">

          <p>
            Kwon Jennie Seo-yun, known professionally as
            Jennie, is a South Korean-Brazilian singer,
            songwriter and performer.
          </p>

          <p>
            Born in Brazil and raised between cultures,
            she developed a unique artistic identity,
            combining musical versatility, elegance
            and an unmistakable stage presence.
          </p>

          <p>
            As a solo artist and member of VELVET5,
            Jennie continues to explore different
            musical styles while building her own
            creative universe.
          </p>

          <a href="#jennie-gallery" className="jennie-link">
            DISCOVER HER PHOTOGRAPHS →
          </a>

        </div>

      </div>

      {/* HIGHLIGHTS */}

      <div className="jennie-highlights">

        {highlights.map((item) => (
          <div className="jennie-highlight" key={item.number}>
            <span>{item.number}</span>
            <p>{item.label}</p>
          </div>
        ))}

      </div>

      {/* DISCOGRAPHY */}

      <div className="jennie-music" id="jennie-music">

        <div className="jennie-section-heading">
          <span className="jennie-eyebrow">
            02 — THE DISCOGRAPHY
          </span>

          <h3>
            Her music.
            <br />
            Her universe.
          </h3>

          <p>
            Every era tells a different story.
          </p>
        </div>

        <div className="jennie-albums">

          {albums.map((album, index) => (
            <article className="jennie-album" key={album.title}>

              <div className="jennie-album-cover">
                <img
                  src={album.image}
                  alt={`${album.title} album artwork`}
                  loading="lazy"
                />

                <span>0{index + 1}</span>
              </div>

              <div className="jennie-album-info">
                <span>{album.type} — {album.year}</span>
                <h4>{album.title}</h4>
              </div>

            </article>
          ))}

        </div>

      </div>

      {/* VELVET5 */}

      <div className="jennie-velvet5">

        <div className="velvet5-image">
          <img
            src={publicAsset('images/jennie/velvet5.jpg')}
            alt="VELVET5 group editorial"
            loading="lazy"
          />
        </div>

        <div className="velvet5-content">
          <span className="jennie-eyebrow">
            03 — THE GROUP
          </span>

          <h3>
            VELVET<span>5</span>
          </h3>

          <p>
            Five artists. One identity.
            A legacy built through music,
            performances and unforgettable eras.
          </p>

          <span className="velvet5-status">
            OFFICIAL GROUP ARCHIVE — 2016 / 2022
          </span>
        </div>

      </div>

      {/* GALLERY */}

      <div className="jennie-gallery" id="jennie-gallery">

        <div className="jennie-section-heading">
          <span className="jennie-eyebrow">
            04 — THE VISUAL ARCHIVE
          </span>

          <h3>
            The art of
            <br />
            being Jennie.
          </h3>
        </div>

        <div className="jennie-photo-grid">
          <img
            src={publicAsset('images/jennie/photo-01.jpg')}
            alt="Jennie editorial portrait one"
            loading="lazy"
          />

          <img
            src={publicAsset('images/jennie/photo-02.jpg')}
            alt="Jennie editorial portrait two"
            loading="lazy"
          />

          <img
            src={publicAsset('images/jennie/photo-03.jpg')}
            alt="Jennie editorial portrait three"
            loading="lazy"
          />
        </div>

      </div>

      {/* MERCH */}

      <div className="jennie-merch-link">
        <span>THE OFFICIAL COLLECTION</span>

        <h3>JENNIE — RUBY EDITION</h3>

        <a href="#merch">
          EXPLORE THE COLLECTION →
        </a>
      </div>

    </section>
  );
}

export default Jennie;
