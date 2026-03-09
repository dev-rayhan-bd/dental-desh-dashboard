import { Select } from 'antd';
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DailyOverViewChart = ({ chartData, setYear, selectedYear }) => {

    const data = chartData || [];

   const handleChange = (value) => {
        setYear(value); 
    };

 const currentYear = new Date().getFullYear(); 
const startYear = 2025;

const years = [];


for (let year = startYear; year <= currentYear; year++) {
    years.push({
        label: year.toString(),
        value: year.toString(),
    });
}

    return (
        <>
            <div className='flex justify-between items-center mb-5'>
                <div className='ml-6'>
                    <p className='text-2xl font-semibold'>Daily Overview</p>
                </div>
               <Select
                    value={selectedYear} 
                    style={{ width: 120 }}
                    onChange={handleChange}
                    options={years}
                />
            </div>
            
            <div className='w-full h-[400px]'>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  
                        <XAxis dataKey="month" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip cursor={{fill: '#f0f0f0'}} />
                        <Bar 
                            dataKey="orderCount" 
                            fill="#2AB9A4" 
                            barSize={25} 
                            radius={[10, 10, 0, 0]} 
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </>
    );
};

export default DailyOverViewChart;