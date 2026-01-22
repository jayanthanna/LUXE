import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef([]);

  const stats = [
    { number: '15+', label: 'Years of Excellence' },
    { number: '500K+', label: 'Happy Customers' },
    { number: '50+', label: 'Countries Worldwide' },
    { number: '100%', label: 'Premium Quality' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate content
      gsap.fromTo(
        contentRef.current,
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 75%',
            end: 'bottom 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animate stats
      statsRef.current.forEach((stat, index) => {
        if (stat) {
          gsap.fromTo(
            stat,
            { scale: 0.8, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: stat,
                start: 'top 85%',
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
    <section id="about" ref={sectionRef} className="section about">
      <div className="container">
        <div className="about-content">
          <div ref={contentRef} className="about-text">
            <h2>Crafting Timeless Elegance</h2>
            <p>
              Since our inception, LUXE has been at the forefront of haute couture,
              blending traditional craftsmanship with contemporary design. Each piece
              in our collection tells a story of passion, precision, and unparalleled
              artistry.
            </p>
            <p>
              We believe fashion is more than clothing—it's an expression of identity,
              a celebration of individuality, and a testament to the beauty of human
              creativity. Our commitment to sustainability and ethical practices ensures
              that every garment not only looks exceptional but also contributes to a
              better world.
            </p>
            <a href="#contact" className="btn btn-primary">
              Discover Our Story
            </a>
          </div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <div
                key={index}
                ref={(el) => (statsRef.current[index] = el)}
                className="stat-item"
              >
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
