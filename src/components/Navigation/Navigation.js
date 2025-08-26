import { useLocation, useNavigate, useParams } from "react-router-dom";
import {ChevronLeft, Home} from 'lucide-react';
import React from "react";
import './Navigation.css';
import { useLearning } from "../../context/LearningContext";

function Navigation(){
    const location = useLocation();
    const navigate = useNavigate();
    const params = useParams();
    
    const {state} = useLearning();

    //dont show navigation on landing page
    if(!location || location.pathname === '/') return null;

    const handleBack =() =>{
        navigate(-1);
    }
    const handleHome =() => {
        navigate('/');
    }

    //breadcrumbs
    const getBreadcrumb = () =>{
        const path = location.pathname;

        //when param fails
        const pathParts = path.split('/').filter(part =>part);

        if(!state || !state.roadmaps) return 'Learning Journey';

        const islandKey = params.island || pathParts[1];
        const island = state?.roadmaps?.[islandKey];

        if(path.startsWith('/roadmap/')){
            //if(state?.roadmaps?.[islandKey]){
            if(island){
                //const island = state.roadmaps[islandKey];
                return island.name;
            }
            return islandKey? `${islandKey.toLocaleUpperCase()} Island` : 'Unknown Island';
        }


        if(path.startsWith('/village/')){
            const villageId = params.village || pathParts[2];
            
            if(island){
                const village= island.villages.find(v=>v.id === villageId);
                return `${island.name} > ${village ? village.name : villageId}`;
            }
            return `${islandKey} > ${villageId}`;
        }


        if(path.startsWith('/topic/')){
            const villageId = params.village || pathParts[2];
            const topicId = params.topic || pathParts[3];
            if(island){
                const village = island.villages?.find(v=>v.id == villageId);
                if(village){
                    const topic = village.topics?.find(t=>t.id === topicId);
                    return `${island.name} > ${village.name} > ${topic ? topic.title : topicId}`;
                }
            }
            return `${islandKey} > ${villageId} > ${topicId}`;
        }
        return 'Learning Journey';
    }

    return (
        <nav className="navigation">
            <div className="container">
                <div className="nav-controls">
                    <button className="back-btn" onClick={handleBack}>
                    <ChevronLeft size={20} /> Back
                    </button>

                    <button className="nav-btn nav-btn--home" onClick={handleHome}>
                        <Home size={20}/>
                        Home
                    </button>
                </div>
            
                <div className="breadcrumb">
                    {/* Dynamic breadcrmb based on current path */}
                    {getBreadcrumb()}
                </div>
            </div>
        </nav>
    );
}
export default Navigation;