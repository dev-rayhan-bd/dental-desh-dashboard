import React, { useState } from 'react';
import { Table, Input, Select, Popconfirm, Tag, Button, Modal, Spin, Descriptions, Avatar } from 'antd';
import { CiSearch } from 'react-icons/ci';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { MdBlock} from 'react-icons/md';
import { IoEyeOutline } from 'react-icons/io5';
import { 
    useGetAllUsersQuery, 
    useGetSingleUserQuery,
    useToggleBlockUserMutation, 
    useDeleteUserMutation 
} from '../../redux/feature/management/managementApi';
import { handleResponse } from '../../utils/formatedResponse';

const UserManagement = () => {

    const [params, setParams] = useState({
        page: 1,
        limit: 10,
        search: "",
        status: undefined,
        role: 'user'
    });

  
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);


    const { data, isLoading, isFetching } = useGetAllUsersQuery(params);
    const [toggleBlock] = useToggleBlockUserMutation();
    const [deleteUser] = useDeleteUserMutation();

    const handleBlockAction = async (id, currentStatus) => {
        const newStatus = currentStatus === 'blocked' ? 'in-progress' : 'blocked';
        await handleResponse(
            toggleBlock({ id, status: newStatus }),
            `User is now ${newStatus === 'blocked' ? 'Blocked' : 'Active'}`
        );
    };

    // eslint-disable-next-line no-unused-vars
    const handleDelete = async (id) => {
        await handleResponse(deleteUser(id), "User deleted successfully");
    };

    const handleShowDetails = (id) => {
        setSelectedUserId(id);
        setIsDetailModalOpen(true);
    };

 
    const columns = [
        {
            title: "SL no",
            key: "sl",
            render: (_, __, index) => (params.page - 1) * params.limit + index + 1,
            width: 80,
        },
        {
            title: "User's Name",
            dataIndex: "fullName",
            render: (text, record) => (
                <div className="flex items-center gap-3">
                    <Avatar src={record?.image} size="large" className="border" />
                    <span className="font-medium text-gray-700">{text || "N/A"}</span>
                </div>
            ),
        },
        { title: "Email", dataIndex: "email", key: "email" },
        { title: "Contact", dataIndex: "contact", key: "contact" },
        { 
            title: "Status", 
            dataIndex: "status",
            render: (status) => (
                <Tag color={status === 'blocked' ? 'error' : 'success'} className="px-3 rounded-full">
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
                        className="text-[#2AB9A4] hover:bg-[#2AB9A41a]"
                        icon={<IoEyeOutline size={22} />} 
                        onClick={() => handleShowDetails(record._id)}
                    />

                    <Popconfirm
                        title={`Are you sure to ${record.status === 'blocked' ? 'Unblock' : 'Block'}?`}
                        onConfirm={() => handleBlockAction(record._id, record.status)}
                    >
                        <Button 
                            type="text" 
                            className={record.status === 'blocked' ? 'text-green-500' : 'text-red-500'}
                            icon={<MdBlock size={20} />} 
                        />
                    </Popconfirm>

                    {/* <Popconfirm title="Delete this user permanently?" onConfirm={() => handleDelete(record._id)}>
                        <Button type="text" danger icon={<MdDeleteOutline size={20} />} />
                    </Popconfirm> */}
                </div>
            ),
        },
    ];

    return (
        <div className='p-6 bg-white rounded-xl shadow-sm min-h-[80vh]'>
            {/* Header & Filters */}
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-10">
                <div className="flex items-center gap-3">
                    <Link to="/"><FaArrowLeft size={18} className='text-[#2AB9A4]' /></Link>
                    <h2 className='text-2xl font-bold text-gray-800 m-0'>User Management</h2>
                </div>

                <div className="flex flex-wrap gap-4 w-full lg:w-auto">
                    <Input
                        placeholder="Search by name or email"
                        prefix={<CiSearch className="text-gray-400" />}
                        className="w-full lg:w-72 h-11"
                        allowClear
                        onChange={(e) => setParams(prev => ({ ...prev, search: e.target.value, page: 1 }))}
                    />

                    <Select
                        placeholder="Filter Status"
                        className="w-full lg:w-44 h-11"
                        allowClear
                        onChange={(val) => setParams(prev => ({ ...prev, status: val, page: 1 }))}
                        options={[
                            { label: 'Active Users', value: 'in-progress' },
                            { label: 'Blocked Users', value: 'blocked' },
                        ]}
                    />
                </div>
            </div>

            {/* Table */}
            <Table
                columns={columns}
                dataSource={data?.data?.result}
                loading={isLoading || isFetching}
                rowKey="_id"
                pagination={{
                    current: params.page,
                    pageSize: params.limit,
                    total: data?.data?.meta?.total,
                    onChange: (page) => setParams(prev => ({ ...prev, page })),
                    showTotal: (total) => `Total ${total} users`,
                }}
            />

            {/* Detail Modal Integration */}
            <UserDetailsModal 
                userId={selectedUserId} 
                open={isDetailModalOpen} 
                onClose={() => {
                    setIsDetailModalOpen(false);
                    setSelectedUserId(null);
                }} 
            />
        </div>
    );
};



const UserDetailsModal = ({ userId, open, onClose }) => {
    const { data, isLoading } = useGetSingleUserQuery(userId, { skip: !userId });
    const user = data?.data;

    return (
        <Modal
            title={<span className="text-lg">User Profile Information</span>}
            open={open}
            onCancel={onClose}
            footer={null}
            width={650}
            centered
        >
            {isLoading ? (
                <div className="py-20 flex justify-center"><Spin size="large" /></div>
            ) : user ? (
                <div className="py-5">
                    <div className="flex flex-col items-center bg-gray-50 p-6 rounded-xl mb-6">
                        <Avatar size={100} src={user.image} className="border-4 border-white shadow-md" />
                        <h3 className="mt-4 text-2xl font-bold text-gray-800 m-0">{user.fullName}</h3>
                        <p className="text-gray-500 mb-2">{user.email}</p>
                        <Tag color="blue" className="px-4 py-1 rounded-full uppercase font-bold tracking-wider">
                            {user.role}
                        </Tag>
                    </div>

                    <Descriptions bordered column={2} size="middle">
                        <Descriptions.Item label="Contact No" span={2}>{user.contact}</Descriptions.Item>
                        <Descriptions.Item label="Business ID" span={2}>{user.businessId || "N/A"}</Descriptions.Item>
                        <Descriptions.Item label="Location" span={2}>{user.location}</Descriptions.Item>
                        <Descriptions.Item label="Date of Birth">
                            {user.dob ? new Date(user.dob).toLocaleDateString() : "N/A"}
                        </Descriptions.Item>
                        <Descriptions.Item label="Join Date">
                            {new Date(user.createdAt).toLocaleDateString()}
                        </Descriptions.Item>
                        <Descriptions.Item label="Verification">
                            {user.isOtpVerified ? <Tag color="success">Verified</Tag> : <Tag color="warning">Pending</Tag>}
                        </Descriptions.Item>
                        <Descriptions.Item label="Account Status">
                            <span className={user.status === 'blocked' ? "text-red-500 font-bold" : "text-green-500 font-bold"}>
                                {user.status === 'blocked' ? 'BLOCKED' : 'ACTIVE'}
                            </span>
                        </Descriptions.Item>
                    </Descriptions>
                </div>
            ) : (
                <div className="text-center py-10 text-gray-400">User data not found.</div>
            )}
        </Modal>
    );
};

export default UserManagement;