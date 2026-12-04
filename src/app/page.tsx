'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, ChefHat, Clock3, Instagram, MapPin, Menu as MenuIcon, Phone, Sparkles, Utensils, Users, X } from 'lucide-react';
import SmokeCanvas from '@/components/SmokeCanvas';

const dishes = [
  { name: 'Special Beef Biryani', desc: 'Aromatic basmati rice layered with tender beef and our signature spice blend.', image: 'biyani.jpg', tag: 'Signature' },
  { name: 'Shahi Chicken Korma', desc: 'A rich, slow-cooked traditional korma with a velvety, fragrant gravy.', image: 'qorma.JPG', tag: 'Classic' },
  { name: 'Royal Lab-e-Sheerin', desc: 'Creamy, chilled dessert finished with colourful jelly and dry fruits.', image: 'Royal Lab-e-Sheerin.jpg', tag: 'Dessert' },
  { name: 'Lahori Chicken Karahi', desc: 'Fresh chicken tossed with tomatoes, green chillies and warming spices.', image: 'Lahori Chicken Karahi.jpg', tag: 'Chef favourite' },
  { name: 'BBQ Chicken Seekh Kabab', desc: 'Juicy minced chicken kababs grilled over charcoal for a smoky finish.', image: 'BBQ Chicken Seekh Kabab.jpg', tag: 'From the grill' },
  { name: 'Tandoori Sheermal & Naan', desc: 'Freshly baked breads, served hot and ready for the table.', image: 'Tandoori Sheermal & Naan.jpg', tag: 'Fresh baked' },
  { name: 'Singaporean Rice', desc: 'Layered rice, savoury chicken, noodles and a creamy garlic sauce.', image: 'Singaporean Rice.jpg', tag: 'Continental' },
  { name: 'Mutton Degi Biryani', desc: 'Karachi-style degi biryani with fragrant rice and tender mutton.', image: 'Mutton Degi Biryani.jpg', tag: 'Premium' },
  { name: 'Zafrani Shahi Kheer', desc: 'Slow-cooked rice pudding delicately scented with saffron.', image: 'Zafrani Shahi Kheer.JPG', tag: 'Dessert' },
  { name: 'Fresh Russian Salad', desc: 'A refreshing creamy salad made with a colourful mix of ingredients.', image: 'Fresh Russian Salad.jpg', tag: 'Fresh' },
];
const packages = [
  { name: 'Economy Menu', price: 350, note: 'The essentials, beautifully served', items: ['Chicken Biryani', 'Chicken Korma', 'Live Tandoori Naan', 'Kheer / Kulfi', 'Raita, salad & cold drinks'] },
  { name: 'Wedding Special', price: 400, note: 'A little extra for your big day', popular: true, items: ['Special beef / chicken biryani', 'Chicken white karahi / korma', 'BBQ seekh kabab', 'Royal Lab-e-Sheerin', 'Sheermal & hot naan', 'Salad bar, raita & drinks'] },
  { name: 'VIP Royal Feast', price: 550, note: 'A premium dining experience', items: ['Mutton degi biryani', 'Mutton dasti / chicken makhni', 'Live BBQ counter', 'Lab-e-Sheerin & ice cream', 'Taftan, sheermal & naan', 'Premium water & drinks'] },
];
const money = (n: number) => new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(n);

export default function Home() {
  const [guests, setGuests] = useState('200');
  const [packageIndex, setPackageIndex] = useState(1);
  const [mobileOpen, setMobileOpen] = useState(false);
  const total = useMemo(() => Math.max(0, Math.floor(Number(guests) || 0)) * packages[packageIndex].price, [guests, packageIndex]);
  const nav = [['Home', '#home'], ['Our menu', '#menu'], ['Packages', '#packages'], ['Estimate', '#estimate']];
  return <main>
    <header className="site-header">
      <a className="brand" href="/" onClick={(e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (window.location.pathname !== "/") {
    window.location.assign("/");
  }
}}>
  <Image src="/images/logo.png" alt="Huffaz Caterers logo" width={48} height={48} />
  <span>HUFFAZ <i>CATERERS</i></span>
</a>
      <nav className={mobileOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMobileOpen(false)}>{label}</a>)}</nav>
      <a className="header-cta" href="#contact">Plan your event <ArrowUpRight size={15}/></a>
      <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <MenuIcon/>}</button>
    </header>

    <section className="hero luxury-hero" id="home">
  <div className="hero-image" />
  <div className="hero-shade" />
  <SmokeCanvas />

  <motion.div
    className="hero-content luxury-content"
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2, ease: 'easeOut' }}
  >
    <div className="eyebrow luxury-eyebrow">
      <span /> THE ART OF ROYAL HOSPITALITY <span />
    </div>

    <h1>
      HUFFAZ <em>CATERERS</em>
    </h1>

    <p>
      Where timeless Pakistani culinary traditions meet exceptional
      hospitality — creating unforgettable celebrations through flavour,
      elegance and soul.
    </p>

    <div className="hero-food-medallion">
      <Image
        src="/images/biyani.jpg"
        alt="Huffaz Caterers signature biryani"
        fill
        priority
        sizes="(max-width: 700px) 230px, 290px"
      />
      <span>CRAFTED WITH LOVE</span>
    </div>

    <div className="hero-actions luxury-actions">
      <a className="button button-gold" href="#contact">
        PLAN YOUR EVENT <ArrowUpRight size={16}/>
      </a>
      <a className="button luxury-outline" href="#menu">
        EXPLORE OUR MENU <ArrowUpRight size={16}/>
      </a>
      <a className="button luxury-ghost" href="#packages">
        VIEW PACKAGES
      </a>
    </div>
  </motion.div>

  <div className="hero-bottom">
    <span>KARACHI, PAKISTAN</span>
    <span>GOOD FOOD. GREAT GATHERINGS.</span>
    <span>EST. WITH PASSION</span>
  </div>

  <div className="hero-vertical">HUFFAZ CATERERS · TASTE THE JOY</div>
</section>

    <section className="intro section-pad"><div className="intro-mark"><ChefHat size={27}/><span>H</span></div><div><p className="eyebrow dark">A TABLE SET WITH CARE</p><h2>Every gathering deserves<br/><em>something exceptional.</em></h2></div><p className="intro-copy">From the first welcome to the final serving, we bring people together through food made with care, tradition and a little celebration in every bite.</p></section>

    <section className="menu-section section-pad" id="menu"><div className="section-heading"><div><p className="eyebrow dark">FRESH FROM OUR KITCHEN</p><h2>A taste of <em>what we do.</em></h2></div><p>Traditional favourites and crowd-pleasing classics, prepared to make your event feel special.</p></div>
      <div className="dish-grid">{dishes.map((dish, i) => <motion.article className="dish-card" key={dish.name} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .55, delay: (i % 3) * .07 }}><div className="dish-photo"><Image src={`/images/${dish.image}`} alt={dish.name} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /><span className="dish-tag">{dish.tag}</span></div><div className="dish-info"><span className="dish-number">0{i + 1}</span><div><h3>{dish.name}</h3><p>{dish.desc}</p></div><ArrowUpRight size={18}/></div></motion.article>)}</div>
    </section>

    <section className="package-section section-pad" id="packages"><div className="section-heading light-heading"><div><p className="eyebrow">CELEBRATE YOUR WAY</p><h2>Find your <em>feast.</em></h2></div><p>Choose a menu that fits your occasion. Every package is priced per guest and can be discussed with our team.</p></div>
      <div className="package-grid">{packages.map((pack, i) => <motion.article key={pack.name} className={`package-card ${pack.popular ? 'featured' : ''}`} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: i * .12 }}>
        {pack.popular && <span className="popular-label"><Sparkles size={13}/> MOST CHOSEN</span>}<p className="package-kicker">MENU 0{i + 1}</p><h3>{pack.name}</h3><p className="package-note">{pack.note}</p><div className="package-price"><sup>Rs.</sup>{money(pack.price)}<small> / guest</small></div><div className="package-rule"/><ul>{pack.items.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul><button className={pack.popular ? 'button button-gold full' : 'button button-outline full'} onClick={() => { setPackageIndex(i); document.getElementById('estimate')?.scrollIntoView({ behavior: 'smooth' }); }}>Estimate this menu <ArrowUpRight size={16}/></button>
      </motion.article>)}</div>
    </section>

    <section className="calculator-section section-pad" id="estimate"><div className="calc-copy"><p className="eyebrow dark">LET'S MAKE A PLAN</p><h2>Your event.<br/><em>Your estimate.</em></h2><p>Get a quick per-head food estimate. Select your guest count and preferred menu to see an instant total.</p><div className="calc-trust"><span><Users size={17}/> Flexible guest count</span><span><Clock3 size={17}/> Instant estimate</span></div></div>
      <div className="calculator"><div className="calc-top"><span>EVENT COST ESTIMATOR</span><span className="live-dot">LIVE CALCULATION</span></div><label htmlFor="guests">Number of guests</label><div className="guest-input"><Users size={18}/><input id="guests" type="number" min="1" max="100000" value={guests} onChange={e => setGuests(e.target.value)} placeholder="e.g. 200"/><span>GUESTS</span></div><label htmlFor="menu-package">Choose your menu</label><select id="menu-package" value={packageIndex} onChange={e => setPackageIndex(Number(e.target.value))}>{packages.map((p, i) => <option value={i} key={p.name}>{p.name} — Rs. {money(p.price)} / guest</option>)}</select><div className="calc-summary"><div><span>Price per guest</span><strong>Rs. {money(packages[packageIndex].price)}</strong></div><div><span>Guest count</span><strong>{money(Math.max(0, Math.floor(Number(guests) || 0)))}</strong></div><div className="calc-total"><span>Estimated food total</span><strong>Rs. {money(total)}</strong></div><p>Estimate only. Final quotation may vary based on menu customisation, service and event requirements.</p></div><a className="button button-gold full" href={`https://wa.me/?text=${encodeURIComponent(`Hello Huffaz Caterers, please share a quotation for ${guests || 0} guests with ${packages[packageIndex].name}. Estimated food total: Rs. ${money(total)}.`)}`} target="_blank" rel="noreferrer">Request a detailed quote <ArrowUpRight size={17}/></a></div>
    </section>

    <section className="closing-banner"><div className="closing-bg"/><div className="closing-content"><p className="eyebrow">THE TABLE IS BETTER TOGETHER</p><h2>Let's make your next<br/><em>occasion unforgettable.</em></h2><a className="button button-gold" href="#contact">Talk about your event <ArrowUpRight size={17}/></a></div></section>

    <footer id="contact"><div className="footer-main"><div className="footer-brand"><a className="brand" href="/" onClick={(e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (window.location.pathname !== "/") {
    window.location.assign("/");
  }
}}>
  <Image src="/images/logo.png" alt="Huffaz Caterers logo" width={48} height={48} />
  <span>HUFFAZ <i>CATERERS</i></span>
</a><p>Good food brings people closer. We bring the flavour to your celebrations across Karachi.</p></div><div className="footer-col"><span>EXPLORE</span><a href="#menu">Our menu</a><a href="#packages">Packages</a><a href="#estimate">Cost estimate</a></div><div className="footer-col"><span>GET IN TOUCH</span><p><MapPin size={15}/> Karachi, Pakistan</p><p><Phone size={15}/> Contact details to be confirmed</p><a href="https://www.instagram.com/huffaz_caterers/" target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a></div></div><div className="footer-bottom"><span>© 2026 HUFFAZ CATERERS. ALL RIGHTS RESERVED.</span><span>CRAFTED FOR GOOD GATHERINGS.</span></div></footer>
    <a className="floating-contact" href="#contact" aria-label="Contact Huffaz Caterers"><Utensils size={20}/></a>
  </main>;
}





