import React, {useEffect, useState} from 'react';
import s from './DurationTaskConstructor.module.css'
import GameState from "../../../../State/GameState/GameState";
import Cookie from "js-cookie";
import DurationTaskState from "../../../../State/DurationTaskState/DurationTaskState";
import Loader from "../../../Static/Loader/Loader";
import AddOrUpdateDurationTask from "./AddOrUpdateDurationTask/AddOrUpdateDurationTask";
import DurationTaskCard from "./DurationTaskCard/DurationTaskCard";

const DurationTaskConstructor = () => {
    const [games, setGames] = useState([])
    const [tasks, setTasks] = useState([])
    const [activeGame, setActiveGame] = useState('')
    const [redactTask, setRedactTask] = useState(null)
    const [isLoad, setIsLoad] = useState(false)
    const [isRedactTask, setIsRedactTask] = useState(false)

    const loadTaskByGameId = async(gameId)=>{
        if (gameId === 'none')
            return false
        const resTasks = await DurationTaskState.getDurationTasksByGameId(gameId)
        if (resTasks){
            setTasks(resTasks)
            return true
        }else
            return true

    }

    const init = async(cookieActiveGame)=>{
        const resGame = await GameState.getGames()
        if(resGame){
            setGames(resGame)
        }
        let resTasks
        if ((!cookieActiveGame || !games.find(g=>g.id===cookieActiveGame) && resGame.length>0)){
           await loadTaskByGameId(resGame[0].id)

        } else if(resGame.length>0){
           await loadTaskByGameId(activeGame)
        }else{
            setActiveGame('none')
        }
       if (resTasks){
           setTasks(resTasks)
       }
        setIsLoad(true)
    }



    const changeData = (fieldName, value)=>{
        const redact = {...redactTask}
        redact[fieldName] = value
        setRedactTask(redact)
    }

    const updatedTask = (task)=>{
        setRedactTask(task)
        setIsRedactTask(true)
    }

    const changeChanges = (index, fieldName,value, resourceName='' )=>{
        const newRedactTask = {...redactTask}
        if (fieldName === 'text'){
            console.log(newRedactTask.changes[index].text, value)
            newRedactTask.changes[index].text = value
        }
        else if(fieldName === 'reaction'){
            newRedactTask.changes[index].reaction = value
        }
        else if(fieldName === 'level'){
            newRedactTask.changes[index].level = value
        }
        else {
            newRedactTask.changes[index].prices[resourceName] = value
        }
        setRedactTask(newRedactTask)

    }
    const addRowChanges = ()=>{
        const newRedactTask = {...redactTask}
        const newPrices = {
            resource:0
        }
        if(games.find(g=>g.id===activeGame))
            games.find(g=>g.id===activeGame).additionalResource.forEach(price=>{
                newPrices[price.name]=0
            })
        newRedactTask.changes.push({text:'', prices:newPrices})
        setRedactTask(newRedactTask)
    }
    const delRowChanges = (index)=>{
        const newRedactTask = {...redactTask}

        newRedactTask.changes = newRedactTask.changes.filter((t,i)=>i!==index)
        setRedactTask(newRedactTask)
    }

    // const changePrice = ()=>{
    //
    // }
    // const addRowPrice = ()=>{
    //
    // }
    // const delRowPrice = ()=>{
    //
    // }


    const deleteTask = async(userId)=>{
        return await DurationTaskState.deleteDurationTask(userId)

    }

    const saveTask = async ()=>{
        console.log(redactTask.id)
        if (redactTask.id === 'new') {
            const res = await DurationTaskState.addDurationTask(redactTask)
            console.log(res)
            if (res) {
                setTasks([...tasks, res])
                return true
            }else{
                return false
            }
        }else{
            const res = await DurationTaskState.updateDurationTask(redactTask)

            if (res) {
                setTasks([...tasks.filter(t => t.id !== redactTask.id), res])
                return true
            }
            else
                return false
        }

    }

    useEffect(()=>{
        // const cookieActiveGame = Cookie.get('active_game')
        // if (cookieActiveGame){
        //     setActiveGame(cookieActiveGame)
        // }
        init()
    },[])
    return isLoad?(
        <div>
            {games.length>0?
            <div>
                {isRedactTask?
                    <div>
                    <AddOrUpdateDurationTask task={redactTask}
                                             changeChanges={changeChanges}
                                             addRowChanges={addRowChanges}
                                             delRowChanges={delRowChanges}
                                             // changePrice={changePrice}
                                             // addRowPrice={addRowPrice}
                                             // delRowPrice={delRowPrice}
                                             games={games} changeData={changeData} />
                    <div onClick={()=>setIsRedactTask(false)} className={'btn'}>Закрыть</div>
                    <div onClick={async (e)=>{
                        e.target.innerText = 'Сохраняю...'
                        if(await saveTask())
                            e.target.innerText = 'Сохранено'
                        else
                            e.target.innerText = 'Ошибка'
                        setTimeout(()=>{
                            e.target.innerText = 'Сохранить'
                        },1200)
                    }} className={'btn'}>Сохранить</div>
                    </div>:
                    <div>
                        <select onChange={async (e)=>{
                            Cookie.set('active_game', e.target.value)
                            setActiveGame(e.target.value)
                            await loadTaskByGameId(e.target.value)
                            // if (e.target.value !== 'none') {
                            //
                            // }
                        }} defaultValue={activeGame}>
                            <option value="none">Выберите игру</option>
                            {games.map((game, index)=>{
                                return(
                                    <option key={'user_page_game_option_'+index} value={game.id}>{game.gameName}</option>
                                )
                            })}
                        </select>

                        {tasks.length>0?
                            <div>
                                {tasks.map((task, index)=>{
                                    console.log()
                                    return (
                                        <DurationTaskCard key={'task_card_constructor_'+index}
                                                          task={task} delTask={deleteTask}
                                                          gameName={games.find(g=>g.id === task.game)?games.find(g=>g.id === task.game).gameName:'none'}
                                                          updatedTask={updatedTask} />
                                    )
                                })}
                            </div>:
                            <div>Нет заданий</div>
                        }

                        <div
                            onClick={()=>{
                                const emptyTask = DurationTaskState.getEmpty()
                                emptyTask.changes[0].prices = {
                                    resource:0
                                }
                                console.log('games',games.find(g=>g.id===activeGame))
                                if(games.find(g=>g.id===activeGame))
                                    games.find(g=>g.id===activeGame).additionalResource.forEach(price=>{
                                        console.log('price',price)
                                        emptyTask.changes[0].prices[price.name]=0
                                    })
                                console.log(emptyTask)
                                emptyTask.game = activeGame
                                setRedactTask(emptyTask)
                                setIsRedactTask(true)
                            }}
                            className={'btn'}>Добавить</div>
                    </div>
                }
                    </div>:
            <div>
                Нет активных игр
            </div>}

        </div>
    ):(
        <Loader/>
    )
};

export default DurationTaskConstructor;