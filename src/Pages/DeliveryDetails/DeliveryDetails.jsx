import React, { useState } from 'react';
import { Badge, Card, Col, Row, Spin,  Empty, Button } from 'antd';
import { useGetAllQuotesQuery } from '../../redux/feature/deliveryQuote/deliveryQuote.api';
import QuoteDetailsModal from '../../Components/Modal/QuoteDetailsModal';


const DeliveryDetails = () => {
    const { data, isLoading } = useGetAllQuotesQuery({ status: 'pending' });
    const quotes = data?.data?.result || [];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    const handleOpenModal = (id) => {
        setSelectedId(id);
        setIsModalOpen(true);
    };

    if (isLoading) return <div className="flex justify-center p-20"><Spin size="large" /></div>;

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-[#2AB9A4] pl-3">
                Incoming Delivery Requests
            </h2>

            {quotes.length === 0 ? <Empty description="No pending requests found" /> : (
                <Row gutter={[20, 20]}>
                    {quotes.map((item) => (
                        <Col xs={24} sm={12} lg={8} key={item._id}>
                            <Badge.Ribbon text={item.status} color="orange">
                                <Card 
                                    hoverable
                                    onClick={() => handleOpenModal(item._id)}
                                    className="shadow-sm border-none"
                                    title={<span className="text-[#2AB9A4]">ID: #{item.trackingId}</span>}
                                >
                                    <div className="mb-3">
                                        <p className="text-[10px] text-gray-400 m-0 uppercase font-bold">Pickup</p>
                                        <p className="text-sm font-medium line-clamp-1">{item.pickupLocation?.formattedAddress}</p>
                                    </div>
                                    <div className="mb-4">
                                        <p className="text-[10px] text-gray-400 m-0 uppercase font-bold">Drop-offs</p>
                                        <p className="text-sm font-medium">{item.dropOffs?.length} Point(s)</p>
                                    </div>
                                    <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                                        <div>
                                            <p className="text-[10px] text-gray-400 m-0">Est. Charge</p>
                                            <p className="text-lg font-bold m-0 text-gray-700">${item.paymentInfo?.deliveryCharge}</p>
                                        </div>
                                        <Button size="small" type="primary" className="bg-[#2AB9A4] border-none rounded-full">View Details</Button>
                                    </div>
                                </Card>
                            </Badge.Ribbon>
                        </Col>
                    ))}
                </Row>
            )}

            <QuoteDetailsModal 
                open={isModalOpen} 
                quoteId={selectedId} 
                onClose={() => { setIsModalOpen(false); setSelectedId(null); }} 
            />
        </div>
    );
};

export default DeliveryDetails;