import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, CakeSlice, Heart, Instagram, Menu, Sparkles } from 'lucide-react';
import './style.css';

// Replace this with your number, including country code, without +, spaces, or dashes.
const WHATSAPP_NUMBER = '916376930419';
const whatsappLink = (message = 'Hi! I would love to order a cake.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const cakes = [
  { name: 'Strawberry Cloud', detail: 'Vanilla sponge · fresh strawberries', price: 'From ₹1,200', image: 'photo-1578985545062-69928b1d9587', tag: 'Bestseller' },
  { name: 'Chocolate Dream', detail: 'Rich cocoa · silky ganache', price: 'From ₹1,400', image: 'photo-1578985545062-69928b1d9587', tag: 'Chocolate lover' },
  { name: 'Blush & Bloom', detail: 'Rose buttercream · delicate vanilla', price: 'From ₹1,600', image: 'photo-1586788680434-30d324b2d46f', tag: 'Made for moments' },
];

function App() {
  return <>
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Little Crumb Bakery home"><span className="brand-mark"><CakeSlice size={22} /></span><span>little crumb<span className="brand-sub">BAKERY & CAKE STUDIO</span></span></a>
      <nav className="nav"><a href="#cakes">Our cake</a><a href="#story">Our story</a><a href="#order">How to order</a></nav>
      <a className="nav-cta" href={whatsappLink('Hi! I would like to order a cake.')} target="_blank" rel="noreferrer">Order a cake <ArrowRight size={16}/></a>
      <a className="mobile-menu" href="#cakes" aria-label="Browse cakes"><Menu /></a>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> BAKED FRESH, MADE WITH LOVE</div>
          <h1>A little cake.<br/><em>A lot of happy.</em></h1>
          <p>Thoughtful, hand-finished cakes for birthdays, big days, and the lovely little moments in between.</p>
          <div className="hero-actions"><a className="button button-dark" href="#cakes">Explore our cakes <ArrowRight size={17}/></a><a className="text-link" href={whatsappLink('Hi! I have a question about a cake order.')} target="_blank" rel="noreferrer">Let’s chat <span>↗</span></a></div>
          <div className="made-note"><span className="note-icon"><Heart size={15} fill="currentColor"/></span><span><strong>Small batches, always</strong><br/>Made fresh just for you</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo" role="img" aria-label="Beautifully decorated celebration cake" />
          <div className="photo-stamp"><Sparkles size={17}/><span>MADE FOR<br/>YOUR MOMENT</span></div>
          <div className="photo-caption"><span>01</span><span>Sweet things are<br/>happening here</span><span className="caption-rule"/></div>
          <div className="hero-scribble">♡</div>
        </div>
        <a className="scroll-hint" href="#cakes"><ArrowDown size={14}/> A TASTE OF THE GOOD STUFF</a>
      </section>

      <section className="cakes-section" id="cakes">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> THE CAKE COLLECTION</div><h2>Made to make<br/><em>your day sweeter.</em></h2></div><p>Every cake is baked from scratch, finished by hand, and made to order with the good stuff.</p></div>
        <div className="cake-grid">{cakes.map((cake, i) => <article className="cake-card" key={cake.name}>
          <div className={`cake-image cake-image-${i}`} style={{ backgroundImage: `url(https://images.unsplash.com/${cake.image}?auto=format&fit=crop&w=900&q=85)` }}><span className="cake-tag">{cake.tag}</span><a href={whatsappLink(`Hi! I'd like to order the ${cake.name} cake.`)} target="_blank" rel="noreferrer" className="quick-order" aria-label={`Order ${cake.name}`}><ArrowRight size={18}/></a></div>
          <div className="cake-info"><div><h3>{cake.name}</h3><p>{cake.detail}</p></div><span className="price">{cake.price}</span></div>
        </article>)}</div>
        <div className="custom-note"><span className="custom-icon">✳</span><span>Dreaming of something custom?</span><a href={whatsappLink('Hi! I would like to ask about a custom cake.')} target="_blank" rel="noreferrer">Tell us what you have in mind <ArrowRight size={15}/></a></div>
      </section>

      <section className="story" id="story"><div className="story-art"><div className="story-photo"/><span className="story-doodle">♡</span><div className="story-label">A LITTLE<br/>LOVE IN<br/>EVERY LAYER</div></div><div className="story-copy"><div className="eyebrow"><span className="eyebrow-line"/> A NOTE FROM OUR KITCHEN</div><h2>Good cake.<br/><em>Good feeling.</em></h2><p>We believe the best celebrations have crumbs on the table and a second slice on your plate. That’s why we bake slowly, use ingredients we love, and finish every cake by hand.</p><a href={whatsappLink('Hi! I would love to know more about Little Crumb Bakery.')} target="_blank" rel="noreferrer" className="text-link">Come say hello <span>↗</span></a></div></section>

      <section className="order-section" id="order"><div className="order-spark">✳</div><div className="eyebrow"><span className="eyebrow-line"/> YOUR NEXT HAPPY MOMENT</div><h2>Let’s make it<br/><em>a little sweeter.</em></h2><p>Tell us what you're celebrating and we'll help you find the perfect cake.</p><a className="button button-light" href={whatsappLink('Hi! I would like to order a cake. My occasion is: ')} target="_blank" rel="noreferrer">Order on WhatsApp <ArrowRight size={17}/></a><span className="order-footnote">We usually reply within a few hours · custom cakes welcome</span></section>
    </main>

    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><CakeSlice size={20}/></span><span>little crumb<span className="brand-sub">BAKERY & CAKE STUDIO</span></span></a><span className="footer-note">Baked with love, shared with joy.</span><div className="footer-links"><a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a></div></footer>
    <a className="whatsapp-float" href={whatsappLink('Hi! I would love to order a cake.')} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><span className="wa-symbol">◉</span><span>Chat with us</span></a>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
