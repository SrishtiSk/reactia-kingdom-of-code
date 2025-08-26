import {useLearning} from '../../context/LearningContext';
import ProfileCard from '../Profiles/ProfileCard';
import Island from './Island';
import './LandingPage.css';


function LandingPage(){
    const {state} = useLearning();

    if(!state || !state.roadmaps || !state.userProfile){
        return ( <div style={{padding:'2rem', textAligh:'center'}}><h2>Loading...</h2></div>)
    }

   const {roadmaps, userProfile} = state;

   const safeIsLandsProgress =userProfile.islandsProgress || {
    html:{completed:0, total:0},
    css:{completed:0, total:0},
   }

    return (
        <div className="landing-page">
            <ProfileCard/>

            <div className="container">
                <header className='landing-header'>
                    <div className="header-content">
                        <h1 className='main-title'>Frontend Learning Islands 
                            <span className='title-decoration'>🚀</span>
                        </h1>
                        <p className='main-subtitle'>Embark your journey to master HTML, CSS, JavaScript, and React</p>
                
                        <div className="journey-status">
                            <div className="stat-item">
                                <span className="stat-number">{userProfile.totalTopics}</span>
                                <span className="stat-label">Total topics</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">4</span>
                                <span className="stat-label">Technologies</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">
                                    {Object.values(roadmaps).reduce((total, island) => total + island.villages.length, 0)}
                                </span>
                                <span className='stat-label'>Villages to Explore</span>
                            </div>
                        </div>
                    </div>
                </header>

                <section className='islands-section'>
                    <h2 className='section-title'>Choose Your Learning Path</h2>

                    <div className="islands-grid">
                        {Object.entries(roadmaps).map(([key, island])=>(
                            <Island key={key} island={island} islandKey={key}
                                progress={userProfile.islandsProgress[key]}
                            />
                        ))}
                    </div> 
                </section>

                <section className="learning-tips">
                <div className="tips-container">
                    <h3>💡 Learning Tips</h3>
                    <div className="tips-grid">
                    <div className="tip-card">
                        <div className="tip-icon">📚</div>
                        <h4>Start with HTML</h4>
                        <p>Build a strong foundation with HTML before moving to styling and interactivity</p>
                    </div>
                    <div className="tip-card">
                        <div className="tip-icon">🎨</div>
                        <h4>Practice Daily</h4>
                        <p>Consistency is key. Try to complete at least one topic per day to build momentum</p>
                    </div>
                    <div className="tip-card">
                        <div className="tip-icon">🚀</div>
                        <h4>Build Projects</h4>
                        <p>Apply what you learn by building real projects to reinforce your knowledge</p>
                    </div>
                    </div>
                </div>
                </section>
                 
            </div>
        </div>
    );
}
export default LandingPage;