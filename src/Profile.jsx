import './Profile.css';

function Profile() {
  return (
    <div className="profile-container">

   
      <div className="profile-card">
        <div className="avatar">
          <img src="./p1.png" alt="Avatar" />
        </div>

        <h2>Zouaghui Amen</h2>
        <p className="title">FullStack Developer</p>
        <p className="location">Tunis, Tunisie</p>

        <div className="social-buttons">
          <button className="outline">LinkedIn</button>
          <button className="outline">GitHub</button>
          <button className="outline">Twitter</button>
        </div>

        <div className="action-buttons">
          <button className="primary">Message</button>
          <button className="secondary">Follow</button>
        </div>
      </div>

      {/* Right Content */}
      <div className="profile-content">

        <div className="section">
          <h3>About</h3>
          <p>Passionate developer on a quest for knowledge</p>
          <p><strong>Email:</strong> gomexample@gmail.com</p>
          <p><strong>Location:</strong> Tunis, Tunisie</p>
        </div>

        <div className="section">
          <h3>Skills</h3>
          <div className="skills">
            <span>React</span>
            <span>JavaScript</span>
            <span>HTML/CSS</span>
            <span>Node.js</span>
            <span>Bootstrap</span>
          </div>
        </div>

        <div className="section">
          <h3>Experience</h3>
          <h4>Freelance Developer</h4>
          <p>2023 - Present</p>
          <p>Developing and maintaining web applications using React and modern JavaScript.</p>
        </div>

      </div>
    </div>
  );
}

export default Profile;