import React, { useState } from 'react';
import { Table, Input, Select, Popconfirm, Tag, Button, Avatar } from 'antd';
import { CiSearch } from 'react-icons/ci';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { MdBlock, MdDeleteOutline } from 'react-icons/md';
import { IoEyeOutline } from 'react-icons/io5';
import { 
    useGetAllDriversQuery, 
    useToggleBlockUserMutation,
    useDeleteUserMutation 
} from '../../redux/feature/management/managementApi';
import { handleResponse } from '../../utils/formatedResponse';
import { DriverDetailsModal } from '../../Components/Modal/DriverDetailsModal';

const Drivers = () => {
    const [params, setParams] = useState({ 
        page: 1, 
        limit: 10, 
        search: "", 
        vehicleType: undefined,
        isAvailable: undefined,
        status: undefined // ব্লক/আনব্লক ফিল্টারের জন্য নতুন স্টেট
    });
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    // API Hooks
    const { data, isLoading, isFetching } = useGetAllDriversQuery(params);
    const [toggleBlock] = useToggleBlockUserMutation();
    const [deleteUser] = useDeleteUserMutation();

    const handleAction = async (id, currentStatus) => {
        const newStatus = currentStatus === 'blocked' ? 'in-progress' : 'blocked';
        await handleResponse(toggleBlock({ id, status: newStatus }));
    };

    const columns = [
        {
            title: "SL no",
            render: (_, __, index) => (params.page - 1) * params.limit + index + 1,
            width: 70,
        },
        {
            title: "Driver's Name",
            dataIndex: "fullName",
            render: (text, record) => (
                <div className="flex items-center gap-3">
                    <Avatar src={record?.image} size="large" />
                    <span className="font-medium">{text}</span>
                </div>
            ),
        },
        { title: "Email", dataIndex: "email" },
        { title: "Contact", dataIndex: "contact" },
        { 
            title: "Vehicle Type", 
            dataIndex: "vehicleType",
            render: (type) => <Tag color="blue">{type?.toUpperCase()}</Tag>
        },
        { 
            title: "Availability", 
            dataIndex: "isAvailable",
            render: (available) => (
                <BadgeStatus status={available} />
            )
        },
        { 
            title: "A/C Status", 
            dataIndex: "status",
            render: (status) => (
                <Tag color={status === 'blocked' ? 'volcano' : 'cyan'}>
                    {status === 'blocked' ? 'Blocked' : 'Active'}
                </Tag>
            )
        },
        {
            title: "Action",
            key: "action",
            align: 'center',
            render: (_, record) => (
                <div className="flex gap-2 justify-center">
                    <Button 
                        type="text" 
                        className="text-[#2AB9A4]"
                        icon={<IoEyeOutline size={22} />} 
                        onClick={() => { setSelectedId(record._id); setIsModalOpen(true); }}
                    />
                    <Popconfirm 
                        title={`${record.status === 'blocked' ? 'Unblock' : 'Block'} this driver?`} 
                        onConfirm={() => handleAction(record._id, record.status)}
                    >
                        <button className={`p-1 rounded cursor-pointer ${record.status === 'blocked' ? 'text-green-500' : 'text-red-500'}`}>
                            <MdBlock size={20} title={record.status === 'blocked' ? 'Unblock' : 'Block'} />
                        </button>
                    </Popconfirm>
                    <Popconfirm title="Delete driver?" onConfirm={() => handleResponse(deleteUser(record._id))}>
                        <button className="p-1 text-red-600 cursor-pointer">
                            <MdDeleteOutline size={20} />
                        </button>
                    </Popconfirm>
                </div>
            ),
        },
    ];

    return (
        <div className='p-6 bg-white rounded-lg shadow-sm'>
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-8">
                <div className="flex items-center gap-2">
                    <Link to="/"><FaArrowLeft className='text-[#2AB9A4]' size={18} /></Link>
                    <h2 className='text-xl font-bold m-0'>Driver Management</h2>
                </div>
                
                <div className="flex flex-wrap gap-3">
                    <Input 
                        placeholder="Search Driver..." 
                        prefix={<CiSearch />} 
                        className="w-48"
                        onChange={(e) => setParams(p => ({ ...p, search: e.target.value, page: 1 }))} 
                    />
                    <Select
                        placeholder="Vehicle Type"
                        allowClear
                        className="w-32"
                        onChange={(val) => setParams(p => ({ ...p, vehicleType: val, page: 1 }))}
                        options={[
                            { label: 'Car', value: 'car' },
                            { label: 'Bike', value: 'bike' },
                            { label: 'Other', value: 'other' },
                        ]}
                    />
                    <Select
                        placeholder="Availability"
                        allowClear
                        className="w-32"
                        onChange={(val) => setParams(p => ({ ...p, isAvailable: val, page: 1 }))}
                        options={[
                            { label: 'Online', value: 'true' },
                            { label: 'Offline', value: 'false' },
                        ]}
                    />
                    {/* ব্লক/আনব্লক ফিল্টার ড্রপডাউন */}
                    <Select
                        placeholder="A/C Status"
                        allowClear
                        className="w-32"
                        onChange={(val) => setParams(p => ({ ...p, status: val, page: 1 }))}
                        options={[
                            { label: 'Active', value: 'in-progress' },
                            { label: 'Blocked', value: 'blocked' },
                        ]}
                    />
                </div>
            </div>

            <Table 
                columns={columns} 
                dataSource={data?.data?.result} 
                loading={isLoading || isFetching} 
                rowKey="_id" 
                pagination={{
                    current: params.page,
                    total: data?.data?.meta?.total,
                    onChange: (page) => setParams(p => ({ ...p, page })),
                    showTotal: (total) => `Total ${total} drivers`,
                }}
            />

            <DriverDetailsModal 
                visible={isModalOpen} 
                id={selectedId} 
                onClose={() => { setIsModalOpen(false); setSelectedId(null); }} 
            />
        </div>
    );
};

const BadgeStatus = ({ status }) => (
    <Tag color={status ? "green" : "default"}>
        {status ? "Online" : "Offline"}
    </Tag>
);

export default Drivers;