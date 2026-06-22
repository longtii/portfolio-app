import { works } from "../data/portfolioData";

function WorkPreview({ type, no }: { type: string; no: string }) {
    return (
        <div className={`work-preview ${type}`}>
            <span className="work-number">{no}</span>

            {type === "dashboard" && (
                <>
                    <div className="preview-side"></div>
                    <div className="preview-main">
                        <div className="preview-title"></div>
                        <div className="preview-stats">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                        <div className="preview-chart"></div>
                    </div>
                </>
            )}

            {type === "todo" && (
                <>
                    <div className="preview-title long"></div>
                    <div className="preview-input"></div>
                    <div className="preview-list">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </>
            )}

            {type === "customer" && (
                <>
                    <div className="preview-title long"></div>
                    <div className="preview-input small"></div>
                    <div className="preview-table">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </>
            )}

            {type === "api" && (
                <>
                    <div className="preview-title api-title">FastAPI</div>
                    <div className="preview-api-list">
                        <span>GET /items</span>
                        <span>POST /items</span>
                        <span>PUT /items/id</span>
                        <span>DELETE /items/id</span>
                    </div>
                    <div className="preview-table mini">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </>
            )}
        </div>
    );
}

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
                            <img
                                src={work.image}
                                alt={work.title}
                            />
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