
import { useState } from 'react';
import '../styles/merch.css';
import { publicAsset } from '../utils/publicAsset';

const products = [
  {
    id: 1,
    name: 'RUBY SIGNATURE HOODIE',
    collection: 'JENNIE',
    category: 'APPAREL',
    price: '€ 75.00',
    image: publicAsset('images/merch/jennie/ruby-hoodie.jpg'),
    description: 'A signature hoodie inspired by Jennie’s Ruby era, with an exclusive embroidered detail.',
  },
  {
    id: 2,
    name: 'RUBY PHOTOBOOK',
    collection: 'JENNIE',
    category: 'COLLECTIBLES',
    price: '€ 38.00',
    image: publicAsset('images/merch/jennie/ruby-photobook.jpg'),
    description: 'An editorial photobook featuring exclusive photographs and behind-the-scenes moments.',
  },
  {
    id: 3,
    name: 'RUBY MINI BAG',
    collection: 'JENNIE',
    category: 'ACCESSORIES',
    price: '€ 42.00',
    image: publicAsset('images/merch/jennie/ruby-bag.jpg'),
    description: 'A minimal ruby-red accessory with a special Jennie signature detail.',
  },
  {
    id: 4,
    name: 'GOLDEN ZIP-UP HOODIE',
    collection: 'JUNGKOOK',
    category: 'APPAREL',
    price: '€ 78.00',
    image: publicAsset('images/merch/jungkook/golden-hoodie.jpg'),
    description: 'A relaxed black zip-up hoodie inspired by Jungkook’s Golden era.',
  },
  {
    id: 5,
    name: 'GOLDEN PHOTOBOOK',
    collection: 'JUNGKOOK',
    category: 'COLLECTIBLES',
    price: '€ 38.00',
    image: publicAsset('images/merch/jungkook/golden-photobook.jpg'),
    description: 'A special photo collection documenting the Golden chapter.',
  },
  {
    id: 6,
    name: 'JK SILVER NECKLACE',
    collection: 'JUNGKOOK',
    category: 'ACCESSORIES',
    price: '€ 35.00',
    image: publicAsset('images/merch/jungkook/silver-necklace.jpg'),
    description: 'A subtle silver-tone necklace from the Jungkook artist collection.',
  },
  {
    id: 7,
    name: 'J&J SIGNATURE SWEATSHIRT',
    collection: 'DUO',
    category: 'APPAREL',
    price: '€ 82.00',
    image: publicAsset('images/merch/duo/jj-sweatshirt.jpg'),
    description: 'A limited duo sweatshirt featuring the exclusive J&J signature.',
  },
  {
    id: 8,
    name: 'OUR STORY PHOTOBOOK',
    collection: 'DUO',
    category: 'COLLECTIBLES',
    price: '€ 45.00',
    image: publicAsset('images/merch/duo/our-story-photobook.jpg'),
    description: 'A special editorial book celebrating the story and shared moments of Jennie and Jungkook.',
  },
  {
    id: 9,
    name: 'J&J KEYRING SET',
    collection: 'DUO',
    category: 'ACCESSORIES',
    price: '€ 22.00',
    image: publicAsset('images/merch/duo/jj-keyrings.jpg'),
    description: 'A matching set of two collectible keyrings from the duo collection.',
  },
];

const filters = [
  { label: 'ALL ITEMS', value: 'ALL' },
  { label: 'JENNIE', value: 'JENNIE' },
  { label: 'JUNGKOOK', value: 'JUNGKOOK' },
  { label: 'THE DUO', value: 'DUO' },
];

function Merch() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts =
    activeFilter === 'ALL'
      ? products
      : products.filter((product) => product.collection === activeFilter);

  return (
    <section className="merch-section" id="merch">

      <div className="merch-hero">
        <span className="merch-eyebrow">THE OFFICIAL STORE — EST. 2026</span>

        <h2>
          THE ART OF
          <br />
          <span>COLLECTING.</span>
        </h2>

        <p>
          Exclusive pieces, special editions and keepsakes
          inspired by two artists and their worlds.
        </p>

        <a href="#merch-products" className="merch-hero-button">
          DISCOVER THE COLLECTION ↓
        </a>

        <span className="merch-hero-mark">J&J</span>
      </div>

      <div className="merch-intro" id="merch-products">
        <div>
          <span className="merch-eyebrow">THE COLLECTIONS</span>
          <h3>Made to be remembered.</h3>
        </div>

        <p>
          Three collections. Three identities.
          Find a piece from your favorite era.
        </p>
      </div>

      <div className="merch-filters">
        {filters.map((filter) => (
          <button
            key={filter.value}
            className={activeFilter === filter.value ? 'active' : ''}
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="merch-product-grid">
        {filteredProducts.map((product) => (
          <article className="merch-product" key={product.id}>
            <button
              className="merch-product-image"
              onClick={() => setSelectedProduct(product)}
              aria-label={`View ${product.name}`}
            >
              <img src={product.image} alt={product.name} loading="lazy" />
              <span className="merch-view-label">QUICK VIEW +</span>
            </button>

            <div className="merch-product-info">
              <div>
                <span className={`merch-collection-tag ${product.collection.toLowerCase()}`}>
                  {product.collection === 'DUO' ? 'JENNIE & JUNGKOOK' : product.collection}
                </span>
                <span className="merch-product-category">{product.category}</span>
              </div>

              <h4>{product.name}</h4>

              <div className="merch-product-bottom">
                <span>{product.price}</span>
                <button onClick={() => setSelectedProduct(product)}>
                  VIEW DETAILS →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="merch-feature">
        <div className="merch-feature-image">
          <img
            src={publicAsset('images/merch/duo/duo-campaign.jpg')}
            alt="Jennie and Jungkook duo collection campaign"
            loading="lazy"
          />
        </div>

        <div className="merch-feature-content">
          <span className="merch-eyebrow">A LIMITED EDITION</span>
          <h3>
            TWO WORLDS.
            <br />
            ONE COLLECTION.
          </h3>
          <p>
            A special collection created around the details,
            symbols and colors that represent Jennie and Jungkook.
          </p>
          <button onClick={() => setActiveFilter('DUO')}>
            EXPLORE THE DUO COLLECTION →
          </button>
        </div>
      </div>

      <div className="merch-note">
        <span>J&J OFFICIAL COLLECTION</span>
        <p>THOUGHTFULLY CREATED. MADE TO BE KEPT.</p>
      </div>

      {selectedProduct && (
        <div
          className="merch-modal"
          onClick={() => setSelectedProduct(null)}
          role="presentation"
        >
          <button
            className="merch-modal-close"
            onClick={() => setSelectedProduct(null)}
            aria-label="Close product details"
          >
            ×
          </button>

          <div
            className="merch-modal-content"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <div className="merch-modal-image">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </div>

            <div className="merch-modal-info">
              <span className="merch-eyebrow">
                {selectedProduct.collection === 'DUO'
                  ? 'JENNIE & JUNGKOOK'
                  : selectedProduct.collection}
              </span>

              <h3>{selectedProduct.name}</h3>
              <p>{selectedProduct.description}</p>

              <strong>{selectedProduct.price}</strong>

              <span className="merch-coming-soon">
                COLLECTION PREVIEW — COMING SOON
              </span>

              <button onClick={() => setSelectedProduct(null)}>
                CONTINUE EXPLORING
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default Merch;
