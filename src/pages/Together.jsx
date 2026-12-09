
import '../styles/together.css';
import { publicAsset } from '../utils/publicAsset';

function Together() {
  const moments = [
    {
      year: 'THE BEGINNING',
      title: 'A story of its own',
      description:
        'Two different journeys, two independent careers and a connection that would become something unexpected.',
    },
    {
      year: 'THE CONNECTION',
      title: 'Beyond the spotlight',
      description:
        'Between busy schedules, music and public appearances, they found something worth protecting.',
    },
    {
      year: 'THE PRESENT',
      title: 'A world of their own',
      description:
        'Two artists continuing to build their own legacies while sharing a story that belongs to them.',
    },
  ];

  return (
    <section className="together-section" id="together">

      <div className="together-heading">
        <span className="section-eyebrow">FICTIONAL FAN-MADE STORYLINE</span>

        <h2>
          TWO WORLDS,
          <br />
          <span>ONE STORY.</span>
        </h2>

        <p>
          Some stories are written in music.
          Others are found between the moments.
        </p>
      </div>

      <div className="together-feature">

        <div className="together-main-image">
          <img
            src={publicAsset('images/couple/together-main.jpg')}
            alt="Jennie and Jungkook together"
            loading="lazy"
          />
          <span className="image-caption">
            A STORY BEYOND THE SPOTLIGHT
          </span>
        </div>

        <div className="together-text">
          <span className="section-eyebrow">THEIR STORY</span>

          <h3>
            An unexpected
            <br />
            kind of love.
          </h3>

          <p>
            Two individuals with different paths, their own
            ambitions and worlds of music. Somewhere between
            the spotlight and the quiet moments, their paths
            crossed.
          </p>

          <p>
            What began as an unexpected connection became
            a story of companionship, understanding and
            shared memories.
          </p>

          <a href="#gallery" className="text-link">
            EXPLORE THE MOMENTS →
          </a>
        </div>

      </div>

      <div className="together-gallery">
        <div className="together-gallery-item">
          <img
            src={publicAsset('images/couple/couple-01.jpg')}
            alt="Jennie and Jungkook moment one"
            loading="lazy"
          />
        </div>

        <div className="together-gallery-item">
          <img
            src={publicAsset('images/couple/couple-02.jpg')}
            alt="Jennie and Jungkook moment two"
            loading="lazy"
          />
        </div>

        <div className="together-gallery-item">
          <img
            src={publicAsset('images/couple/couple-03.jpg')}
            alt="Jennie and Jungkook moment three"
            loading="lazy"
          />
        </div>
      </div>

      <div className="together-timeline">

        <div className="timeline-heading">
          <span className="section-eyebrow">A TIMELINE</span>
          <h3>Every story has its moments.</h3>
        </div>

        <div className="timeline-list">
          {moments.map((moment, index) => (
            <article className="timeline-item" key={moment.year}>
              <span className="timeline-number">
                0{index + 1}
              </span>

              <div>
                <span className="timeline-year">{moment.year}</span>
                <h4>{moment.title}</h4>
                <p>{moment.description}</p>
              </div>
            </article>
          ))}
        </div>

      </div>

      <div className="together-quote">
        <span>JENNIE & JUNGKOOK</span>
        <h3>
          "Two worlds.
          <br />
          One unexpected story."
        </h3>
      </div>

    </section>
  );
}

export default Together;
