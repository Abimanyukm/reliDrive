import carGif from '../../assets/carGif.gif';
import identificationGif from '../../assets/identification.gif';
import keyGif from '../../assets/key.gif';

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-content container">
          <p className="eyebrow">RELIDRIVE · Premium Chauffeur Service</p>
          <h1>Arrive with confidence.</h1>
          <p className="hero-tagline">
            Professional chauffeurs for a more refined journey.
          </p>
          <p className="hero-description">
            Enjoy the comfort of a luxury vehicle with a calm, capable driver
            who knows what professional service means.
          </p>
          <div className="button-row">
            <a className="button" href="tel:9188799848" aria-label="Call RELIDRIVE at 9188799848">Call 9188799848</a>
            <a className="button button-light" href="#get-started">Meet our chauffeurs</a>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="The RELIDRIVE standard">
        <div className="trust-items container">
          <div className="trust-item"><span className="trust-mark" aria-hidden="true">50+</span> Mature, retired professionals</div>
          <div className="trust-item"><span className="trust-mark" aria-hidden="true">20+</span> Years of Middle East driving experience</div>
          <div className="trust-item"><span className="trust-mark" aria-hidden="true">◆</span> Experienced with luxury cars</div>
        </div>
      </section>

      <section className="section" id="why-relidrive">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">The RELIDRIVE difference</p>
            <h2>Considered service, every mile.</h2>
            <p>
              A premium journey is about more than the vehicle. It is the
              confidence of travelling with an experienced, respectful chauffeur.
            </p>
          </div>
          <div className="benefit-grid">
            <article className="benefit-card">
              <div className="benefit-visual">
                <img className="benefit-art benefit-art-identification" src={identificationGif} alt="" aria-hidden="true" loading="lazy" />
              </div>
              <span className="card-index">01</span>
              <h3>Seasoned professionals</h3>
              <p>
                Our retired drivers are aged 50 and above, bringing maturity,
                patience and a lifetime of professional road experience.
              </p>
            </article>
            <article className="benefit-card">
              <div className="benefit-visual">
                <img className="benefit-art benefit-art-car" src={carGif} alt="" aria-hidden="true" loading="lazy" />
              </div>
              <span className="card-index">02</span>
              <h3>Middle East driving experience</h3>
              <p>
                Each chauffeur brings 20 or more years of driving experience
                in the Middle East and familiarity with luxury cars.
              </p>
            </article>
            <article className="benefit-card">
              <div className="benefit-visual">
                <img className="benefit-art benefit-art-key" src={keyGif} alt="" aria-hidden="true" loading="lazy" />
              </div>
              <span className="card-index">03</span>
              <h3>Professional by nature</h3>
              <p>
                Expect a composed, courteous experience shaped around your
                schedule, comfort and destination.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section story-section" id="our-chauffeurs">
        <div className="story-grid container">
          <div className="story-copy">
            <p className="eyebrow">Experience you can feel</p>
            <h2>Trusted hands behind the wheel.</h2>
            <p>
              RELIDRIVE chauffeurs are retired professionals aged 50+, each
              with at least 20 years of Middle East driving experience. Their
              experience with luxury cars helps make every journey smooth,
              comfortable and assured.
            </p>
            <a className="button" href="#get-started">Speak with our team</a>
          </div>
        </div>
      </section>

      <section className="section coverage-section" id="service-area">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Local service</p>
            <h2>Serving Thanniyam and nearby areas.</h2>
            <p>
              Arrange a professional chauffeur in Thanniyam, Chazhoor,
              Pazhuvil, Peringottukkara and Kizhuppillikkara.
            </p>
          </div>

          <div className="coverage-grid">
            <div className="coverage-map">
              <iframe
                title="Map of the RELIDRIVE service area around Thanniyam, Kerala"
                src="https://maps.google.com/maps?q=10.4097464,76.1261969&z=13&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="coverage-details">
              <h3>Areas we cover</h3>
              <p>Select a place to view it on the map.</p>
              <ul className="coverage-list">
                <li><a href="https://www.google.com/maps/search/?api=1&query=Thanniyam%2C+Kerala" target="_blank" rel="noreferrer"><span className="coverage-pin" aria-hidden="true" />Thanniyam</a></li>
                <li><a href="https://www.google.com/maps/search/?api=1&query=Chazhoor%2C+Kerala" target="_blank" rel="noreferrer"><span className="coverage-pin" aria-hidden="true" />Chazhoor</a></li>
                <li><a href="https://www.google.com/maps/search/?api=1&query=Pazhuvil%2C+Kerala" target="_blank" rel="noreferrer"><span className="coverage-pin" aria-hidden="true" />Pazhuvil</a></li>
                <li><a href="https://www.google.com/maps/search/?api=1&query=Peringottukkara%2C+Kerala" target="_blank" rel="noreferrer"><span className="coverage-pin" aria-hidden="true" />Peringottukkara</a></li>
                <li><a href="https://www.google.com/maps/search/?api=1&query=Kizhuppillikkara%2C+Kerala" target="_blank" rel="noreferrer"><span className="coverage-pin" aria-hidden="true" />Kizhuppillikkara</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section" id="get-started">
        <div className="container">
          <p className="eyebrow">Your journey, thoughtfully driven</p>
          <h2>Make your next journey a more comfortable one.</h2>
          <p>Call our team to arrange a professional RELIDRIVE chauffeur.</p>
          <a className="button" href="tel:9188799848" aria-label="Call RELIDRIVE at 9188799848">Call 9188799848</a>
        </div>
      </section>
    </>
  );
};

export default Home;
