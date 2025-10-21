import React, {useState} from 'react';
import s from './AddOrUpdateGame.module.css'
import ImageToBase64Library from "../../../../Static/Base64/ImageToBase64Library";
import InputColor from "react-input-color";

const AddOrUpdateGame = ({game,changeData, levels}) => {
    const [checkedLevel, setCheckedLevel] = useState(null);
    const noSelectLevels = game.levels?.length? levels.filter((task) => !game.levels.find(t=>t.id === task.id)) : [...levels];
    console.log('noSelectLevels', noSelectLevels)
    const getLevelTitleById = (levelId) =>{
        return levels && levels.length > 0 ? levels.find(level => level.id === levelId)?.title??"" : "";
    }
    return (
        <div>
            {game.id?<div>Изменить игру</div> : <div>Создание новой игры</div>}
            <div>Название игры</div>
            <input type="text"
                   className={s.input_box}
                   placeholder={'Название игры'}
                   value={game.title}
                   onChange={(e)=>{
                       changeData({...game, title:e.target.value})
                   }}/>

            <div>Описание игры</div>
            <input type="text"
                   className={s.input_box}
                   placeholder={'Описание игры'}
                   value={game.description}
                   onChange={(e)=>{
                       changeData({...game, description:e.target.value})
                   }}/>

            <div>Основной цвет</div>
                <InputColor
                    initialValue={game.color}
                    onChange={ (selectColor)=> {
                        console.log('select color', selectColor )
                        changeData({...game, color:selectColor.hex}
                        )}}
                    placement="right"
                />
            <div>Лого</div>
            <ImageToBase64Library base64Image={game.icon} setBase64Image={base64=>changeData({...game, icon:base64})} />

            <div>levels</div>
            <ul>
                {game.levels?.length >0 && game.levels.map(levelId=>{
                    return (<li onClick={()=>changeData({...game, levels: game.levels.filter(t=>t!==levelId)})} key={`level_${levelId}`}>{getLevelTitleById( levelId)}</li>)
                })}
            </ul>
            {noSelectLevels.length > 0 && !checkedLevel && <div className={"btn"} onClick={()=>setCheckedLevel([])}>Добавить локации</div>}
            {checkedLevel && <div>
                {noSelectLevels.map(level=>{
                    const isChecked = !!checkedLevel.find(t=>t.id === level.id);
                    return (<div key={`level_select_${level.id}`} onClick={()=>{
                        const newCheckList = isChecked? checkedLevel.filter(t=>t.id !== level.id) : [...levels];
                        setCheckedLevel([...newCheckList]);
                    }}> <span>{isChecked?"V":"X"}</span> {level.title}</div>)
                })}
                {checkedLevel?.length >0 &&
                    <div className={"btn"} onClick={()=>{
                        const levelsId = checkedLevel.map(t=>t.id);
                        const newList =  game.levels?.length > 0? [...levelsId]: [...game.levels, ...levelsId]
                        changeData({...game, levels:newList});
                        setCheckedLevel(null)
                    }}>Обновить</div>
                }
            </div>}

        </div>
    );
};

export default AddOrUpdateGame;