
import '../styles/jungkook.css';
import { publicAsset } from '../utils/publicAsset';

function Jungkook() {
  const albums = [
    {
      title: 'GOLDEN',
      year: '2023',
      type: 'STUDIO ALBUM',
      image: publicAsset('images/jungkook/golden.jpg'),
    },
    {
      title: 'TIMELESS',
      year: '2024',
      type: 'SPECIAL EDITION',
      image: publicAsset('images/jungkook/solo-era.jpg'),
    },
    {
      title: 'I AM STILL',
      year: '2026',
      type: 'LATEST PROJECT',
      image: publicAsset('images/jungkook/next-chapter.jpg'),
    },
  ];

  const highlights = [
    { number: '01', label: 'GLOBAL ARTIST' },
    { number: '02', label: 'SOLO MUSIC' },
    { number: '03', label: 'WORLDWIDE INFLUENCE' },
  ];

  return (
    <section className="jungkook-section" id="jungkook">

      <div className="jungkook-hero">

        <img
          src={publicAsset('images/jungkook/jungkook-main.jpg')}
          alt="Jungkook editorial portrait"
          loading="lazy"
        />

        <div className="jungkook-hero-overlay"></div>

        <div className="jungkook-hero-content">
          <span>THE ARTIST COLLECTION — 01</span>

          <h2>
            JEON
            <br />
            JUNGKOOK<span>.</span>
          </h2>

          <p>THE GOLDEN ONE</p>

          <a href="#jungkook-music">
            EXPLORE HIS WORLD ↓
          </a>
        </div>

        <span className="jungkook-vertical-text">
          ARTIST / PERFORMER / MUSICIAN
        </span>

      </div>

      <div className="jungkook-intro">

        <div className="jungkook-intro-heading">
          <span className="artist-eyebrow">01 — THE ARTIST</span>
          <h3>
            Beyond
            <br />
            the ordinary.
          </h3>
        </div>

        <div className="jungkook-bio">
          <p>
            Jeon Jungkook is a South Korean singer, songwriter
            and performer known for his distinctive voice,
            versatility and powerful stage presence.
          </p>

          <p>
            From his journey as a member of BTS to his
            individual artistic projects, he continues to
            explore new sounds and express his identity
            through music.
          </p>

          <a href="#jungkook-gallery" className="artist-link">
            DISCOVER HIS PHOTOGRAPHS →
          </a>
        </div>

      </div>


      {/* BTS */}

      <div className="jungkook-bts">

        <div className="bts-image">
          <img
            src={publicAsset('images/jungkook/bts.jpg')}
            alt="BTS group editorial photograph"
            loading="lazy"
          />
        </div>

        <div className="bts-content">
          <span className="artist-eyebrow">
            02 — THE GROUP
          </span>

          <h3>
            BTS<span>.</span>
          </h3>

          <p className="bts-subtitle">
            BEYOND THE SCENE.
          </p>

          <p>
            Before becoming a global solo artist, Jungkook
            was part of BTS — the group that shaped his
            artistic journey and introduced his voice to
            millions around the world.
          </p>

          <p>
            As the group's youngest member, he grew alongside
            six other artists, creating music, performing
            on international stages and building a legacy
            that continues to define his career.
          </p>

          <span className="bts-archive">
            OFFICIAL GROUP ARCHIVE — BTS
          </span>
        </div>

      </div>

      <div className="jungkook-highlights">
        {highlights.map((item) => (
          <div className="jungkook-highlight" key={item.number}>
            <span>{item.number}</span>
            <p>{item.label}</p>
          </div>
        ))}
      </div>

      <div className="jungkook-music" id="jungkook-music">

        <div className="artist-section-heading">
          <span className="artist-eyebrow">02 — THE DISCOGRAPHY</span>
          <h3>His music. His identity.</h3>
          <p>A collection of musical chapters.</p>
        </div>

        <div className="jungkook-albums">
          {albums.map((album) => (
            <article className="jungkook-album" key={album.title}>
              <div className="jungkook-album-cover">
                <img
                  src={album.image}
                  alt={`${album.title} album artwork`}
                  loading="lazy"
                />
                <span>{album.year}</span>
              </div>

              <div className="jungkook-album-info">
                <span>{album.type}</span>
                <h4>{album.title}</h4>
              </div>
            </article>
          ))}
        </div>

      </div>

      <div className="jungkook-gallery" id="jungkook-gallery">

        <div className="artist-section-heading">
          <span className="artist-eyebrow">03 — THE VISUAL ARCHIVE</span>
          <h3>Behind the image.</h3>
        </div>

        <div className="jungkook-photo-grid">
          <img src={publicAsset('images/jungkook/photo-01.jpg')} alt="Jungkook portrait one" loading="lazy"/>
          <img src={publicAsset('images/jungkook/photo-02.jpg')} alt="Jungkook portrait two" loading="lazy"/>
          <img src={publicAsset('images/jungkook/photo-03.jpg')} alt="Jungkook portrait three" loading="lazy"/>
        </div>

      </div>

      <div className="jungkook-merch-link">
        <span>THE OFFICIAL COLLECTION</span>
        <h3>JUNGKOOK — MERCH EDITION</h3>
        <a href="#merch">EXPLORE THE COLLECTION →</a>
      </div>

    </section>
  );
}

export default Jungkook;
