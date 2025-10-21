import React, {useState} from 'react';
import s from './DurationTaskCard.module.css'

const DurationTaskCard = ({task, delTask, updatedTask, gameName}) => {
    const [isDelTask, setIsDelTask] = useState(false)

    return (
        <div className={s.wrapper}>
            <div>{task.title}</div>
            <div>Тип: {task.type}</div>
            <div>Текст задания: {task.text}</div>
            <div>Игра: {gameName}</div>
            {isDelTask?<div>Задание удалено</div>:
            <>
                <div onClick={()=>{updatedTask(task)}}
                     className={'btn'} >Изменить</div>

                <div onClick={()=>{
                    if (window.confirm('Удалить пользователя?'))
                        if(delTask(task.id))
                            setIsDelTask(true)
                }}
                     className={'btn'} >Удалить</div>
            </>
            }

        </div>
    );
};

export default DurationTaskCard;