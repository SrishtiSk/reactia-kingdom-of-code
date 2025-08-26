import { BookOpen, CheckCircle } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router-dom'

const TopicCard = ({topic, island, village}) => {
    const navigate = useNavigate();

    const handleClick=()=>{
        navigate(`topic/${island}/${village}/${topic}`);
    }


  return (
    <div className={` card topic-card ${topic.completed ? 'completed':''}`} onClick={handleClick}>
        <div className="topic-icon">
            {topic.completed ? (
                <CheckCircle size={24} className='completed-icon' />
            ):(
                <BookOpen size={24} />
            )}
        </div>

        <div className="topic-info">
            <h3>{topic.title}</h3>
            <p>{topic.description}</p>

            {topic.completed && (
                <div className='completed-badge'>✅ Completed</div>
            )}
        </div>
    </div>
  );
}

export default TopicCard