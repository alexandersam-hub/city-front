import React, {useState} from 'react';
import s from "../GameConstructor/GameCard/GameCard.module.css";

const EntityCard = ({entity, deleteEntity, updatedEntity}) => {
    const [isDel, setIsDel] = useState(false)
    return (
        <div className={s.wrapper}>
            <div>{entity.title}</div>
            <div>Описание: </div>
            <div>{entity.description}</div>
            {isDel?<div>Удалено</div>:
                <>
                    <div onClick={()=>{updatedEntity(entity)}}
                         className={'btn'} >Изменить</div>

                    <div onClick={()=>{
                        if (window.confirm('Подтвердить удаление?'))
                            if(deleteEntity(entity.id))
                                setIsDel(true)
                    }}
                         className={'btn'} >Удалить</div>
                </>
            }

        </div>
    )
};

export default EntityCard;