import {useNavigate} from 'react-router-dom';
import './Island.css';
import { memo, useCallback } from 'react';

//memo only rerenders if props change
const Island = memo(({island, islandKey, progress}) =>{
    const navigate = useNavigate();

    //memoize callback to prevent unnecessart re-renders
    const handleClick = useCallback(()=>{
        //console.log("path:", `roadmap/${islandKey}`)
        navigate(`roadmap/${islandKey}`);
    },[navigate, islandKey]);


    const complettionPercentage = progress.total > 0 
        ? Math.round((progress.completed / progress.total) *100)
        : 0 ;

        //determine island status based on completion
    const getIslandStatus = () => {
        if(complettionPercentage === 100) return 'completed';
        if(complettionPercentage > 0) return 'in-progress';
        return 'not-started';
    };

    const status = getIslandStatus();


    return (
        <div className={`card island island--${status}`} onClick={handleClick} 
            style={{'--island-color': island.color}}>
            
            <div className="island-content">
                <div className='island-icon'>{island.icon}</div>
                <div className="island-info">
                    <h3 className='island-name'>{island.name}</h3>
                    <p className='island-description'>{island.description}</p>
                </div>

                <div className='island-progress'>
                    <div className="progress-container">
                        <div className='progress-bar'>
                            <div className='progress-fill' style={{width:`${complettionPercentage}%`}}></div>
                        </div>
                        <span className='progress-text'>{complettionPercentage}% Complete</span>
                    </div>
                    
                    <div className="island-stats">
                        <span className="villeages-count">
                            {progress.completed}/{progress.total} Villages
                        </span>
                    </div>
                    
                    {status === 'completed' && (
                        <div className="completion-badge">✅ Mastered!</div>
                    )}

                    {(status === 'not-completed' || status === 'not-started') && (
                        <div className="start-badge"> 🚀 Start Journey</div>
                    )}

                    <div className="island-bg-pattern"></div>
                </div>
               
            </div>
            
            
           
        </div>
    );
});

export default Island;