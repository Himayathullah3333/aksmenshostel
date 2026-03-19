import './App.css'

function App() {
  return (
    <div className="page">
      <header className="top">
        <div className="container nav">
          <a className="brand" href="#">
            <span className="brandMark" aria-hidden="true" />
            <span className="brandText">AKS MENS PG HOSTEL</span>
          </a>
          <nav className="links" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#rooms">Rooms</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="actions">
            <a className="btn btnGhost" href="#contact">
              Enquire
            </a>
            <a className="btn btnPrimary" href="#pricing">
              Book a bed
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="heroSection">
          <div className="container heroGrid">
            <div className="heroCopy">
              <p className="pill">
                <span className="dot" aria-hidden="true" />
                Safe, clean, student-friendly
              </p>
              <h1 className="h1">
                A modern men&apos;s hostel that feels like home.
              </h1>
              <p className="sub">
                Spacious rooms, high-speed Wi‑Fi, daily housekeeping, and a calm
                environment designed for focus and comfort.
              </p>
              <div className="heroCtas">
                <a className="btn btnPrimary" href="#pricing">
                  Check availability
                </a>
                <a className="btn btnGlass" href="#rooms">
                  View rooms
                </a>
              </div>
              <div className="stats" role="list">
                <div className="stat" role="listitem">
                  <div className="statNum">24×7</div>
                  <div className="statLabel">Security</div>
                </div>
                <div className="stat" role="listitem">
                  <div className="statNum">1 Gbps</div>
                  <div className="statLabel">Wi‑Fi</div>
                </div>
                <div className="stat" role="listitem">
                  <div className="statNum">5 min</div>
                  <div className="statLabel">to transit</div>
                </div>
              </div>
            </div>

            <div className="heroVisual" aria-hidden="true">
              <div className="glassCard cardA">
                <div className="cardTitle">Premium rooms</div>
                <div className="cardMeta">Attached bathroom • Study desk</div>
              </div>
              <div className="glassCard cardB">
                <div className="cardTitle">Food &amp; hygiene</div>
                <div className="cardMeta">Healthy meals • Daily cleaning</div>
              </div>
              <div className="heroBlob" />
              <div className="heroPhoto">
                <img
                  src="/figma/hero.svg"
                  alt=""
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="container">
            <div className="sectionHead">
              <h2 className="h2">Amenities Included</h2>
              <p className="muted">Comfort, hygiene, and safety—covered.</p>
            </div>
            <div className="amenities">
              <div className="amenityCard">
                <div className="amenityTitle">Rooms</div>
                <ul className="bullets">
                  <li>A/C, NON AC rooms</li>
                  <li>1,2,3,4,5,6,8 - Sharing</li>
                  <li>Attached Bathroom</li>
                </ul>
              </div>
              <div className="amenityCard">
                <div className="amenityTitle">Food &amp; water</div>
                <ul className="bullets">
                  <li>3 Times Food, Weekly 2 days NON-Veg</li>
                  <li>Purified RO Drinking Water</li>
                </ul>
              </div>
              <div className="amenityCard">
                <div className="amenityTitle">Facilities</div>
                <ul className="bullets">
                  <li>Washing Machine</li>
                  <li>Parking Facility</li>
                  <li>Housekeeping Services</li>
                </ul>
              </div>
              <div className="amenityCard">
                <div className="amenityTitle">Safety &amp; connectivity</div>
                <ul className="bullets">
                  <li>CCTV, Wi-Fi</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="rooms" className="section">
          <div className="container">
            <div className="sectionHead">
              <h2 className="h2">Room options</h2>
              <p className="muted">
                Choose what fits your comfort and budget.
              </p>
            </div>
            <div className="cardGrid">
              <article className="roomCard">
                <div className="roomMedia media1" aria-hidden="true">
                  <img
                    src="/figma/room-1.svg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                    }}
                  />
                </div>
                <div className="roomBody">
                  <div className="roomTop">
                    <h3>Single sharing</h3>
                    <span className="tag">Most private</span>
                  </div>
                  <ul className="roomList">
                    <li>Wardrobe + desk</li>
                    <li>Attached bathroom</li>
                    <li>Daily cleaning</li>
                  </ul>
                </div>
              </article>
              <article className="roomCard">
                <div className="roomMedia media2" aria-hidden="true">
                  <img
                    src="/figma/room-2.svg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                    }}
                  />
                </div>
                <div className="roomBody">
                  <div className="roomTop">
                    <h3>Double sharing</h3>
                    <span className="tag">Best value</span>
                  </div>
                  <ul className="roomList">
                    <li>Spacious layout</li>
                    <li>Study area</li>
                    <li>Power backup</li>
                  </ul>
                </div>
              </article>
              <article className="roomCard">
                <div className="roomMedia media3" aria-hidden="true">
                  <img
                    src="/figma/room-3.svg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                    }}
                  />
                </div>
                <div className="roomBody">
                  <div className="roomTop">
                    <h3>Triple sharing</h3>
                    <span className="tag">Budget</span>
                  </div>
                  <ul className="roomList">
                    <li>Comfortable beds</li>
                    <li>Hot water</li>
                    <li>Common lounge</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="container">
            <div className="pricing">
              <div className="pricingCopy">
                <h2 className="h2">Simple pricing</h2>
                <p className="muted">
                  No hidden fees. Flexible monthly plans.
                </p>
                <ul className="checkList">
                  <li>Electricity &amp; water included</li>
                  <li>Wi‑Fi included</li>
                  <li>Regular maintenance</li>
                </ul>
              </div>
              <div className="pricingCard">
                <div className="priceTop">
                  <div className="priceLabel">Starting from</div>
                  <div className="price">
                    ₹6,999 <span className="per">/ month</span>
                  </div>
                </div>
                <div className="divider" />
                <a className="btn btnPrimary btnFull" href="#contact">
                  Request a callback
                </a>
                <p className="tiny muted">
                  Final rent depends on room type and availability.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="location" className="section">
          <div className="container">
            <div className="sectionHead">
              <h2 className="h2">Location</h2>
              <p className="muted">Easy access to metro, bus, and tech parks.</p>
            </div>

            <div className="locationGrid">
              <div className="locationCard">
                <h3 className="h3">Address</h3>
                <div className="address">
                  <div className="addressName">AKS Men&apos;s Hostel</div>
                  <div className="muted">
                    No.18/1, Sardar Colony Main Road,
                    <br />
                    5th cross, Ekkatuthangal,
                    <br />
                    Chennai - 600032
                  </div>
                </div>
              </div>

              <div className="locationCard">
                <h3 className="h3">Nearby Landmarks</h3>
                <ul className="bullets">
                  <li>Olympia tech park - 0.6km</li>
                  <li>Ekkattuthangal metro station - 0.5km</li>
                  <li>Bus stop - 0.3 km</li>
                  <li>MIOT International hospital - 1.2 km</li>
                  <li>Ashok pillar - 1.6 km</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container contact">
            <div className="contactCard">
              <h2 className="h2">Visit us</h2>
              <p className="muted">
                Share your number and we’ll help you choose the best room.
              </p>
              <form
                className="form"
                onSubmit={(e) => {
                  e.preventDefault()
                }}
              >
                <label className="field">
                  <span className="label">Name</span>
                  <input placeholder="Your name" />
                </label>
                <label className="field">
                  <span className="label">Phone</span>
                  <input placeholder="Your phone number" />
                </label>
                <button className="btn btnPrimary btnFull" type="submit">
                  Send enquiry
                </button>
              </form>
            </div>
            <div className="mapCard" aria-label="Location preview">
              <div className="map" aria-hidden="true" />
              <div className="mapInfo">
                <div className="mapLineStrong">Near Main Road</div>
                <div className="muted">Easy access to metro &amp; buses</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footerInner">
          <div className="footerBrand">
            <div className="brandRow">
              <span className="brandMark" aria-hidden="true" />
              <span className="brandText">AKS MENS PG HOSTEL</span>
            </div>
            <p className="muted">
              Comfortable living for focused minds.
            </p>
          </div>
          <div className="footerLinks" aria-label="Footer">
            <a href="#features">Features</a>
            <a href="#rooms">Rooms</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footerNote muted">© {new Date().getFullYear()}</div>
        </div>
      </footer>
    </div>
  )
}

export default App
