function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="profile">
        <div className="avatar">
          <div className="avatar-head"></div>
          <div className="avatar-body"></div>
        </div>

        <h2>N.A</h2>
        <p>Application Engineer</p>
      </div>

      <nav>
        <a href="#home">🏠 Home</a>
        <a href="#about">👤 About</a>
        <a href="#skills">💼 Skills</a>
        <a href="#languages">{"</>"} Languages</a>
        <a href="#career">📈 Career</a>
        <a href="#works">📁 Works</a>
      </nav>
    </aside>
  );
}

export default Sidebar;