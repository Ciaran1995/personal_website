import { NavLink } from 'react-router-dom';
import '../App.css'
import interests from "../data/interests"
import profile from "../data/profile"

const HomePage = () => {
  return (
    <>
      <div className="homepage">
        <div className="homepage-body">
          <div className="homepage-bio">
            
            <div className="homepage-bio-content">
              <div className="bio-introduction">
                <h1>Hi! I'm {profile.firstName}</h1>
                <h2>{profile.bio}</h2>

              </div>
              <div className="homepage-quick-links">
                  <NavLink to="/cv" end className="cv-link" >
                        View my CV
                  </NavLink>
                  <NavLink to="/certificates" end className="certificate-link" >
                        View my certificates
                  </NavLink>

              </div>
  
            </div>
            
            
          </div>
          <div>
          <div className="homepage-interests">
          <div>
              <h2>What I do</h2>
          </div>
          <div className="what-i-do">
            
            {interests.map(i => (
              <div key={i.title} id={i.title} className="interests-card">
                <p>{i.icon}</p>
                <p>{i.title}</p>
                <p>{i.info}</p>

              </div>
            ))}
                
          </div>
          </div>
        </div>
      </div>

      </div>
      </>
  );
}

export default HomePage;
