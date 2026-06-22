import { works } from "../data/portfolioData";

function Works() {
  return (
    <section id="works" className="section works-section">
      <h2>💼 Works</h2>

      <p className="works-lead">
        これまでに作成したアプリケーションを紹介します。
      </p>

      <div className="work-grid">
        {works.map((work) => (
          <div className="work-card" key={work.title}>
            <div className="work-image">
              <img src={work.image} alt={work.title} />
            </div>

            <div className="work-body">
              <h3>{work.title}</h3>

              <p className="work-description">{work.description}</p>

              <div className="work-detail">
                <h4>☷ 主な機能</h4>
                <ul>
                  {work.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="work-detail">
                <h4>⚙ 使用技術</h4>
                <div className="tags">
                  {work.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Works;