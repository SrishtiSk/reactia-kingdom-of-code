import { useLearning } from "../context/LearningContext";
import { useEffect } from "react";

export function useProgress(){
    const {state, dispatch}= useLearning();

    //level basde on completed topics
    const calculateLevel = (completedTopics) =>{
        return Math.floor(completedTopics / 5) +1;
    }

    //save progress to localStorage
    useEffect(()=>{
        localStorage.setItem('learningProgress', JSON.stringify(state));

    },[state]);


    //calc & update derived state
    useEffect(()=>{
        const totalCompleted = 0;
         
        // Object.values(state.roadmaps).renduce((total, island)=>{
        //     return total + island.villages.reduce((villageTotal, village)=>{
        //         return villageTotal + village.topics.filter(topic => topic.completed).length;
        //     },0);
        // },0);
        //count all completed topics
        Object.values(state.roadmaps).forEach(island =>{
            island.villages.forEach(village =>{
                village.topics.forEach(topic=>{
                    if(topic.completed) totalCompleted ++;
                });
            });
        });

        const newLevel = calculateLevel(totalCompleted);

        //update if changed
        if(totalCompleted !== state.userProfile.totalCompleted 
            || newLevel !== state.userProfile.level){
                dispatch({
                    type:' UPDATE_PROGRESS',
                    payload:{ totalTopicsCompleted: totalCompleted,
                        level: newLevel
                    }
                });
            }
    },[state.roadmaps, state.userProfile.totalTopicsCompleted, state.userProfile.level, dispatch]); 

    return {
        completeTopicAction:(island, villageId, topicId)=>{
            dispatch({
                type:'COMPLETE_TOPIC',
                payload:{island, villageId, topicId}
            });
        },

        getIslandProgress:(islandKey)=>{
            const island = state.roadmaps[islandKey];
            const completedVillages= island.villages.filter(village =>
                village.topics.every(topic => topic.completed)
            ).length;

            return {
                completed: completedVillages, 
                total:island.villages.length,
                percentage:Math.round((completedVillages / island.villages.lenght)*100)
            };
        }
    };
}