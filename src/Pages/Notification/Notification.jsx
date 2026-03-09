import { Table,  Spin } from 'antd';
import { IoArrowBackSharp } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { useGetNotificationsQuery, useMarkAllAsReadMutation } from '../../redux/feature/notification/notificationApi';
import { useEffect } from 'react';

const Notification = () => {
    const navigate = useNavigate();
    
    const { data, isLoading, isFetching } = useGetNotificationsQuery();
    const [markAllAsRead] = useMarkAllAsReadMutation();

    const notifications = data?.data?.result || [];


    useEffect(() => {
        if (notifications.length > 0) {
            markAllAsRead();
        }
    }, [notifications.length, markAllAsRead]);

    const columns = [
        {
            title: 'Notification',
            dataIndex: 'message',
            key: 'message',
            render: (text, record) => (
                <div className={record.isRead ? "text-gray-400" : "text-black font-medium"}>
                    <p className="m-0 font-bold">{record.title}</p>
                    <p className="m-0">{record.message}</p>
                </div>
            ),
        },
        {
            title: 'Time',
            dataIndex: 'createdAt',
            key: 'createdAt',
            width: '200px',
            render: (date) => (
                <span className="text-gray-400">
                    {new Date(date).toLocaleString()}
                </span>
            ),
        }
    ];

    if (isLoading) return <div className="flex justify-center p-20"><Spin size="large" /></div>;

    return (
        <div className="bg-white p-6 rounded-md">
            <div className="flex items-center gap-4 mb-6">
                <IoArrowBackSharp 
                    onClick={() => navigate(-1)} 
                    className='text-[#2AB9A4] cursor-pointer' 
                    size={25} 
                />
                <h3 className="text-[#242424] text-[20px] font-semibold m-0">Notifications</h3>
            </div>

            <div>
                <h2 className='text-[18px] font-semibold py-2'>
                    Total {notifications.length} Notifications
                </h2>
                <Table 
                    columns={columns} 
                    dataSource={notifications} 
                    pagination={{ pageSize: 10 }}
                    rowKey="_id"
                    loading={isFetching}
                />
            </div>
        </div>
    );
}

export default Notification;