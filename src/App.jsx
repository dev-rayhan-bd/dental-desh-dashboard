import profileUser from './assets/images/profileuser.png'
import deliveryMan from './assets/images/deliveryman.png'
import deliver from './assets/images/delivery.png'
import DailyOverViewChart from './Components/DailyOverViewChart/DailyOverViewChart'
import { Link } from 'react-router-dom'
import ProfileUpdateRequest from './Components/ProfileUpdateRequest/ProfileUpdateRequest'
import './App.css'

import { useGetDashboardStatsQuery } from './redux/feature/admin/adminApi'
import { Spin } from 'antd' 
import { useState } from 'react'

function App() {

 const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());


  const { data: stats, isLoading, isError } = useGetDashboardStatsQuery(selectedYear);

//  console.log("stats--->>>",stats?.data?.chartData);
  const cardData = [
    {
      title: 'Total User',
      icon: profileUser,
      count: stats?.data?.totalUser?.toLocaleString() || "0",
    },
    {
      title: 'Total Driver',
      icon: deliveryMan,
      count: stats?.data?.totalDriver?.toLocaleString() || "0",
    },
    {
      title: 'Total Delivery',
      icon: deliver,
      count: stats?.data?.totalDelivery?.toLocaleString() || "0",
    }
  ];

  const dataSource = stats?.data?.chartData

  if (isLoading) {
    return (
        <div className="flex justify-center items-center h-screen">
        <Spin size="large">
            <div style={{ padding: '50px' }} /> 
        </Spin>
      </div>
    );
  }

  if (isError) return <p className="text-red-500">Error loading dashboard stats.</p>;

  return (
    <div>
      {/* Statistics Cards */}
   <div className="grid grid-cols-3 gap-5">
        {cardData.map((item, index) => (
          <div key={index} className='bg-white p-5 rounded-md flex flex-col items-center'>
            <p className='text-xl font-medium'>{item.title}</p>
            <img src={item.icon} alt="" className="my-2" />
            <p className='text-2xl font-bold'>{item.count.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className='grid grid-cols-1 lg:grid-cols-2 mt-5 gap-5'>
        <div className='w-full h-full bg-white p-4 rounded-md shadow-sm'>
  
        <DailyOverViewChart 
            chartData={dataSource} 
            setYear={setSelectedYear} 
            selectedYear={selectedYear}
          />
        </div>
        <div className='w-full h-full bg-white p-4 rounded-md shadow-sm'>
           {/*  IncomeOverview */}
        </div>
      </div>

      {/* Profile Update Requests */}
      <div className="mt-5 bg-white p-5 rounded-md shadow-sm">
        <div className='flex justify-between items-center gap-2 mb-3'>
          <p className='text-xl font-semibold'>Profile Update Request</p> 
          <Link to={`/profile-update-request`} className="text-[#2AB9A4] font-medium underline">
            View all
          </Link>
        </div>
        <ProfileUpdateRequest dataSource={dataSource} />
      </div>
    </div>
  )
}

export default App;