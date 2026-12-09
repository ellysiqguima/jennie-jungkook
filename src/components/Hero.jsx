
import '../styles/hero.css';
import { publicAsset } from '../utils/publicAsset';

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-image">
        <img
          src={publicAsset('images/couple/hero.jpg')}
          alt="Jennie and Jungkook editorial portrait"
        />
      </div>

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <span className="hero-overline">
          UNOFFICIAL FAN-MADE PROJECT
        </span>

        <h1>
          JENNIE <span>&</span>
          <br />
          JUNGKOOK
        </h1>

        <div className="hero-divider"></div>

        <p className="hero-subtitle">
          TWO ARTISTS. TWO WORLDS. ONE STORY.
        </p>

        <p className="hero-description">
          Discover their music, their individual journeys
          and the story that brought two worlds together.
        </p>

        <p className="hero-project-note">
          Created by fans for entertainment. Not affiliated with or endorsed
          by Jennie, Jungkook, or their representatives. Shared-story scenes
          and news on this site are fictional.
        </p>

        <div className="hero-buttons">
          <a href="#together" className="hero-button primary">
            DISCOVER THEIR STORY
          </a>

          <a href="#jennie" className="hero-button secondary">
            EXPLORE THE ARTISTS
          </a>
        </div>

      </div>

      <div className="hero-bottom">
        <span>JENNIE & JUNGKOOK</span>
        <span>SCROLL TO EXPLORE ↓</span>
        <span>EST. 2026</span>
      </div>

    </section>
  );
}

export default Hero;
