import { Modal, Table, Button, Tag, Image, Popconfirm, Avatar } from 'antd';
import React, { useState } from 'react'
import { IoEyeOutline } from 'react-icons/io5';

import { handleResponse } from '../../utils/formatedResponse';
import { useApproveRiderMutation, useDeleteUserMutation } from '../../redux/feature/management/managementApi';

const ProfileUpdateRequest = ({ dataSource, isLoading }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    // eslint-disable-next-line no-unused-vars
    const [approveRider, { isLoading: isApproving }] = useApproveRiderMutation();
    const [deleteRider] = useDeleteUserMutation();

    const handleApprove = async (id) => {
        await handleResponse(approveRider(id), "Rider Approved & Activated!");
    };

    const handleDecline = async (id) => {
        await handleResponse(deleteRider(id), "Rider Request Declined");
    };

    const columns = [
        {
            title: "SL no.",
            render: (_, __, index) => index + 1,
            width: 70
        },
        {
            title: "Rider Name",
            dataIndex: "fullName",
            render: (text, record) => (
                <div className="flex items-center gap-3">
                    <Avatar src={record?.image} size="large" className="border" />
                    <span className="font-medium">{text}</span>
                </div>
            ),
        },
        { title: "Email", dataIndex: "email" },
        { title: "Contact", dataIndex: "contact" },
        { title: "NID/Passport", dataIndex: "identificationNo" },
        {
            title: "Action",
            align: 'center',
            render: (_, record) => (
                <div className="flex items-center justify-center gap-3">
               
                    <Button 
                        type="text" 
                        icon={<IoEyeOutline size={22} className='text-[#2AB9A4]' />} 
                        onClick={() => { setSelectedUser(record); setIsModalOpen(true); }} 
                    />
                    
             
                    <Popconfirm title="Approve this rider?" onConfirm={() => handleApprove(record._id)}>
                        <Button type="primary" size="small" className="bg-[#2AB9A4] rounded-full border-none px-4">
                            Approve
                        </Button>
                    </Popconfirm>

             
                    <Popconfirm title="Decline request?" onConfirm={() => handleDecline(record._id)} okType="danger">
                        <Button danger size="small" ghost className="rounded-full px-4">
                            Decline
                        </Button>
                    </Popconfirm>
                </div>
            ),
        },
    ];

    return (
        <>
            <Table 
                dataSource={dataSource} 
                columns={columns} 
                pagination={false} 
                loading={isLoading}
                rowKey="_id"
            />

            <Modal 
                title="Documents Verification" 
                open={isModalOpen} 
                centered 
                footer={null} 
                onCancel={() => setIsModalOpen(false)} 
                width={650}
            >
                {selectedUser && (
                    <div className='py-4'>
                        <div className="flex flex-col items-center mb-6">
                            <Avatar size={90} src={selectedUser.image} className="border-2 border-[#2AB9A4]" />
                            <h3 className="mt-3 text-xl font-bold">{selectedUser.fullName}</h3>
                            <Tag color="orange" className="rounded-full uppercase">Status: {selectedUser.status}</Tag>
                        </div>

                        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl mb-6">
                            <p className="m-0"><strong>Vehicle:</strong> {selectedUser.vehicleType} ({selectedUser.vehicleNumber})</p>
                            <p className="m-0"><strong>ID No:</strong> {selectedUser.identificationNo}</p>
                            <p className="m-0"><strong>Location:</strong> {selectedUser.location}</p>
                            <p className="m-0"><strong>Contact:</strong> {selectedUser.contact}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="text-center">
                                <p className="font-bold mb-2">Driving License</p>
                                <Image src={selectedUser.drivingLicense} className="rounded border object-cover h-40 w-full" />
                            </div>
                            <div className="text-center">
                                <p className="font-bold mb-2">Vehicle Photo</p>
                                <Image src={selectedUser.vehicleImage} className="rounded border object-cover h-40 w-full" />
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    )
}

export default ProfileUpdateRequest;