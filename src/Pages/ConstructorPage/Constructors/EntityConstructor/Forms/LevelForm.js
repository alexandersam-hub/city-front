import React, {useState} from 'react';
import s from "../../GameConstructor/AddOrUpdateGame/AddOrUpdateGame.module.css";

const LevelForm = ({entity, changeData, tasks, additionalTasks}) => {
    const [checkedTask, setCheckedTask] = useState(null);
    const [checkedAdditionalTask, setCheckedAdditionalTask] = useState(null);
    const noSelectTasks = entity.tasks?.length? tasks.filter((task) => !entity.tasks.find(t=>t.id === task.id)) : [...tasks];
    const noSelectAdditionalTasks = entity.additionalTasks?.length? additionalTasks.filter((task) => entity.tasks.find(t=>t.id === task.id)) : [...additionalTasks];

    const getTaskTitleById = (tasksId, taskList) =>{
        return taskList && taskList.length > 0 ? taskList.find(task => task.id === tasksId)?.title??"" : "";
    }

    return (
        <div>
            {entity.id?<div>Изменение</div> : <div>Создание</div>}
            <div>Название </div>
            <input type="text"
                   className={s.input_box}
                   placeholder={'Название'}
                   value={entity.title}
                   onChange={(e)=>{
                       changeData({...entity, title:e.target.value})
                   }}/>

            <div>Описание</div>
            <input type="text"
                   className={s.input_box}
                   placeholder={'Описание'}
                   value={entity.description}
                   onChange={(e)=>{
                       changeData({...entity, description:e.target.value})
                   }}/>

            <div>Тип</div>
            <select value={entity.levelType} onChange={(e)=>{changeData({...entity, levelType:e.target.value})}}>
                <option value="start">Старт</option>
                <option value="finish">Финиш</option>
                <option value="levelTaskWordEntered">Задание со вводом слова</option>
            </select>

            <div>Геопозиция</div>
            <input type="text"
                   className={s.input_box}
                   placeholder={'Широта'}
                   value={entity.geoPosition[0]}
                   onChange={(e)=>{
                       changeData({...entity, geoPosition:[ e.target.value, entity.geoPosition[1]]})
                   }}/> :
            <input type="text"
                   className={s.input_box}
                   placeholder={'Долгота'}
                   value={entity.geoPosition[1]}
                   onChange={(e)=>{
                       changeData({...entity, geoPosition:[entity.geoPosition[0], e.target.value]})
                   }}/>

            <div>Время на выполнения</div>
            <input type="number" value={entity.timeToComplete??0} onChange={(e)=>{changeData({...entity, timeToComplete: e.target.value})}}/>

            <div>tasks</div>
            <ul>
                {entity.tasks?.length >0 && entity.tasks.map(taskId=>{
                    return (<li onClick={()=>changeData({...entity, tasks: entity.tasks.filter(t=>t!==taskId)})} key={`task_${taskId}`}>{getTaskTitleById(tasks, taskId)}</li>)
                })}
            </ul>
            {noSelectTasks.length > 0 && !checkedTask && <div className={"btn"} onClick={()=>setCheckedTask([])}>Добавить задания</div>}
            {checkedTask && <div>
                {noSelectTasks.map(task=>{
                    const isChecked = !!checkedTask.find(t=>t.id === task.id);
                    return (<div key={`task_select_${task.id}`} onClick={()=>{
                        const newCheckList = isChecked? checkedTask.filter(t=>t.id !== task.id) : [...tasks];
                        setCheckedTask([...newCheckList]);
                    }}> <span>{isChecked?"V":"X"}</span> {task.title}</div>)
                })}
                {checkedTask?.length >0 &&
                    <div className={"btn"} onClick={()=>{
                        const tasksId = checkedTask.map(t=>t.id);
                        const newList =  entity.tasks?.length > 0? [...tasksId]: [...entity.tasks, ...tasksId]
                        changeData({...entity, tasks:newList});
                        setCheckedTask(null)
                    }}>Обновить</div>
                }
            </div>}

            <div>additionalTasks</div>
            <ul>
                {entity.additionalTasks?.length >0 && entity.additionalTasks.map(taskId=>{
                    return (<li onClick={()=>changeData({...entity, additionalTasks: entity.additionalTasks.filter(t=>t!==taskId)})} key={`task_${taskId}`}>{getTaskTitleById(tasks, taskId)}</li>)
                })}
            </ul>
            {noSelectAdditionalTasks.length > 0 && !checkedAdditionalTask && <div className={"btn"} onClick={()=>setCheckedAdditionalTask([])}>Добавить задания</div>}
            {checkedAdditionalTask && <div>
                {noSelectAdditionalTasks.map(task=>{
                    const isChecked = !!checkedAdditionalTask.find(t=>t.id === task.id);
                    return (<div key={`task_select_${task.id}`} onClick={()=>{
                        const newCheckList = isChecked? checkedAdditionalTask.filter(t=>t.id !== task.id) : [...tasks];
                        setCheckedAdditionalTask([...newCheckList]);
                    }}> <span>{isChecked?"V":"X"}</span> {task.title}</div>)
                })}
                {checkedAdditionalTask?.length >0 &&
                    <div className={"btn"} onClick={()=>{
                        const tasksId = checkedAdditionalTask.map(t=>t.id);
                        const newList =  entity.additionalTasks?.length > 0? [...tasksId]: [...entity.additionalTasks, ...tasksId]
                        changeData({...entity, additionalTasks:newList});
                        setCheckedAdditionalTask(null)
                    }}>Обновить</div>
                }
            </div>}



            <div>Активно?</div>
            <input type="checkbox" checked={entity.isActive} onChange={(e)=>{changeData({...entity, isActive: e.target.checked})}} />

        </div>
    );
};

export default LevelForm;