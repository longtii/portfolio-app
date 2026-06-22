function About() {
  return (
    <section id="about" className="section">
      <h2>👤 About</h2>

      <div className="about-grid">
        <div className="about-card">
          <span>“</span>
          <p>
            Webアプリケーション開発を中心に学習・経験を積んでいます。
            ReactやAWSをはじめとする技術を活用し、
            ユーザーに価値を届けるシステム開発を目指しています。
          </p>
        </div>

        <div className="about-points">
          <div>
            <div className="point-icon">💡</div>
            <div>
              <h3>強み</h3>
              <p>
                課題を正しく理解し、シンプルで使いやすい形に落とし込むこと。
              </p>
            </div>
          </div>

          <div>
            <div className="point-icon">🎯</div>
            <div>
              <h3>興味・関心</h3>
              <p>
                クラウド技術 / 自動化 / 効率化 / UI・UXの向上。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;