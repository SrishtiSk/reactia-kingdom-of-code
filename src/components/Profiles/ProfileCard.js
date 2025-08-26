import {useLearning} from '../../context/LearningContext';
import './ProfileCard.css';

function ProfileCard(){
    const {state} = useLearning();
    const {userProfile} = state;

    const overAllProgress = Math.round((userProfile.totalTopicsCompleted / userProfile.totalTopics)*100);
    
    return (
        <div className='profile-card card'>
            <div className='profile-avatar'>👨‍💻</div>
            
            <div className='profile-info'>
                <h4 className='profile-name'>{userProfile.name}</h4>
                <div className='profile-level'>Level {userProfile.level}</div>
                    
                <div className='profile-stats'>
                    <div className='stat'>
                        <span className='stat-value'>{userProfile.totalTopicsCompleted}</span>
                        <span className='stat-label'> Topics</span>
                    </div>
                    <div className='stat'>
                        <span className='stat-value'>{userProfile.currentStreak}</span>
                        <span className='stat-label'> Streak</span>
                    </div>
                </div>
                
                <div className="profile-progress">
                    <div className="progress-info">
                        <span>Overall Progress</span>
                        <span>{overAllProgress}%</span>
                    </div>
                    <div className='progress-bar'>
                        <div className="progress-fill" style={{width:`${overAllProgress}%`}} />
                    </div>
                </div>
                    
                <div className="island-mini-progress">
                    {Object.entries(userProfile.islandsProgress).map(([key, progress])=>{
                        const percentage = Math.round((progress.completed / progress.total )*100);
                        const colors ={ html: '#e44d26',
                                        css: '#1572b6', 
                                        javascript: '#f7df1e',
                                        react: '#61dafb'
                                    }
                        return (
                            <div className="mini-progress">
                                <div className="mini-progress-label">{key.toUpperCase()}</div>

                                 <div className="mini-progress-bar">
                                    <div 
                                        className="mini-progress-fill"
                                        style={{ 
                                        width: `${percentage}%`,
                                        backgroundColor: colors[key]
                                        }}
                                    />
                                </div>
                                <div className="mini-progress-text">{percentage}%</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
export default ProfileCard;