import React, { useState } from 'react';
import { Table, Input, DatePicker, Tag, Button } from 'antd';
import { CiSearch } from 'react-icons/ci';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { IoEyeOutline } from 'react-icons/io5';
import { useGetAllOrdersQuery } from '../../redux/feature/order/orderApi';
import { useGetDashboardStatsQuery } from '../../redux/feature/admin/adminApi';
import TransactionCard from '../../Components/TransactionCard/TransactionCard';
import OrderDetailsModal from '../../Components/Modal/OrderDetailsModal';
import { ClockCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';

const Transaction = () => {
    const [params, setParams] = useState({
        page: 1,
        limit: 10,
        search: "", 
        status: undefined, 
        date: undefined
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState(null);

    const { data: orderData, isLoading, isFetching } = useGetAllOrdersQuery(params);
    const { data: statsData } = useGetDashboardStatsQuery();

    const handleViewDetails = (id) => {
        setSelectedOrderId(id);
        setIsModalOpen(true);
    };

    const columns = [
        {
            title: "SL no",
            render: (_, __, index) => (params.page - 1) * params.limit + index + 1,
            width: 60,
        },
        {
            title: "Tracking ID",
            dataIndex: "trackingId",
            key: "trackingId",
            render: (id) => <span className="font-medium text-gray-600">#{id}</span>
        },
        {
            title: "Customer",
            dataIndex: "user",
            render: (user) => user?.fullName || "Guest",
        },
        {
            title: "Driver",
            dataIndex: "rider",
            render: (rider) => rider?.fullName || <Tag color="default">N/A</Tag>,
        },
        {
            title: "Order Status",
            dataIndex: "status",
            render: (status) => {
                const colors = {
                    'pending': 'orange',
                    'req accepted': 'blue',
                    'percel picked': 'purple',
                    'delivered': 'green'
                };
                return <Tag color={colors[status] || 'default'} className="uppercase text-[10px]">{status}</Tag>
            }
        },
        {
            title: "Amount",
            dataIndex: ["paymentInfo", "deliveryCharge"],
            render: (amt) => `$${amt?.toFixed(2)}`,
        },
        {
            title: "Rider Earning",
            dataIndex: ["paymentInfo", "riderEarnings"],
            render: (amt) => `$${amt?.toFixed(2)}`,
        },
       {
    title: "Payment Status",
    dataIndex: ["paymentInfo", "riderPaymentStatus"], 
    key: "riderPaymentStatus",
    align: "center",
    render: (status) => {
    
        const statusConfig = {
            pending: {
                color: "orange",
                icon: <ClockCircleOutlined />,
                label: "Pending",
                className: "border-orange-200 bg-orange-50 text-orange-600"
            },
            paid: {
                color: "green",
                icon: <CheckCircleOutlined />,
                label: "Paid",
                className: "border-green-200 bg-green-50 text-green-600"
            }
        };

        const current = statusConfig[status] || { color: "default", label: status || "N/A", icon: null };

        return (
            <Tag 
                icon={current.icon} 
                color={current.color}
                style={{ 
                    borderRadius: '12px', 
                    padding: '2px 12px', 
                    fontWeight: '600',
                    textTransform: 'capitalize', // প্রথম অক্ষর বড় হাতের করবে
                    fontSize: '12px'
                }}
            >
                {current.label}
            </Tag>
        );
    }
},
        {
            title: "Action",
            key: "action",
            align: 'center',
            render: (_, record) => (
                <Button 
                    type="text" 
                    className="text-[#2AB9A4]"
                    icon={<IoEyeOutline size={22} />} 
                    onClick={() => handleViewDetails(record._id)}
                />
            ),
        },
    ];

    return (
        <div className='p-6 bg-[#F8F9FA] rounded-lg min-h-screen'>
            <div className="flex items-center gap-2 mb-6">
                <Link to={-1}><FaArrowLeft size={18} className='text-[#2AB9A4]' /></Link>
                <h2 className='text-xl font-bold m-0'>Financial Overview</h2>
            </div>

            <TransactionCard stats={statsData?.data} />

            <div className="bg-white p-5 rounded-xl shadow-sm mt-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                    <span className='font-bold text-lg text-gray-700'>Transaction History</span>
                    <div className="flex gap-3">
                        <DatePicker 
                            placeholder="Filter by Date"
                            className="h-10 w-44"
                            onChange={(_, dateString) => setParams(prev => ({ ...prev, date: dateString, page: 1 }))}
                        />
                        <Input 
                            placeholder="Search Tracking ID..." 
                            prefix={<CiSearch />} 
                            className="w-64 h-10"
                            onChange={(e) => setParams(prev => ({ ...prev, search: e.target.value, page: 1 }))}
                        />
                    </div>
                </div>

                <Table 
                    columns={columns} 
                    dataSource={orderData?.data?.result} 
                    loading={isLoading || isFetching}
                    rowKey="_id"
                    pagination={{
                        current: params.page,
                        pageSize: params.limit,
                        total: orderData?.data?.meta?.total,
                        onChange: (page) => setParams(prev => ({ ...prev, page })),
                    }} 
                />
            </div>

            {/* ডিটেইলস মডাল */}
            <OrderDetailsModal 
                open={isModalOpen} 
                orderId={selectedOrderId} 
                onClose={() => { setIsModalOpen(false); setSelectedOrderId(null); }} 
            />
        </div>
    );
};

export default Transaction;