import React from 'react';
import s from './FinishScore.module.css'

const FinishScore = ({scores}) => {
    const recalculateScore = (additionalScore)=>{
        const x = additionalScore/100
        const y = (Math.E ** (2*x) -1) / (Math.E ** (2*x)+1)
        return Math.floor(y*100-10);
    }
    if (scores){
        for(let i of scores){
            //newScore.push({team: i.team,oldScore:i.score, })
            i.newScore = i.score+recalculateScore(i.additionalScore.karma)+recalculateScore(i.additionalScore.risk)
        }
        scores.sort((a,b)=>a.newScore>b.newScore)
    }
    return (
        <div className={s.wrapper}>

            {scores && scores.length>0?
                <>
                <div className={s.title}>Итоговый счет команд</div>
                <table  className={s.table_team_map}>
                    <tbody>
                        <tr>
                            <th>#</th>
                            <th>новый счет</th>
                            <th>старый счет</th>
                            <th>карма/риск</th>
                        </tr>
                        {scores.map((score,i)=>{
                            return(
                                <tr key={'table_recalculate_score'+i}>
                                    <td>{i+1}.</td>
                                    <td>{score.newScore}</td>
                                    <td>{score.score}</td>
                                    <td>{score.additionalScore.karma} / {score.additionalScore.risk}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                </>:
                <></>
            }
        </div>
    );
};

export default FinishScore;