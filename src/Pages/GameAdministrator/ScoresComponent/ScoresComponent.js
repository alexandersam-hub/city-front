import React, {useState} from 'react';
import s from './ScoresComponent.module.css'

const ScoresComponent = ({scores}) => {
    const [maxBallRecalculation, setMaxBallRecalculation] = useState(10);
    const riskLevel = []
    const karmaLevel = []
    const resultTable = []

    for (const score of scores) {
        riskLevel.push({team: score.team, risk: score.additionalScore.risk})
        karmaLevel.push({team: score.team, karma: score.additionalScore.karma})
        resultTable.push({team: score.team, resource: score.score, score: score.score})
    }
    const sortRisk = riskLevel.sort((a, b) =>  b.risk - a.risk);
    const sortKarma = karmaLevel.sort((a, b) => b.karma - a.karma);
    console.log("sortList", sortRisk, sortKarma);
    for (let i = 0; i < sortKarma.length; i++) {
        if (i>0) {
            if (sortRisk[i-1].risk === sortRisk[i].risk) {
                sortRisk[i].resource = sortRisk[i-1].resource
            } else {
                sortRisk[i].resource = sortRisk[i-1].resource - 1
            }

            if (karmaLevel[i-1].karma === karmaLevel[i].karma) {
                karmaLevel[i].resource = karmaLevel[i-1].resource
            } else {
                karmaLevel[i].resource = karmaLevel[i-1].resource - 1
            }

        } else {
            sortRisk[0].resource = maxBallRecalculation
            sortKarma[0].resource = maxBallRecalculation
        }
        const riskRow = resultTable.find(row=>row.team ===  sortRisk[i].team)
        riskRow.riskResource =  sortRisk[i].resource
        riskRow.risk = sortRisk[i].risk
        riskRow.score =  riskRow.score - sortRisk[i].resource

        const karmaRow = resultTable.find(row=>row.team ===  sortKarma[i].team)
        karmaRow.karmaResource =  sortKarma[i].resource
        karmaRow.karma =  sortKarma[i].karma
        karmaRow.score =  karmaRow.score + sortKarma[i].resource
    }
    const resultViewTable = resultTable.sort((a, b) => b.score - a.score)

    return (
        <div>
            Максимальное число балов для пересчета: <input type="number" value={maxBallRecalculation} onChange={e=>setMaxBallRecalculation(e.target.value)}/>
            {resultViewTable?<div className={s.wrapper}>
                <div className={s.title_table_score}>Текущий счет команд</div>
                <table className={s.table_score}>
                    <tbody>
                    <tr>
                        <th>Название команды</th>
                        <th>Риск ресурсы / Риск</th>
                        <th>Карма ресурсы / Карма</th>
                        <th>счет</th>
                    </tr>
                    {resultViewTable.map((score, index)=>{
                        return(
                            <tr key={'row_score_'+index}>
                                <td>{score.team}</td>
                                <td>-{score.riskResource} / {score.risk}</td>
                                <td>{score.karmaResource} / {score.karma}</td>
                                <td>{score.score}</td>
                            </tr>
                        )
                    })}
                    </tbody>
                </table>
            </div>:<></>}
        </div>
    );
};

export default ScoresComponent;