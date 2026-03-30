import React from 'react';
import { Modal, Descriptions, Tag, Divider } from 'antd';

const SupportDetailsModal = ({ open, data, onClose }: { open: boolean; data: any; onClose: () => void }) => {
    return (
        <Modal
            title={<div className="text-lg font-bold border-b pb-2">Support Ticket Details</div>}
            open={open}
            onCancel={onClose}
            footer={null}
            width={650}
            centered
        >
            {data ? (
                <div className="py-2 max-h-[75vh] overflow-y-auto px-1">
                    <Descriptions bordered column={1} size="small" labelStyle={{ fontWeight: 'bold', width: '140px', backgroundColor: '#f9f9f9' }}>
                        <Descriptions.Item label="Ticket ID">#{data._id?.slice(-6).toUpperCase()}</Descriptions.Item>
                        <Descriptions.Item label="User Name">{data.name}</Descriptions.Item>
                        <Descriptions.Item label="Email">{data.email}</Descriptions.Item>
                        <Descriptions.Item label="Subject">{data.subject}</Descriptions.Item>
                        <Descriptions.Item label="Current Status">
                            <Tag color={data.status === 'resolved' ? 'green' : 'orange'}>
                                {data.status?.toUpperCase()}
                            </Tag>
                        </Descriptions.Item>
                        <Descriptions.Item label="Submitted At">
                            {new Date(data.createdAt).toLocaleString()}
                        </Descriptions.Item>
                    </Descriptions>

                    <Divider orientation="left" className="text-gray-400 text-xs">Full Message Body</Divider>
                    
                    <div className="bg-gray-50 p-5 rounded-xl border border-dashed border-[#2AB9A4] text-gray-700 leading-relaxed whitespace-pre-wrap min-h-[120px]">
                        {data.message}
                    </div>
                </div>
            ) : (
                <div className="text-center py-10 text-gray-400">Loading details...</div>
            )}
        </Modal>
    );
};

export default SupportDetailsModal;