import React from 'react';

export default function Footer() {
  return (
    <footer className="exp-footer">
      <div className="exp-container">
        <div className="exp-footer-top">
          <div>
            <img
              src="./assets/images/jambuwala-logo.png"
              alt="Jambuwala Pharmaceuticals Ltd."
              className="orb-footer-logo"
            />
            <p className="orb-footer-addr">
              C-19, 20, 21, 22, Gallops Industrial Park-II, NH 8A, Ahmedabad-Rajkot Highway, Nr. Changodar, Tal-Sanand, Dist: Ahmedabad-382213, Gujarat, INDIA.
            </p>
          </div>
          <div className="orb-footer-contact">
            <p className="orb-footer-phone">+91 7969160000</p>
            <a className="orb-footer-email" href="mailto:pharma@jambuwalapharma.com">
              pharma@jambuwalapharma.com
            </a>
          </div>
        </div>
        <div className="exp-footer-bottom">
          <p className="orb-footer-copy">© 2026 Jambuwala Group · All Rights Reserved.</p>
          <p className="orb-footer-copy">Jambuwala Pharmaceuticals · Orbital Studio</p>
        </div>
      </div>
    </footer>
  );
}

