import { useNavigate, useParams } from "react-router-dom";
import { useLearning } from "../../context/LearningContext";
import ProfileCard from "../Profiles/ProfileCard";
import VillageCard from './VillageCard';



function RoadmapPage(){
    const { island } = useParams();
    const navigate = useNavigate();
    const { state } = useLearning();

    const roadmap = state.roadmaps[island];
   
    if(!state || !state.roadmaps){
        return( 
            <div style={{padding:'2rem', textAlign:'center'}}>
                <h2>Loading...</h2>
            </div>
        )
    }

    if(!roadmap) return (
        <div style={{padding:'2rem', textAlign:'center'}}>
            <h2>Island Not found</h2>
            <button onClick={()=>navigate('/')} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
          Go Back Home
        </button>
        </div>
    )
    
    const handleVillageClick = (villageId) =>{
        console.log("Click Viilage", villageId);
        navigate(`village/${island}/${villageId}`);
    };

    return (
        <div className="roadmap-page">
            <ProfileCard />
            <div className="container">
                <header className="roadmap-header">
                    <span>{roadmap.icon}</span>
                    <h1>{roadmap.name}</h1>
                    <p>{roadmap.description}</p>
                </header>

                <div className="villages-path">
                   {    roadmap.villages.map((village, index)=>(
                        <VillageCard key={village.id} village={village} island={island} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
}
export default RoadmapPage;