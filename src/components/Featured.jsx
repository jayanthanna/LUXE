import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Featured.css';

gsap.registerPlugin(ScrollTrigger);

const Featured = () => {
  const sectionRef = useRef(null);
  const productsRef = useRef([]);

  const products = [
    {
      id: 1,
      name: 'Silk Evening Gown',
      price: '$899',
      tag: 'New Arrival',
    },
    {
      id: 2,
      name: 'Tailored Blazer',
      price: '$549',
      tag: 'Bestseller',
    },
    {
      id: 3,
      name: 'Cashmere Coat',
      price: '$1,299',
      tag: 'Limited',
    },
    {
      id: 4,
      name: 'Designer Handbag',
      price: '$699',
      tag: 'Trending',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      productsRef.current.forEach((product, index) => {
        if (product) {
          gsap.fromTo(
            product,
            {
              opacity: 0,
              y: 80,
              rotateY: -15,
            },
            {
              opacity: 1,
              y: 0,
              rotateY: 0,
              duration: 1.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: product,
                start: 'top 80%',
                end: 'bottom 60%',
                toggleActions: 'play none none reverse',
              },
              delay: (index % 2) * 0.2,
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="featured" ref={sectionRef} className="section featured bg-dark">
      <div className="container">
        <div className="section-header text-center">
          <h2>Featured Pieces</h2>
          <p className="section-subtitle">
            Handpicked selections from our latest collection
          </p>
        </div>

        <div className="featured-grid">
          {products.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => (productsRef.current[index] = el)}
              className="product-card"
            >
              <div className="product-image">
                <div className={`product-bg product-${product.id}`}>
                  <div className="product-shine"></div>
                </div>
                <span className="product-tag">{product.tag}</span>
                <div className="product-actions">
                  <button className="product-action" aria-label="Add to wishlist">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>
                  <button className="product-action" aria-label="Quick view">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">{product.price}</p>
                <button className="btn-add-cart">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;
