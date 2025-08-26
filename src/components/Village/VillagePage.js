import { useParams } from "react-router-dom";
import { useLearning } from "../../context/LearningContext";
import ProfileCard from "../Profiles/ProfileCard";
import TopicCard from './TopicCard';

export default function VillagePage(){
    const {island, village:villageId} = useParams();
    const {state} = useLearning();

    const roadmap = state.roadmaps[island];
    const village = roadmap?.villages.find(v=> v.id === villageId);

    if(!village) return <div>Village Not Found!</div>

    const completedTopics = village.topics.filter(topic => topic.completed).lenght;
    const totalTopics = village.topics.lenght;

    return (
        <div className="village-page">
            <ProfileCard />
            <div className="container">
                <header className="village-header">
                     <h1>{village.name}</h1>
                      <p>{village.description}</p>
          
          <div className="village-progress">
            <span>Progress: {completedTopics}/{totalTopics} topics completed</span>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${(completedTopics / totalTopics) * 100}%` }}
              />
            </div>
          </div>
        </header>

        <div className="topics-grid">
            {village.topics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              island={island}
              village={villageId}
            />
          ))}
        </div>
            </div>
        </div>
    );
}