import React, { useEffect } from 'react';
import './App.css';

function App() {
  // Simple scroll reveal effect
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-wrapper">
      {/* Navigation (Minimal) */}
      <nav className="navbar">
        <div className="container nav-content">
          <div className="logo text-navy" style={{ fontWeight: '600', fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>IIMBx</div>
          <div className="nav-links">
            <a href="#about" className="text-charcoal" style={{textDecoration: 'none', fontWeight: 500}}>About Us</a>
            <a href="#programmes" className="text-charcoal" style={{textDecoration: 'none', fontWeight: 500}}>Programmes</a>
            <a href="#catalog" className="text-charcoal" style={{textDecoration: 'none', fontWeight: 500}}>Catalog</a>
            <a href="#career" className="text-charcoal" style={{textDecoration: 'none', fontWeight: 500}}>Career</a>
            <a href="#contact" className="text-charcoal" style={{textDecoration: 'none', fontWeight: 500}}>Contact Us</a>
            <button className="btn btn-primary" style={{marginLeft: '16px'}}>Apply Now</button>
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section className="section-padding bg-parchment" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="container reveal" style={{ position: 'relative', zIndex: 10 }}>
          <div className="grid">
            <div style={{ gridColumn: '1 / -1' }} className="tablet-col-8 desktop-col-10">
              <h1 className="text-hero" style={{ marginBottom: 'var(--spacing-6)' }}>
                The same faculty who teach <br/>inside <span className="text-marigold" style={{fontStyle: 'italic'}}>IIM Bangalore</span><br/> will teach you.
              </h1>
              <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
                <button className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>Explore Programs</button>
                <button className="btn btn-secondary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>Our Faculty</button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Dotted X Constellation Background (CSS representation) */}
        <div className="dotted-x-bg">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
             <line x1="10" y1="10" x2="90" y2="90" stroke="var(--color-navy)" strokeWidth="0.5" strokeDasharray="2,2" opacity="0.3" />
             <line x1="90" y1="10" x2="10" y2="90" stroke="var(--color-crimson)" strokeWidth="0.5" strokeDasharray="2,2" opacity="0.3" />
          </svg>
        </div>
      </section>

      {/* 2. ABOUT IIMBX */}
      <section id="about" className="section-padding bg-white">
        <div className="container">
          <div className="grid reveal">
            <div className="tablet-col-8 desktop-col-10 desktop-offset-1" style={{ gridColumn: 'span 10', textAlign: 'center', marginBottom: 'var(--spacing-8)' }}>
              <h4 className="text-crimson" style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.875rem' }}>About IIMBx</h4>
              <h2 className="text-h1" style={{ marginBottom: 'var(--spacing-4)' }}>Democratizing access to world-class education.</h2>
              <p className="text-body-large" style={{ color: 'var(--color-charcoal)', opacity: 0.8, marginBottom: 'var(--spacing-4)', textAlign: 'justify' }}>
                IIMBx Digital Learning Foundation, the digital learning initiative of the Indian Institute of Management Bangalore (IIMB), was established to provide world-class education to learners everywhere, regardless of financial, academic, or social circumstances. Since its inception in 2014, IIMBx has pioneered the delivery of Massive Open Online Courses (MOOCs) through a collaboration with edX, a leading non-profit online learning platform founded by Harvard and MIT.
              </p>
              <p className="text-body-large" style={{ color: 'var(--color-charcoal)', opacity: 0.8, textAlign: 'justify' }}>
                In 2024, IIMBx evolved into a Section 8 company, reaffirming its commitment to operating as a non-profit organization focused on democratizing access to education. With courses available on platforms such as SWAYAM, edX, and its own Open edX platform, IIMBx continues to provide flexible, accessible, and high-quality learning opportunities.
              </p>
            </div>
          </div>
          
          <div className="grid reveal" style={{ marginTop: 'var(--spacing-8)' }}>
            <div className="desktop-col-6" style={{ gridColumn: 'span 6', padding: 'var(--spacing-4)', backgroundColor: 'var(--color-parchment)', borderRadius: '4px' }}>
               <h3 className="text-h2 text-navy">Vision</h3>
               <p className="text-body">IIMBx Digital Learning Foundation’s vision is to create a positive social impact by leveraging technology to make education inclusive, accessible and transformational.</p>
            </div>
            <div className="desktop-col-6" style={{ gridColumn: 'span 6', padding: 'var(--spacing-4)', backgroundColor: 'var(--color-parchment)', borderRadius: '4px' }}>
               <h3 className="text-h2 text-marigold">Mission</h3>
               <ul className="text-body" style={{ paddingLeft: '20px' }}>
                 <li>Deliver impactful, high-quality management education online.</li>
                 <li>Provide accessible and affordable education to maximize social impact.</li>
                 <li>Focus on transforming underserved sectors through contextual online programs.</li>
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE X SECTION */}
      <section className="section-padding bg-navy text-white" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="container reveal">
          <div className="grid">
            <div className="desktop-col-8" style={{ gridColumn: 'span 8', margin: '0 auto', textAlign: 'center' }}>
              <h2 className="text-h1" style={{ color: 'var(--color-white)', marginBottom: 'var(--spacing-6)' }}>The Meaning of the <span className="text-marigold">X</span></h2>
            </div>
          </div>
          <div className="grid" style={{ marginTop: 'var(--spacing-8)' }}>
            <div className="desktop-col-4" style={{ gridColumn: 'span 4', padding: 'var(--spacing-4)', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
              <h3 className="text-h2" style={{ color: 'var(--color-white)' }}>Generational</h3>
              <p className="text-body" style={{ opacity: 0.8 }}>Bridging the gap between traditional academic rigor and future-ready skills.</p>
            </div>
            <div className="desktop-col-4" style={{ gridColumn: 'span 4', padding: 'var(--spacing-4)', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
              <h3 className="text-h2" style={{ color: 'var(--color-marigold)' }}>Relational</h3>
              <p className="text-body" style={{ opacity: 0.8 }}>Connecting learners, faculty, and industry across a global network.</p>
            </div>
            <div className="desktop-col-4" style={{ gridColumn: 'span 4', padding: 'var(--spacing-4)', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
              <h3 className="text-h2" style={{ color: 'var(--color-white)' }}>Structural</h3>
              <p className="text-body" style={{ opacity: 0.8 }}>A flexible, robust framework designed for lifelong intellectual growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FIVE NON-NEGOTIABLES */}
      <section id="non-negotiables" className="section-padding bg-parchment">
        <div className="container reveal">
          <h2 className="text-h1" style={{ marginBottom: 'var(--spacing-10)', textAlign: 'center' }}>Our Philosophy</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)' }}>
            {[
              "Taught exclusively by IIMB Faculty.",
              "Live interactive sessions, not just pre-recorded monologues.",
              "Rigorous academic standards without compromise.",
              "Direct connection to the IIMB alumni ecosystem.",
              "Real-world impact over mere completion metrics."
            ].map((text, i) => (
              <div key={i} className="grid" style={{ borderBottom: '1px solid rgba(26,27,30,0.1)', paddingBottom: 'var(--spacing-6)' }}>
                <div className="desktop-col-2" style={{ gridColumn: 'span 2' }}>
                  <span className="text-marigold" style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', lineHeight: 1 }}>0{i+1}</span>
                </div>
                <div className="desktop-col-8" style={{ gridColumn: 'span 8', display: 'flex', alignItems: 'center' }}>
                  <h3 className="text-h2" style={{ margin: 0 }}>{text}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BENGALURU, INDIA, WORLD */}
      <section className="section-padding bg-white">
        <div className="container reveal">
          <div className="grid">
            <div className="desktop-col-5" style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
               <h4 className="text-crimson" style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.875rem' }}>Bengaluru, India, World</h4>
               <h2 className="text-h1">An Ivy League digital institution born in Bengaluru.</h2>
               <p className="text-body-large" style={{ opacity: 0.8, marginBottom: 'var(--spacing-6)' }}>
                 Rooted in the intellectual capital of modern India, we bring a rich heritage of academic excellence to a global audience.
               </p>
            </div>
            <div className="desktop-col-6 desktop-offset-1" style={{ gridColumn: 'span 6', paddingLeft: 'var(--spacing-4)' }}>
               <div className="image-placeholder bg-sand" style={{ width: '100%', aspectRatio: '16/10', borderRadius: '4px' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEADERSHIP TEAM */}
      <section className="section-padding bg-parchment">
        <div className="container reveal">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-10)' }}>
            <h2 className="text-h1">Our Leadership Team</h2>
            <p className="text-body-large" style={{ opacity: 0.8, maxWidth: '600px', margin: '0 auto' }}>
              Guided by visionaries dedicated to making world-class education accessible.
            </p>
          </div>
          
          <div className="faculty-grid">
            {[
              { name: "G Shainesh", role: "Chairperson IIMBx", color: "var(--color-navy)" },
              { name: "Rishikesha T Krishnan", role: "Director IIMBx", color: "var(--color-crimson)" },
              { name: "Vasanthi Srinivasan", role: "Director IIMBx", color: "var(--color-eucalyptus)" },
              { name: "Sitaraman Shankar", role: "Chief Executive Officer", color: "var(--color-marigold)" },
              { name: "Vandana Singhvi Patel", role: "Academic Director", color: "var(--color-navy)" }
            ].map((leader, i) => (
              <div key={i} className="faculty-card reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="faculty-image-container bg-sand">
                  <div className="faculty-image-placeholder text-charcoal">
                    [Photo of<br/>{leader.name}]
                  </div>
                </div>
                <div className="faculty-content bg-white" style={{ borderTop: `4px solid ${leader.color}`, padding: 'var(--spacing-4)' }}>
                  <div>
                    <h3 className="text-h2" style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-1)' }}>{leader.name}</h3>
                    <p className="text-caption" style={{ textTransform: 'uppercase', letterSpacing: '0.5px', opacity: 0.7 }}>{leader.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INSTITUTIONAL CREDIBILITY & OUR STORIES */}
      <section className="section-padding bg-white">
        <div className="container reveal">
          <div className="grid" style={{ marginBottom: 'var(--spacing-16)' }}>
            <div className="desktop-col-4 text-center" style={{ gridColumn: 'span 4', borderRight: '1px solid var(--color-crimson)', padding: 'var(--spacing-4)' }}>
              <div className="text-hero text-navy" style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--spacing-2)' }}>70+</div>
              <div className="text-body" style={{ fontWeight: 500, letterSpacing: '0.5px', textTransform: 'uppercase' }}>New Courses</div>
            </div>
            <div className="desktop-col-4 text-center" style={{ gridColumn: 'span 4', borderRight: '1px solid var(--color-crimson)', padding: 'var(--spacing-4)' }}>
              <div className="text-hero text-navy" style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--spacing-2)' }}>2.5M+</div>
              <div className="text-body" style={{ fontWeight: 500, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Learners</div>
            </div>
            <div className="desktop-col-4 text-center" style={{ gridColumn: 'span 4', padding: 'var(--spacing-4)' }}>
              <div className="text-hero text-navy" style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--spacing-2)' }}>50+</div>
              <div className="text-body" style={{ fontWeight: 500, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Countries</div>
            </div>
          </div>
          
          {/* OUR STORIES (TIMELINE) */}
          <div className="grid">
            <div className="desktop-col-10 desktop-offset-1" style={{ gridColumn: 'span 10' }}>
              <h2 className="text-h1" style={{ marginBottom: 'var(--spacing-8)', textAlign: 'center' }}>Our Stories</h2>
              <div className="timeline-container" style={{ 
                borderLeft: '2px solid var(--color-crimson)', 
                paddingLeft: 'var(--spacing-12)',
                marginLeft: 'calc(var(--spacing-4) - var(--spacing-12))'
              }}>
                {[
                  { year: "2014", text: "Launch of IIMBx programme has grown rapidly to cater to over 1.2 million learners from 190 countries. IIMBx is the digital learning initiative of IIMB" },
                  { year: "2015", text: "IIMBx started offering MOOCs in partnership with edX – a not for profit online initiative of Harvard and MIT. Today IIMBx courses are available on multiple platforms" },
                  { year: "2016", text: "IIMB was appointed as a National Coordinator for management courses on Swayam with more than 40 courses in specialised areas of management" },
                  { year: "2017", text: "Faculty Development Program (FDP) on Campus" },
                  { year: "2019", text: "Professional Certificate Programs on edX" },
                  { year: "2020", text: "Built Virtual Classroom (VCR)" },
                  { year: "2021", text: "Conducted online Faculty Development Program (FDP)" },
                  { year: "2022", text: "Launch of HM and AI for Managers" },
                  { year: "2023", text: "PGPPM launch" },
                  { year: "2024", text: "Moved to Section 8 Non Profitable Organization IIMBx – Digital Learning Foundation and Launched fully online BBA DBE Program" },
                  { year: "2025", text: "Exciting Year Ahead…" }
                ].map((item, i) => (
                  <div key={i} className="timeline-item reveal" style={{ marginBottom: 'var(--spacing-6)', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 'calc(-var(--spacing-12) - 9px)', top: '5px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--color-navy)', border: '2px solid white' }}></div>
                    <h3 className="text-h2 text-marigold" style={{ margin: 0 }}>{item.year}</h3>
                    <p className="text-body" style={{ marginTop: 'var(--spacing-1)', opacity: 0.8 }}>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA & FOOTER */}
      <footer className="section-padding bg-charcoal text-white" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="container reveal" style={{ position: 'relative', zIndex: 10, textAlign: 'center', paddingTop: 'var(--spacing-10)', paddingBottom: 'var(--spacing-4)' }}>
          <h2 className="text-hero" style={{ color: 'var(--color-white)', marginBottom: 'var(--spacing-6)' }}>Decide carefully.</h2>
          <button className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '1.25rem', marginBottom: 'var(--spacing-12)' }}>Begin Application</button>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--spacing-4)', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 'var(--spacing-4)' }}>
            <a href="#" className="text-white" style={{ textDecoration: 'none', opacity: 0.7 }}>Programmes</a>
            <a href="#" className="text-white" style={{ textDecoration: 'none', opacity: 0.7 }}>What's New</a>
            <a href="#" className="text-white" style={{ textDecoration: 'none', opacity: 0.7 }}>Catalogue</a>
          </div>
        </div>
        <div className="dotted-x-bg" style={{ opacity: 0.1 }}>
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
             <line x1="20" y1="20" x2="80" y2="80" stroke="var(--color-white)" strokeWidth="0.2" strokeDasharray="1,3" />
             <line x1="80" y1="20" x2="20" y2="80" stroke="var(--color-white)" strokeWidth="0.2" strokeDasharray="1,3" />
          </svg>
        </div>
      </footer>
    </div>
  );
}

export default App;
