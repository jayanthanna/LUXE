import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Collections.css';

gsap.registerPlugin(ScrollTrigger);

const Collections = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);

  const collections = [
    {
      id: 1,
      title: 'Spring Essence',
      category: 'Women',
      description: 'Ethereal designs inspired by blooming gardens',
      image: 'collection-1',
    },
    {
      id: 2,
      title: 'Urban Edge',
      category: 'Men',
      description: 'Contemporary streetwear meets sophistication',
      image: 'collection-2',
    },
    {
      id: 3,
      title: 'Timeless Classics',
      category: 'Unisex',
      description: 'Enduring elegance for every occasion',
      image: 'collection-3',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            end: 'bottom 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animate collection cards
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            { 
              y: 100, 
              opacity: 0,
              scale: 0.9,
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1,
              delay: index * 0.2,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'bottom 60%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="collections" ref={sectionRef} className="section collections">
      <div className="container">
        <div ref={titleRef} className="section-header text-center">
          <h2>Curated Collections</h2>
          <p className="section-subtitle">
            Explore our carefully selected seasonal collections
          </p>
        </div>

        <div className="collections-grid">
          {collections.map((collection, index) => (
            <div
              key={collection.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="collection-card"
            >
              <div className="collection-image">
                <div className={`collection-bg ${collection.image}`}></div>
                <div className="collection-overlay">
                  <span className="collection-category">{collection.category}</span>
                </div>
              </div>
              <div className="collection-content">
                <h3>{collection.title}</h3>
                <p>{collection.description}</p>
                <a href="#" className="collection-link">
                  Discover More
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
