import driverSeat2 from '../../assets/driverSeat2.jpg';
import carGif from '../../assets/carGif.gif';
import keyGif from '../../assets/key.gif';
import identificationGif from '../../assets/identification.gif';

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-content container">
          <p className="eyebrow regional-eyebrow" lang="ml">നിങ്ങളുടെ കാറിന് ഒരു ഡ്രൈവർ</p>
          <h1>RELIDRIVE</h1>
          <h2 className="hero-tagline">
            <span lang="ml">കാർ നിങ്ങളുടേത്. ഡ്രൈവർ ഞങ്ങൾ.</span>
            <span className="english-secondary">Your car. Our driver.</span>
          </h2>
          <p className="regional-copy hero-regional" lang="ml">
            സ്വന്തം കാറിൽ യാത്ര ചെയ്യാൻ ഡ്രൈവർ വേണോ? ലൈസൻസുള്ള, പരിചയമുള്ള ഡ്രൈവറെ നിങ്ങളുടെ അടുത്തെത്തിക്കും.
          </p>
          <p className="english-secondary hero-english">
            Licensed, experienced drivers for your own car.
          </p>
          <div className="button-row">
            <a className="button" href="tel:9188799848" aria-label="Call a driver at 9188799848">Call 9188799848</a>
            <a className="button button-light" href="#how-it-works">How it works</a>
            <a className="button button-light" href="#service-area">Where we operate</a>
            <a className="button button-light" href="#pricing">Pricing</a>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="The RELIDRIVE experience">
        <div className="trust-items container">
          <div className="trust-item"><span className="trust-mark" aria-hidden="true">✓</span> Licensed drivers</div>
          <div className="trust-item"><span className="trust-mark" aria-hidden="true">⌖</span> Driver at your doorstep</div>
          <div className="trust-item"><span className="trust-mark" aria-hidden="true">♡</span> Your car, your journey</div>
        </div>
      </section>

      <section className="section" id="why-relidrive">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow regional-eyebrow" lang="ml">കാർ നിങ്ങളുടേത്. ഡ്രൈവർ ഞങ്ങൾ.</p>
            <h2 lang="ml">കാർ നിങ്ങളുടേത്, യാത്ര നിങ്ങളുടേത്.</h2>
            <p className="regional-copy" lang="ml">
              ഡ്രൈവറെ മാത്രം ഞങ്ങൾ നൽകും. കാർ നിങ്ങളുടേതായിരിക്കും.
            </p>
            <p className="english-secondary">
              A professional driver for your own car. You provide the car; RELIDRIVE provides the driver.
            </p>
          </div>
          <div className="benefit-grid">
            <article className="benefit-card">
              <div className="benefit-visual">
                <img className="benefit-art benefit-art-identification" src={identificationGif} alt="" loading="lazy" />
              </div>
              <h3 lang="ml">
                ഡ്രൈവറെക്കുറിച്ചുള്ള വിവരങ്ങൾ മുൻകൂട്ടി
                <span className="english-secondary">Driver details before your ride</span>
              </h3>
              <p className="regional-copy" lang="ml">
                യാത്രയ്ക്ക് മുമ്പ് ഡ്രൈവറുടെ ID പ്രൂഫും ലൈസൻസ് കോപ്പിയും നിങ്ങൾക്ക് അയക്കും.
              </p>
              <p className="english-secondary">
                For your peace of mind, we share the driver’s ID proof and driving licence copy before the ride.
              </p>
            </article>
            <article className="benefit-card">
              <div className="benefit-visual">
                <img className="benefit-art benefit-art-car" src={carGif} alt="" loading="lazy" />
              </div>
              <h3 lang="ml">
                നിങ്ങൾ പറയുന്ന സ്ഥലത്ത് ഡ്രൈവർ
                <span className="english-secondary">A driver at your doorstep</span>
              </h3>
              <p className="regional-copy" lang="ml">നിങ്ങൾ പറയുന്ന സ്ഥലത്ത് ഡ്രൈവർ എത്തും.</p>
              <p className="english-secondary">We arrange for a driver to meet you at your chosen pickup location.</p>
            </article>
            <article className="benefit-card">
              <div className="benefit-visual">
                <img className="benefit-art benefit-art-key" src={keyGif} alt="" loading="lazy" />
              </div>
              <h3 lang="ml">
                കാർ നിങ്ങളുടേത് തന്നെ
                <span className="english-secondary">Your car stays yours</span>
              </h3>
              <p className="regional-copy" lang="ml">കാർ നിങ്ങളുടേത്. ഞങ്ങൾ ഡ്രൈവറെ മാത്രം നൽകുന്നു.</p>
              <p className="english-secondary">We provide the driver, not the car. Bring your own vehicle and travel on your terms.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section pricing-section" id="pricing">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow regional-eyebrow" lang="ml">നിരക്കുകൾ</p>
            <h2 lang="ml">ലളിതമായ ഡ്രൈവർ നിരക്കുകൾ</h2>
            <p className="english-secondary">Straightforward pricing for our driver service.</p>
          </div>

          <div className="pricing-card">
            <div className="pricing-base">
              <p className="pricing-label">Fixed basic charge</p>
              <div className="pricing-amount">
                <span className="pricing-currency">₹</span>
                <strong>400</strong>
              </div>
              <p className="regional-copy pricing-description" lang="ml">ആദ്യ 2 മണിക്കൂറിന് നിശ്ചിത ചാർജ്</p>
              <p className="english-secondary">Fixed charge for the first 2 hours.</p>
            </div>

            <div className="pricing-extra">
              <p className="pricing-label">After the first 2 hours</p>
              <div className="pricing-amount pricing-extra-amount">
                <span className="pricing-currency">₹</span>
                <strong>100</strong>
                <span className="pricing-per">/ hour</span>
              </div>
              <p className="regional-copy pricing-description" lang="ml">അതിനുശേഷം ഓരോ മണിക്കൂറിനും ₹100</p>
              <p className="english-secondary">For each additional hour.</p>
            </div>
          </div>

          <p className="pricing-note regional-copy" lang="ml">
            ഈ നിരക്ക് ഡ്രൈവർ സേവനത്തിനാണ്. കാർ നിങ്ങളുടേതായിരിക്കണം.
          </p>
        </div>
      </section>

      <section className="section story-section" id="how-it-works">
        <div className="story-grid container">
          <img className="story-image" src={driverSeat2} alt="A driver navigating city traffic" />
          <div className="story-copy">
            <p className="eyebrow regional-eyebrow" lang="ml">ഡ്രൈവ് ചെയ്യാൻ ആളെ വേണോ?</p>
            <h2 lang="ml">നിങ്ങളുടെ കാറിന് ഡ്രൈവറെ ഞങ്ങൾ എത്തിക്കും.</h2>
            <p className="regional-copy" lang="ml">
              ലൈസൻസുള്ള, പരിചയമുള്ള ഡ്രൈവറെ നിങ്ങൾ പറയുന്ന സ്ഥലത്ത് എത്തിക്കും.
            </p>
            <p className="english-secondary">
              Need someone else to drive your car? RELIDRIVE brings a licensed, experienced driver to your doorstep.
            </p>
            <a className="button" href="#get-started">Find a driver</a>
          </div>
        </div>
      </section>

      <section className="section coverage-section" id="service-area">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow regional-eyebrow" lang="ml">ഞങ്ങളുടെ സേവന മേഖല</p>
            <h2 lang="ml">താന്ന്യം സമീപ പ്രദേശങ്ങളും</h2>
            <p className="regional-copy" lang="ml">
              തണ്ണിയം, ചാഴൂർ, പഴുവിൽ, പെരിങ്ങോട്ടുകര, കിഴുപ്പിള്ളിക്കര എന്നിവിടങ്ങളിൽ ഡ്രൈവർ സേവനം.
            </p>
            <p className="english-secondary">
              Driver service in Thanniyam, Chazhoor, Pazhuvil, Peringottukkara, and Kizhuppillikkara.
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
              <h3 lang="ml">ഞങ്ങൾ എത്തുന്ന സ്ഥലങ്ങൾ</h3>
              <p className="english-secondary">Areas we cover · Select a place to view its map</p>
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
          <h2 lang="ml">ഡ്രൈവർ വേണോ?</h2>
          <p className="regional-copy" lang="ml">
            വിളിക്കൂ: <a className="phone-inline" href="tel:9188799848" aria-label="Call 9188799848">9188799848</a>
          </p>
          <p className="english-secondary cta-english-copy">Need a driver for your car? Give us a call.</p>
          <a className="button" href="tel:9188799848" aria-label="Call a driver at 9188799848">Call 9188799848</a>
        </div>
      </section>
    </>
  );
};

export default Home;