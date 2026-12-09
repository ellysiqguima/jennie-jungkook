
import { useState } from 'react';
import '../styles/gallery.css';
import { publicAsset } from '../utils/publicAsset';

function Gallery() {
  const photos = [
    {
      image: publicAsset('images/gallery/gallery-01.jpg'),
      category: 'TOGETHER',
      caption: 'A moment in time',
      size: 'large',
    },
    {
      image: publicAsset('images/gallery/gallery-02.jpg'),
      category: 'JENNIE',
      caption: 'The ruby muse',
      size: 'normal',
    },
    {
      image: publicAsset('images/gallery/gallery-03.jpg'),
      category: 'JUNGKOOK',
      caption: 'Golden hours',
      size: 'normal',
    },
    {
      image: publicAsset('images/gallery/gallery-04.jpg'),
      category: 'TOGETHER',
      caption: 'Somewhere between moments',
      size: 'normal',
    },
    {
      image: publicAsset('images/gallery/gallery-05.jpg'),
      category: 'JENNIE',
      caption: 'A different perspective',
      size: 'normal',
    },
    {
      image: publicAsset('images/gallery/gallery-06.jpg'),
      category: 'JUNGKOOK',
      caption: 'Beyond the spotlight',
      size: 'large',
    },
    {
      image: publicAsset('images/gallery/gallery-07.jpg'),
      category: 'TOGETHER',
      caption: 'The little things',
      size: 'normal',
    },
    {
      image: publicAsset('images/gallery/gallery-08.jpg'),
      category: 'TOGETHER',
      caption: 'Our favorite chapter',
      size: 'normal',
    },
  ];

  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const filters = ['ALL', 'TOGETHER', 'JENNIE', 'JUNGKOOK'];

  const filteredPhotos =
    activeFilter === 'ALL'
      ? photos
      : photos.filter((photo) => photo.category === activeFilter);

  return (
    <section className="gallery-section" id="gallery">

      <div className="gallery-heading">
        <span className="gallery-eyebrow">THE VISUAL ARCHIVE — 2026</span>

        <h2>
          MOMENTS
          <br />
          <span>IN FRAME.</span>
        </h2>

        <p>
          A collection of photographs, memories and moments
          captured beyond the spotlight.
        </p>
      </div>

      <div className="gallery-toolbar">
        <span>THE COLLECTION</span>

        <div className="gallery-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? 'active' : ''}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery-grid">
        {filteredPhotos.map((photo, index) => (
          <button
            className={`gallery-card ${photo.size}`}
            key={photo.image}
            onClick={() => setSelectedPhoto(photo)}
            aria-label={`Open ${photo.caption}`}
          >
            <img
              src={photo.image}
              alt={photo.caption}
              loading="lazy"
            />

            <div className="gallery-card-overlay">
              <span>{photo.category}</span>
              <h3>{photo.caption}</h3>
              <span className="gallery-card-number">
                0{index + 1}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="gallery-footer">
        <span>JENNIE & JUNGKOOK</span>
        <p>EVERY PICTURE HAS A STORY.</p>
      </div>

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedPhoto(null)}
          role="presentation"
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <img src={selectedPhoto.image} alt={selectedPhoto.caption} />

            <div>
              <span>{selectedPhoto.category}</span>
              <h3>{selectedPhoto.caption}</h3>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default Gallery;
