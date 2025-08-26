import { createContext, useContext, useEffect, useReducer } from 'react';
import {learningData} from '../data/learningData';

const LearningContext = createContext();

//Reducer to manage state changes
function learningReducer(state, action){
    switch(action.type){
        case 'COMPLETE_TOPIC':  {
            //logic to mark topic as complete and update progress
            const {island, villageId, topicId} = action.payload;

            //..newstate (dont mutuate!)
            const newState ={
                ...state,
                roadmaps:{
                    ...state.roadmaps,
                    [island] :{
                        ...state.roadmaps[island],
                        villages: state.roadmaps[island].villages.map(village =>{
                            if(village.id === villageId){
                                const updatedTopics = village.topics.map(topic => topic.id === topicId ?
                                        {...topic, completed:true} : topic
                                );

                                const allCompleted = updatedTopics.every(topic => topic.completed);
                                return {...village, topics:updatedTopics};
                            }
                            return village;
                        })
                    }
                }
            };

            const currentVillageIndex = state.roadmaps[island].villages.findIndex(v=>v.id === villageId);
            const currentVillage = newState.roadmaps[island].villages[currentVillageIndex];
            const allTopicsCompleted = currentVillage.topics.every(topic => topic.completed);

            if(allTopicsCompleted && currentVillageIndex < state.roadmaps[island].villages.length -1){
                newState.roadmaps[island].villages[currentVillageIndex + 1].status = 'Unlocked';
            }

            return newState;
        }

        case 'UPDATE_PROGRESS':{
            //calculate derived state (level, progress, etc)
            const {totalTopicsCompleted, level} = action.payload;

            //calc island progress
            const islandProgress ={};
            Object.entries(state.roadmaps).forEach(([key, island]) => {
                const completedVillages = island.villages.filter(village => village.topics.every(topic => topic.completed)).length;
                islandProgress[key] = {
                    completed : completedVillages,
                    total: island.villages.length
                };
            });

            return { ...state,
                userProfile:{
                    ...state.userProfile, totalTopicsCompleted, level, islandProgress
                }
            };
        }
        case 'LOAD_SAVED_DATA':{
            return { ...state, ...action.payload};
        }
        default:
            return state;
    }
}

export function LearningProvider({children}){
    const [state, dispatch] = useReducer(learningReducer, learningData);

    useEffect(()=>{
        const savedData = localStorage.getItem('learningProgress');
        if(savedData){
            try{
                //merge saved data with initial state
                const parsed = JSON.parse(savedData);
                dispatch({type:'LOAD_SAVED_DATA', payload: parsed});
            }catch(error){
                console.log("Failed to load saved progress", error);
            }
        }
    },[]);

    //save data when state changes
    useEffect(()=>{
        localStorage.setItem('learningProgress', JSON.stringify(state));
    },[state]);

    return (
        <LearningContext.Provider value={{state, dispatch}}>
            {children}
        </LearningContext.Provider>
    )
}

//custom hook for easy access
export function useLearning(){
    const context = useContext(LearningContext);
    if(!context){
        throw new Error('useLearning must be used within a LearningProvider');
    }
    return context;

}