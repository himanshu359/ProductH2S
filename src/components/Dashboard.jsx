import React from 'react'
import Card from './Cards'
import {cardsData} from '../common/Data'
import useCalculate from '../customHooks/useCalculate';

const Dashboard = () => {
  const dashboardData = useCalculate();
  return (
    <div className="flex flex-wrap justify-center p-4 gap-4">
        {dashboardData.map((card)=>{
            return(
                <Card key={card.id} id={card.id} cardHeading={card.title} stat={card.count}/>
            )
        })}
    </div>
  )
}

export default Dashboard