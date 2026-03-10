import React from 'react';
import { Modal, Spin, Descriptions, Divider, Tag, Timeline } from 'antd';
import { useGetSingleOrderQuery } from '../../redux/feature/order/orderApi';

const OrderDetailsModal = ({ open, orderId, onClose }) => {
    const { data, isLoading } = useGetSingleOrderQuery(orderId, { skip: !orderId });
    const order = data?.data;

    return (
        <Modal
            title={<div className="text-lg font-bold border-b pb-2">Order & Transaction Details</div>}
            open={open}
            onCancel={onClose}
            footer={null}
            width={800}
            centered
        >
            {isLoading ? (
                <div className="py-20 flex justify-center"><Spin size="large" /></div>
            ) : order ? (
                <div className="py-4 max-h-[75vh] overflow-y-auto px-2">
                    {/* Basic Info */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-gray-400 m-0 uppercase text-xs font-bold">Tracking ID</p>
                            <p className="text-lg font-bold text-[#2AB9A4]">#{order.trackingId}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-gray-400 m-0 uppercase text-xs font-bold">Current Status</p>
                            <Tag color="blue" className="mt-1 uppercase">{order.status}</Tag>
                        </div>
                    </div>

                    <Descriptions title="User & Driver Information" bordered column={2}>
                        <Descriptions.Item label="Customer Name">{order.user?.fullName}</Descriptions.Item>
                        <Descriptions.Item label="Customer Contact">{order.user?.contact}</Descriptions.Item>
                        <Descriptions.Item label="Driver Name">{order.rider?.fullName || "Not Assigned"}</Descriptions.Item>
                        <Descriptions.Item label="Driver Contact">{order.rider?.contact || "N/A"}</Descriptions.Item>
                    </Descriptions>

                    <Divider orientation="left">Pickup Location</Divider>
                    <div className="p-3 bg-blue-50 rounded border border-blue-100">
                        <p className="m-0"><strong>Address:</strong> {order.pickupLocation?.formattedAddress}</p>
                        <p className="m-0 text-gray-500"><strong>House/Flat:</strong> {order.pickupLocation?.houseNo || "N/A"}</p>
                    </div>

                    <Divider orientation="left">Drop-off Details</Divider>
                    {order.dropOffs?.map((drop, idx) => (
                        <div key={idx} className="mb-4 p-4 border rounded-lg bg-gray-50">
                            <div className="flex justify-between items-start mb-2">
                                <Tag color="purple">Package {idx + 1}: {drop.packageName}</Tag>
                                <Tag color={drop.status === 'delivered' ? 'green' : 'orange'}>{drop.status}</Tag>
                            </div>
                            <p className="m-0 text-sm"><strong>Receiver:</strong> {drop.receiverName} ({drop.receiverPhone})</p>
                            <p className="m-0 text-sm"><strong>Address:</strong> {drop.receiverAddress?.formattedAddress}</p>
                            <div className="flex gap-4 mt-2 text-xs text-gray-500">
                                <span>Quantity: {drop.quantity}</span>
                                <span>Weight: {drop.weight}kg</span>
                            </div>
                        </div>
                    ))}

                    <Divider orientation="left">Financial Summary</Divider>
                    <div className="flex justify-between bg-[#2AB9A41a] p-4 rounded-lg border border-[#2AB9A422]">
                        <div>
                            <p className="m-0 text-gray-600">Total Delivery Charge</p>
                            <p className="text-xl font-bold">${order.paymentInfo?.deliveryCharge?.toFixed(2)}</p>
                        </div>
                        <div className="text-right">
                            <p className="m-0 text-gray-600">Rider Commission (30%)</p>
                            <p className="text-xl font-bold text-orange-600">${order.paymentInfo?.riderEarnings?.toFixed(2)}</p>
                        </div>
                    </div>

                    <Divider orientation="left">Status Timeline</Divider>
                    <Timeline
                        mode="left"
                        items={order.timeline?.map(t => ({
                            label: new Date(t.time).toLocaleString(),
                            children: (
                                <div>
                                    <p className="font-bold m-0 uppercase text-xs">{t.status}</p>
                                    <p className="text-gray-500 m-0">{t.message}</p>
                                </div>
                            ),
                            color: '#2AB9A4'
                        }))}
                    />
                </div>
            ) : (
                <div className="text-center py-10">Data not found</div>
            )}
        </Modal>
    );
};

export default OrderDetailsModal;