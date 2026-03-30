import React, { useState } from 'react';
import { Table, Tag, Button, Popconfirm, Input, Select } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { CiSearch } from 'react-icons/ci';
import { IoEyeOutline } from 'react-icons/io5';
import { handleResponse } from '../../utils/formatedResponse';

import SupportDetailsModal from '../../Components/Modal/SupportDetailsModal';
import { useGetAllTicketsQuery, useResolveTicketMutation } from '../../redux/feature/setting/settingApi';

// TypeScript Interface for safety
interface ISupportTicket {
    _id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: 'pending' | 'resolved';
    createdAt: string;
}

const SupportPage = () => {
    const [params, setParams] = useState({
        page: 1,
        limit: 10,
        search: "",
        status: undefined as string | undefined
    });

    // Modal States
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState<ISupportTicket | null>(null);

    // API Hooks
    const { data, isLoading, isFetching } = useGetAllTicketsQuery(params);
    const [resolveTicket] = useResolveTicketMutation();

    const handleResolve = async (id: string) => {
        await handleResponse(resolveTicket(id), "Ticket marked as resolved!");
    };

    const columns: ColumnsType<ISupportTicket> = [
        {
            title: "SL no",
            render: (_: any, __: any, index: number) => (params.page - 1) * params.limit + index + 1,
            width: 70,
        },
        {
            title: "User Name",
            dataIndex: "name",
            key: "name",
            render: (text) => <span className="font-medium">{text}</span>
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Subject",
            dataIndex: "subject",
            key: "subject",
        },
        {
            title: "Message Preview",
            dataIndex: "message",
            key: "message",
            ellipsis: true,
            width: 250,
            render: (text) => <span className="text-gray-400">{text}</span>
        },
        {
            title: "Status",
            dataIndex: "status",
            render: (status: string) => (
                <Tag color={status === 'resolved' ? 'green' : 'orange'} className="rounded-full px-3">
                    {status?.toUpperCase()}
                </Tag>
            )
        },
        {
            title: "Action",
            align: 'center',
            render: (_: any, record: ISupportTicket) => (
                <div className="flex items-center justify-center gap-2">
                    {/* View Details Eye Icon */}
                    <Button 
                        type="text" 
                        icon={<IoEyeOutline size={22} className="text-[#2AB9A4]" />} 
                        onClick={() => {
                            setSelectedTicket(record);
                            setIsDetailModalOpen(true);
                        }}
                    />

                    {/* Resolve Button */}
                    {record.status === 'pending' ? (
                        <Popconfirm 
                            title="Mark this ticket as resolved?" 
                            onConfirm={() => handleResolve(record._id)}
                            okText="Yes"
                            cancelText="No"
                        >
                            <Button type="primary" size="small" className="bg-[#2AB9A4] border-none rounded-full px-4">
                                Resolve
                            </Button>
                        </Popconfirm>
                    ) : (
                        <span className="text-gray-400 text-[10px] italic">No Action</span>
                    )}
                </div>
            ),
        },
    ];

    return (
        <div className='p-6 bg-white rounded-xl shadow-sm min-h-[80vh]'>
            {/* Header & Filters */}
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-10">
                <h2 className='text-2xl font-bold text-gray-800 m-0'>Support & Tickets</h2>
                
                <div className="flex flex-wrap gap-3">
                    <Input 
                        placeholder="Search by name, email..." 
                        prefix={<CiSearch className="text-gray-400" />} 
                        className="w-full lg:w-72 h-11"
                        allowClear
                        onChange={(e) => setParams(p => ({ ...p, search: e.target.value, page: 1 }))} 
                    />
                    <Select
                        placeholder="Filter Status"
                        allowClear
                        className="w-full lg:w-44 h-11"
                        onChange={(val) => setParams(p => ({ ...p, status: val, page: 1 }))}
                        options={[
                            { label: 'Pending Tickets', value: 'pending' },
                            { label: 'Resolved Tickets', value: 'resolved' },
                        ]}
                    />
                </div>
            </div>

            {/* Support Table */}
            <Table<ISupportTicket> 
                columns={columns} 
                dataSource={data?.data?.result} 
                loading={isLoading || isFetching} 
                rowKey="_id" 
                pagination={{
                    current: params.page,
                    total: data?.data?.meta?.total,
                    pageSize: params.limit,
                    showTotal: (total) => `Total ${total} tickets`,
                    onChange: (page) => setParams(p => ({ ...p, page })),
                }}
            />

            {/* Ticket Details Modal */}
            <SupportDetailsModal 
                open={isDetailModalOpen} 
                data={selectedTicket} 
                onClose={() => {
                    setIsDetailModalOpen(false);
                    setSelectedTicket(null);
                }} 
            />
        </div>
    );
};

export default SupportPage;