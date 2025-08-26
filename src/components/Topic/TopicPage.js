import { useNavigate, useParams } from "react-router-dom";
import { useLearning } from "../../context/LearningContext";
import { useProgress } from '../../hooks/useProgress';
import ProfileCard from "../Profiles/ProfileCard";
import { CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";
import './TopicPage.css';


export default function TopicPage(){
    const {island, village:villageId, topic:topicId} =useParams();
    const { state, dispatch } =useLearning();
    const {completeTopicAction} = useProgress();
    const navigate = useNavigate();

    //find specific topic data
    const roadmap = state.roadmaps[island];
    const village = roadmap?.villages.find(v=>v.id === villageId);
    const topic = village?.topics.find(t=>t.id === topicId);

    //handle missing data
    if(!topic) return <div>Topic Not Found!</div>

    const handleComplete =()=>{
        // dispatch({
        //     type:'COMPLETE_TOPIC',
        //     payload: {island, villageId, topicId}
        // });
        completeTopicAction(island, villageId, topicId);
    };

    //nav logic
    const currentIndex = village.topics.findIndex(t=>t.id === topicId);
    const nextTopic = village.topics[currentIndex + 1];
    const prevTopic = village.topics[currentIndex - 1];

    const navigateToTopic = (targetTopic) =>{
        navigate(`/topic/${island}/${village}/${targetTopic.id}`);
    };

    return (
        <div className="topic-page">
            <ProfileCard />

            <div className="container">
                <header className="topic-header">
                    <h1>{topic.title}</h1>
                    <p className="topic-description">{topic.description}</p>
                    
                    {topic.completed && (
                        <div className="completed-indicator">
                        <CheckCircle className="icon" />
                        <span>Completed!</span>
                        </div>
                    )}
                </header>

                <div className="topic-content">
                    <div className="theory-section">
                        <h2>📖 Theory</h2>
                        <div className="theory-content">
                            <p>{topic.theory}</p>
                        </div>
                    </div>

                    <div className="topic-actions">
                        {!topic.completed && (
                            <button onClick={handleComplete} className="btn btn--success btn--lg complete-btn">
                                Mark as Complete
                            </button>
                        )}

                        <div className="navigation-buttons">
                            {prevTopic && (
                                <button onClick={()=> navigate(`/topic/${villageId}/${prevTopic.id}`)}
                                className="btn btn--outline">
                                    <ChevronLeft /> Previous: {prevTopic.title}
                                </button>
                            )}

                            {nextTopic && (
                                <button onClick={()=>navigate(`/topic/${villageId}/${nextTopic.id}`)}
                                className="btn btn--primary">
                                   Next: {nextTopic.title} <ChevronRight /> 
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}