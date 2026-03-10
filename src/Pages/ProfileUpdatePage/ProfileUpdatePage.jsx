import React, { useState } from 'react'
import ProfileUpdateRequest from '../../Components/ProfileUpdateRequest/ProfileUpdateRequest';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { Pagination, Spin, Empty } from 'antd';
import { useGetAllDriversQuery } from '../../redux/feature/management/managementApi';

const ProfileUpdatePage = () => {
    const navigate = useNavigate();
    const [current, setCurrent] = useState(1);


    const { data, isLoading, isFetching } = useGetAllDriversQuery({
        status: 'pending',
        page: current,
        limit: 10
    });

    const riders = data?.data?.result || [];
    const meta = data?.data?.meta;

    return (
        <div className='bg-white rounded-md p-6 min-h-[85vh] shadow-sm'>
            <div className='flex items-center justify-between mb-8 border-b pb-4'>
                <div className='flex items-center gap-3'>
                    <button onClick={() => navigate(-1)} className="hover:bg-gray-100 p-2 rounded-full transition-all">
                        <FaArrowLeft className='text-[#2AB9A4]' size={20} />
                    </button>
                    <h2 className='font-bold text-2xl m-0'>Rider Approval Requests</h2>
                </div>
                <div className='bg-[#2AB9A41a] px-4 py-1 rounded-full'>
                    <span className='text-[#2AB9A4] font-bold'>Pending: {meta?.total || 0}</span>
                </div>
            </div>

            {isLoading ? (
                <div className="flex justify-center items-center h-64"><Spin size="large" /></div>
            ) : riders.length > 0 ? (
                <>
                    <ProfileUpdateRequest dataSource={riders} isLoading={isFetching} />
                    <div className='mt-10 flex justify-center border-t pt-6'>
                        <Pagination 
                            current={current}
                            total={meta?.total || 0}
                            onChange={(p) => setCurrent(p)}
                            pageSize={10} 
                            showTotal={(total) => `Total ${total} requests`}
                        />
                    </div>
                </>
            ) : (
                <Empty className="py-20" description="No pending approval requests." />
            )}
        </div>
    )
}

export default ProfileUpdatePage;