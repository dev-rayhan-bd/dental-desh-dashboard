import React from 'react'

const TransactionCard = ({ stats }) => {

  
  const cardItems = [
    {
      title: "Total Income",
      subTitle: "Yearly",
      value: stats?.totalIncome || "$8,584.00", 
      bgColor: "bg-[#EAF8F6]"
    },
    {
      title: "Today",
      value: stats?.todayIncome || "$560.00",
      bgColor: "bg-[#EAF8F6]",
      pt: "py-8"
    },
    {
      title: "Weekly",
      value: stats?.weeklyIncome || "$1,250.00",
      bgColor: "bg-[#EAF8F6]",
      pt: "py-8"
    },
    {
      title: "Monthly",
      value: stats?.monthlyIncome || "$2,584.00",
      bgColor: "bg-[#EAF8F6]",
      pt: "py-8"
    }
  ];

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
        {cardItems.map((item, index) => (
            <div key={index} className={`${item.bgColor} rounded-xl shadow-sm text-center ${item.pt || 'py-6'} transition-transform hover:scale-105`}>
                <p className='text-gray-600 text-lg m-0'>{item.title}</p>
                {item.subTitle && <span className="text-gray-400 text-sm">{item.subTitle}</span>}
                <p className='font-bold text-3xl mt-2 text-[#242424]'>{item.value}</p>
            </div>
        ))}
    </div>
  )
}

export default TransactionCard;