import React, {useEffect, useState} from 'react';
import entityService from "../../Service/EntityService";
import ModalWindow from "../Static/ModalWindow/ModalWindow";
import Loader from "../Static/Loader/Loader";
import s from "./game-page.module.css";

const GamePageComponent = () => {
    const [games, setGames] = useState([])
    const [levels, setLevels] = useState(null)
    const [tasks, setTasks] = useState(null)
    const [logGames, setLogGames] = useState(null)
    const [additionalTasks, setAdditionalTasks] = useState(null)
    const [isLoad, setIsLoad] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    useEffect(()=>{
        init()
    },[])

    const init = async ()=>{
        setIsLoad(false)
        try{
            await loadLevel()
            await loadGames()
            await loadTasks()
            await loadAdditionalTasks()
            await loadLogGames()
        } catch(error){
            console.log(error)
            setErrorMessage(error)
        } finally{
            setIsLoad(true)
        }
    }

    const gameEntityName = "game"
    const levelEntityName = "level"
    const taskEntityName = "task"
    const additionalTaskEntityName = "additional_task"
    const logGameEntityName = "log_game"

    const getGameById = (gameId) => {
        return games.find((game) => game.id === gameId)
    }

    const loadLevel = async () => {
        const result = await entityService.getAll(levelEntityName)
        setLevels(result)
    }

    const loadLogGames = async () => {
        const result = await entityService.getAll(logGameEntityName)
        setLogGames(result)
    }

    const loadGames = async () => {
        const resultGames = await entityService.getAll(gameEntityName)
        setGames(resultGames)
    }

    const loadTasks = async () => {
        const result = await entityService.getAll(taskEntityName)
        setTasks(result)
    }

    const loadAdditionalTasks = async () => {
        const result = await entityService.getAll(additionalTaskEntityName)
        setAdditionalTasks(result)
    }

    const points = [
        // {point:'user', pointName:'Пользователи'},
        {point:'game', pointName:'Игры'},
        {point:'level', pointName:'Локации'},
        {point:'task', pointName:'Задания'},
        {point:'additionalTask', pointName:'Дополнительные задания'},
    ]

    return (
        <div className={s.wrapper}>
            {isLoad && logGames.map((logGame)=>{
                const game = getGameById(logGame.gameId)
                            return (
                                <div key={logGame.id}>
                                    <div>{game.title}</div>
                                    <div>{logGame.created}</div>
                                    <table>
                                        <tbody>
                                    {logGame.result?.map((resultTeam, index)=>{
                                        return (
                                            <tr key={logGame.id + index}>
                                                <td>{resultTeam.team.name}</td>
                                                <td>{resultTeam.score}</td>
                                            </tr>
                                        )
                                    })}
                                        </tbody>
                                    </table>
                                </div>
                            )
                        })


            }
            {errorMessage && <ModalWindow text={errorMessage} closeWindow={()=>setErrorMessage('')} />}
            {!isLoad &&  <Loader/>}
        </div>
    );
};

export default GamePageComponent;