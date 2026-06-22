function Hero() {
  return (
    <section id="home" className="hero">
      <div>
        <p className="sub-title">
          Frontend / Application Engineer
        </p>

        <h1>N.A</h1>

        <p className="hero-text">
          ReactやAWSを活用し、業務課題を形にするエンジニア
        </p>

        <a className="button" href="#works">
          View My Works →
        </a>
      </div>

      <div className="hero-visual">
        <div className="circle big"></div>
        <div className="circle small"></div>

        <div className="plant">🌿</div>
        <div className="coffee">☕</div>
      </div>
    </section>
  );
}

export default Hero;