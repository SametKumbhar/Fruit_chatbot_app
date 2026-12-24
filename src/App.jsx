import React, { useState } from "react";

const products = [
  { name: "Fresh Apples", detail: "Crisp, juicy and naturally sweet", price: 120, unit: "per kg", emoji: "🍎", tag: "Bestseller", color: "pink" },
  { name: "Sweet Oranges", detail: "A bright burst of vitamin C", price: 80, unit: "per kg", emoji: "🍊", tag: "Fresh pick", color: "orange" },
  { name: "Yellow Bananas", detail: "Naturally energy-rich goodness", price: 60, unit: "per dozen", emoji: "🍌", tag: "Daily essential", color: "yellow" },
  { name: "Green Grapes", detail: "Little bites of refreshing joy", price: 100, unit: "per kg", emoji: "🍇", tag: "Popular", color: "purple" }
];

function getReply(message) {
  const q = message.toLowerCase();
  if (/hello|hi|hey|good morning/.test(q)) return "Hello! 👋 Welcome to FreshFruit. I can help you with our fruits, prices, offers and delivery.";
  if (/price|cost|rate|how much/.test(q)) return "Here are our sample prices: Apples ₹120/kg, Oranges ₹80/kg, Bananas ₹60/dozen and Grapes ₹100/kg.";
  if (/apple/.test(q)) return "🍎 Fresh Apples are ₹120 per kg. They are crisp, juicy and naturally sweet.";
  if (/orange/.test(q)) return "🍊 Sweet Oranges are ₹80 per kg and are a refreshing source of vitamin C.";
  if (/banana/.test(q)) return "🍌 Yellow Bananas are ₹60 per dozen. A great everyday snack!";
  if (/grape/.test(q)) return "🍇 Green Grapes are ₹100 per kg. Fresh, sweet and refreshing.";
  if (/deliver|shipping|home/.test(q)) return "We offer local home delivery. This is a demo website, so please contact the store to confirm delivery availability and charges.";
  if (/offer|discount|coupon/.test(q)) return "🎉 Demo offer: Buy any 2 fruit varieties and get 5% off. This offer is for display only.";
  if (/time|hour|open|close/.test(q)) return "Our sample store hours are 9:00 AM to 8:00 PM, Monday to Saturday.";
  if (/contact|phone|email|support/.test(q)) return "You can contact our demo store at hello@freshfruit.example. Replace this sample address with your real contact details.";
  if (/order|cart|buy/.test(q)) return "Choose a fruit and click Add to cart. This demo shows cart interactions but does not process real payments or orders.";
  if (/thank/.test(q)) return "You're welcome! 🍓 Happy to help. Have a fresh day!";
  return "I'm the FreshFruit assistant. Try asking about fruit prices, apples, oranges, bananas, grapes, delivery, offers or store hours.";
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi there! 👋 Welcome to FreshFruit. What would you like to know today?" }
  ]);
  const [input, setInput] = useState("");

  function send(text = input) {
    const value = text.trim();
    if (!value) return;
    setMessages(current => [...current, { from: "user", text: value }, { from: "bot", text: getReply(value) }]);
    setInput("");
  }

  return <>
    <button className="chat-launcher" onClick={() => setOpen(!open)} aria-label="Open chatbot">
      {open ? "✕" : "💬"} <span>{open ? "Close" : "Chat with us"}</span>
    </button>
    {open && <section className="chat-panel" aria-label="FreshFruit chatbot">
      <header className="chat-header">
        <div className="bot-avatar">🍓</div>
        <div><strong>FreshFruit Assistant</strong><small><i /> Online · Demo chatbot</small></div>
        <button onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
      </header>
      <div className="chat-messages">
        {messages.map((m, i) => <div key={i} className={`message ${m.from}`}>{m.text}</div>)}
      </div>
      <div className="quick-questions">
        {["Fruit prices", "Delivery", "Today's offers"].map(q => <button key={q} onClick={() => send(q)}>{q}</button>)}
      </div>
      <form className="chat-input" onSubmit={e => { e.preventDefault(); send(); }}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask us anything..." aria-label="Type your message" />
        <button type="submit" aria-label="Send message">➤</button>
      </form>
    </section>}
  </>;
}

function App() {
  const [cart, setCart] = useState(0);
  return <div>
    <div className="top-strip">A little freshness goes a long way. Free local delivery on orders over ₹499*</div>
    <nav className="navbar wrap">
      <a className="brand" href="#"><span>🍃</span> freshfruit</a>
      <div className="nav-links"><a href="#home">Home</a><a href="#products">Our fruits</a><a href="#about">About us</a></div>
      <a className="cart" href="#products">🛒 Cart <b>{cart}</b></a>
    </nav>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <span className="eyebrow">FRESH • NATURAL • DELICIOUS</span>
          <h1>Healthy food.<br/><em>Good mood.</em><br/>Every day.</h1>
          <p>Bring home nature's sweetest goodness. Discover handpicked fruits bursting with freshness and flavour.</p>
          <a className="primary-btn" href="#products">Explore fresh picks <span>→</span></a>
          <div className="trust"><span>🌱</span><div><b>Picked with care</b><small>Freshness you can feel good about</small></div></div>
        </div>
        <div className="hero-art">
          <div className="sun"></div><div className="hero-fruit">🍊</div>
          <span className="float-fruit f1">🍓</span><span className="float-fruit f2">🍋</span><span className="float-fruit f3">🍇</span>
          <div className="fresh-stamp">100%<small>FRESH</small></div>
        </div>
      </section>

      <section className="benefits">
        <div className="wrap benefit-grid"><div>🌿 <span><b>Nature's goodness</b><small>Simple, fresh ingredients</small></span></div><div>🚚 <span><b>Easy local delivery</b><small>Freshness to your doorstep</small></span></div><div>🍎 <span><b>Handpicked produce</b><small>Quality in every bite</small></span></div></div>
      </section>

      <section className="products wrap" id="products">
        <div className="section-heading"><div><span className="eyebrow">A FRESH LITTLE SELECTION</span><h2>Pick your <em>favourites.</em></h2></div><p>Colourful, delicious and ready to brighten your day.</p></div>
        <div className="product-grid">
          {products.map(p => <article className={`product-card ${p.color}`} key={p.name}>
            <span className="tag">{p.tag}</span><div className="product-emoji">{p.emoji}</div>
            <h3>{p.name}</h3><p>{p.detail}</p>
            <div className="product-bottom"><div><b>₹{p.price}</b><small> / {p.unit}</small></div><button onClick={() => setCart(c => c + 1)}>Add to cart +</button></div>
          </article>)}
        </div>
        <p className="demo-note">* Sample products and prices for portfolio demonstration only.</p>
      </section>

      <section className="about" id="about"><div className="wrap about-inner"><div className="about-icon">🍉</div><div><span className="eyebrow">A FRESHER WAY TO EAT</span><h2>Make room for <em>more goodness.</em></h2><p>At FreshFruit, we believe everyday moments are better with fresh fruit. Explore the collection and ask our chatbot if you need a hand.</p></div></div></section>
    </main>
    <footer><div className="wrap footer-inner"><a className="brand" href="#">🍃 freshfruit</a><span>Freshness delivered with a smile. © 2026 FreshFruit Demo.</span></div></footer>
    <Chatbot />
  </div>;
}

export default App;