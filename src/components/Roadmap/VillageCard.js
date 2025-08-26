import { CheckCircle, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Villagecard({village, island, index}){
    const navigate = useNavigate();


    const handleClick = () =>{
        if(village.status === 'unlocked'){
            navigate(`/village/${island}/${village.id}`);
        }
    };

    const completedTopics = village.topics.filter(topic => topic.completed).length;
    const totalTopics = village.topics.length;
    const isCompleted = completedTopics === totalTopics;

    return (
        <div className={`card village-card ${village.stats === 'locked' ? 'locked': ''}`}
            onClick={handleClick}
        >
            <div className="village-icon">
                {village.status === 'locked' ? (
                    <Lock size={24} />
                ): isCompleted ? (
                    <CheckCircle size={24} />
                ):(
                    '🏘️'
                )}
            </div>

            <div className="village info">
                <h3>{village.name}</h3>
                <p>{village.description}</p>

                <div className="village-progress">
                    <span>{completedTopics}/{totalTopics}</span>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{width: `${(completedTopics/totalTopics)*100}%` }}></div>
                    </div>
                </div>
            </div>
        </div>
    );

}