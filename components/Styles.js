export const styles = `

        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;1,9..144,400&family=Inter:wght@400;500&display=swap');

        .pf-root {
          background: #111110;
          color: #ECE8DF;
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }
        .pf-root * { box-sizing: border-box; }
        .serif { font-family: 'Fraunces', serif; }

        .film-strip {
          position: fixed;
          left: 0; right: 0;
          height: 10px;
          z-index: 40;
          background-image: repeating-linear-gradient(90deg, #050505 0 6px, transparent 6px 20px);
          background-color: #1a1a18;
        }
        .film-strip.top { top: 0; }
        .film-strip.bottom { bottom: 0; }

        nav.pf-nav {
          position: fixed;
          top: 10px; left: 0; right: 0;
          z-index: 30;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 40px;
          mix-blend-mode: difference;
        }
        .pf-word { font-family: 'Fraunces', serif; font-size: 18px; letter-spacing: 0.02em; }
        .pf-links { display: flex; gap: 28px; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; }
        .pf-links a { color: #ECE8DF; text-decoration: none; position: relative; }
        .pf-links a::after {
          content: ''; position: absolute; left: 0; bottom: -4px; height: 1px; width: 0;
          background: #C9A868; transition: width 0.35s ease;
        }
        .pf-links a:hover::after { width: 100%; }

        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 0 40px 90px;
          position: relative;
        }
        .hero-bg {
          position: absolute; inset: 0;
          background: url('https://picsum.photos/seed/hero-ub/1800/1200?grayscale') center/cover;
          opacity: 0.38;
          filter: contrast(1.05);
          transform: scale(1.08);
          transition: opacity 1.4s ease, transform 1.8s ease;
        }
        .hero-bg.loaded { opacity: 0.42; transform: scale(1); }
        .hero-bg::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(17,17,16,0.2) 0%, #111110 92%);
        }
        .hero-title {
          position: relative;
          font-size: clamp(48px, 10vw, 128px);
          line-height: 0.94;
          font-weight: 300;
          letter-spacing: -0.01em;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 1s ease 0.2s, transform 1s ease 0.2s;
        }
        .hero-title.loaded { opacity: 1; transform: translateY(0); }
        .hero-title em { font-style: italic; font-weight: 400; }
        .hero-sub {
          position: relative;
          margin-top: 18px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 16px;
          opacity: 0;
          transition: opacity 1s ease 0.5s;
        }
        .hero-sub.loaded { opacity: 1; }
        .hero-sub p { max-width: 340px; color: #A6A297; font-size: 14px; line-height: 1.6; margin: 0; }
        .hero-tag { font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #C9A868; }

        .section-label {
          padding: 100px 40px 40px;
          display: flex;
          align-items: baseline;
          gap: 18px;
        }
        .section-label .n { color: #C9A868; font-size: 13px; letter-spacing: 0.1em; }
        .section-label h2 { font-family: 'Fraunces', serif; font-weight: 400; font-size: 30px; margin: 0; }
        .section-label .line { flex: 1; height: 1px; background: #2A2A27; }

        .gallery-strip-wrap {
          overflow: hidden;
          position: relative;
          padding: 0 0 60px;
        }
        .gallery-strip-wrap::before, .gallery-strip-wrap::after {
          content: ''; position: absolute; top: 0; bottom: 60px; width: 80px; z-index: 2;
        }
        .gallery-strip-wrap::before { left: 0; background: linear-gradient(90deg, #111110, transparent); }
        .gallery-strip-wrap::after { right: 0; background: linear-gradient(270deg, #111110, transparent); }
        .gallery-strip-track {
          display: flex;
          gap: 2px;
          width: max-content;
          padding: 0 40px;
          animation: gallery-flow 46s linear infinite;
        }
        .gallery-strip-wrap:hover .gallery-strip-track { animation-play-state: paused; }
        @keyframes gallery-flow {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .frame {
          transition: opacity 0.7s ease, transform 0.7s ease;
          cursor: pointer;
          width: 320px;
          flex: 0 0 auto;
        }
        .frame-img-wrap { position: relative; overflow: hidden; width: 320px; aspect-ratio: 4/5; background: #1a1a18; }
        .frame-img-wrap img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.9s cubic-bezier(.16,1,.3,1), filter 0.6s ease;
          filter: grayscale(0.15) contrast(1.05);
        }
        .frame:hover .frame-img-wrap img { transform: scale(1.06); filter: grayscale(0) contrast(1.1); }
        .frame-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.55) 100%);
          opacity: 0; transition: opacity 0.5s ease;
        }
        .frame:hover .frame-overlay { opacity: 1; }
        .frame-meta {
          display: flex; justify-content: space-between; align-items: baseline;
          padding: 10px 2px; font-size: 12px; color: #8C8A82;
        }
        .frame-num { color: #C9A868; font-family: 'Fraunces', serif; }
        .frame-title { color: #ECE8DF; flex: 1; margin-left: 12px; }

        .about {
          padding: 60px 40px 120px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .about p { font-size: 17px; line-height: 1.75; color: #C7C3B8; max-width: 480px; }
        .about-stats { display: flex; flex-direction: column; gap: 22px; }
        .about-stats .stat b { font-family: 'Fraunces', serif; font-size: 26px; display: block; }
        .about-stats .stat span { font-size: 12px; color: #8C8A82; letter-spacing: 0.08em; text-transform: uppercase; }

        footer.pf-foot {
          padding: 100px 40px 90px;
          border-top: 1px solid #232320;
        }
        .contact-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .contact-left h3 { font-family: 'Fraunces', serif; font-weight: 400; font-size: 34px; margin: 0 0 14px; }
        .pf-foot a.mail { color: #C9A868; text-decoration: none; border-bottom: 1px solid #C9A868; font-size: 15px; }
        .pf-foot .socials { display: flex; gap: 20px; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #8C8A82; margin-top: 32px; }
        .pf-foot .socials a { color: #8C8A82; text-decoration: none; }
        .pf-foot .socials a:hover { color: #ECE8DF; }

        .contact-form { display: flex; flex-direction: column; gap: 18px; }
        .cf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
        .cf-field { display: flex; flex-direction: column; gap: 8px; position: relative; }
        .cf-field label { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #8C8A82; }
        .cf-field input, .cf-field textarea {
          background: transparent;
          border: none;
          border-bottom: 1px solid #2A2A27;
          color: #ECE8DF;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          padding: 8px 2px;
          outline: none;
          resize: none;
          transition: border-color 0.3s ease;
        }
        .cf-field input::placeholder, .cf-field textarea::placeholder { color: #55534D; }
        .cf-field input:focus, .cf-field textarea:focus { border-color: #C9A868; }
        .cf-error { font-size: 11px; color: #C9704A; }
        .cf-submit {
          align-self: flex-start;
          margin-top: 8px;
          background: transparent;
          border: 1px solid #C9A868;
          color: #C9A868;
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 13px 26px;
          cursor: pointer;
          transition: background 0.3s ease, color 0.3s ease;
        }
        .cf-submit:hover { background: #C9A868; color: #111110; }


        .filter-row {
          display: flex;
          gap: 10px;
          padding: 0 40px 30px;
          flex-wrap: wrap;
        }
        .filter-btn {
          background: transparent;
          border: 1px solid #2A2A27;
          color: #8C8A82;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 8px 16px;
          cursor: pointer;
          transition: border-color 0.3s ease, color 0.3s ease, background 0.3s ease;
        }
        .filter-btn:hover { border-color: #C9A868; color: #ECE8DF; }
        .filter-btn.active { background: #C9A868; border-color: #C9A868; color: #111110; }

        .lightbox-backdrop {
          position: fixed; inset: 0; z-index: 100;
          background: rgba(10,10,9,0.94);
          display: flex; align-items: center; justify-content: center;
          padding: 40px;
          animation: lightbox-fade 0.25s ease;
        }
        @keyframes lightbox-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .lightbox-inner {
          max-width: 900px;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .lightbox-inner img {
          max-width: 100%;
          max-height: 78vh;
          object-fit: contain;
          filter: grayscale(0.1) contrast(1.05);
        }
        .lightbox-caption {
          margin-top: 18px;
          display: flex;
          gap: 14px;
          align-items: baseline;
          color: #ECE8DF;
        }
        .lightbox-caption .serif { font-size: 20px; }
        .lightbox-cat {
          font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #8C8A82;
        }
        .lightbox-close {
          position: absolute;
          top: 24px; right: 32px;
          background: none; border: none;
          color: #ECE8DF; font-size: 32px; line-height: 1;
          cursor: pointer;
          opacity: 0.8;
          transition: opacity 0.2s ease;
        }
        .lightbox-close:hover { opacity: 1; }

        @media (max-width: 820px) {
          .filter-row { padding-left: 20px; padding-right: 20px; }
          .lightbox-backdrop { padding: 16px; }
          .lightbox-close { top: 12px; right: 16px; }

          .grid { grid-template-columns: repeat(2, 1fr); }
          .frame:nth-child(3n+1) { grid-column: span 1; }
          .about { grid-template-columns: 1fr; }
          .contact-inner { grid-template-columns: 1fr; }
          .cf-row { grid-template-columns: 1fr; }
          .pf-nav { padding: 18px 20px; }
          .hero { padding: 0 20px 60px; }
          .section-label, footer.pf-foot { padding-left: 20px; padding-right: 20px; }
          .grid { padding-left: 20px; padding-right: 20px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .frame, .hero-title, .hero-sub, .hero-bg { transition: none !important; }
        }
      `;