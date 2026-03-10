
import { Modal, Spin, Descriptions, Divider, Tag, Avatar, Card, Empty } from 'antd';

import { UserOutlined, EnvironmentOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useGetSingleQuoteQuery } from '../../redux/feature/deliveryQuote/deliveryQuote.api';

const QuoteDetailsModal = ({ open, quoteId, onClose }) => {
    const { data, isLoading } = useGetSingleQuoteQuery(quoteId, { skip: !quoteId });
    const quote = data?.data;

    return (
        <Modal
            title={<div className="font-bold text-gray-700">Delivery Request Information</div>}
            open={open}
            onCancel={onClose}
            footer={null}
            width={750}
            centered
        >
            {isLoading ? (
                <div className="py-20 flex justify-center"><Spin size="large" /></div>
            ) : quote ? (
                <div className="py-2 max-h-[75vh] overflow-y-auto px-1">
                    
           
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl mb-6 border border-dashed border-[#2AB9A4]">
                        <Avatar size={64} src={quote.user?.image} icon={<UserOutlined />} className="border-2 border-white shadow" />
                        <div>
                            <p className="m-0 font-bold text-lg text-gray-800">{quote.user?.fullName}</p>
                            <p className="m-0 text-gray-500">{quote.user?.email}</p>
                            <p className="m-0 text-[#2AB9A4] font-medium">{quote.user?.contact}</p>
                        </div>
                        <div className="ml-auto text-right">
                            <Tag color="orange" className="m-0 uppercase font-black">{quote.status}</Tag>
                            <p className="m-0 mt-1 text-xs text-gray-400">ID: #{quote.trackingId}</p>
                        </div>
                    </div>

                    <Descriptions bordered column={1} size="small" labelStyle={{ fontWeight: 'bold', width: '150px' }}>
                        <Descriptions.Item label={<span><EnvironmentOutlined className="text-red-500 mr-1"/> Pickup Point</span>}>
                            <div>
                                <p className="m-0 font-bold">{quote.pickupLocation?.formattedAddress}</p>
                                <p className="m-0 text-gray-400 text-xs">House/Flat: {quote.pickupLocation?.houseNo || "N/A"}</p>
                            </div>
                        </Descriptions.Item>
                    </Descriptions>

                    <Divider orientation="left" className="text-[#2AB9A4]">Drop-off Locations & Items</Divider>
                    
                    {quote.dropOffs?.map((item, index) => (
                        <Card key={index} className="mb-4 border-gray-100 shadow-sm" size="small">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <h4 className="text-blue-600 mb-2 font-bold uppercase text-xs">Destination {index + 1}</h4>
                                    <p className="m-0 font-semibold text-gray-800">{item.receiverAddress?.formattedAddress}</p>
                                    <p className="m-0 text-gray-500 text-xs">Receiver: {item.receiverName} | {item.receiverPhone}</p>
                                </div>
                                <div className="text-right bg-blue-50 p-2 rounded border border-blue-100">
                                    <p className="m-0 text-[10px] text-gray-400 uppercase font-bold">Package Info</p>
                                    <p className="m-0 text-sm font-black text-blue-800">
                                        <ShoppingOutlined /> {item.packageName} 
                                    </p>
                                    <p className="m-0 text-[10px] text-gray-500">Qty: {item.quantity} | Weight: {item.weight}kg</p>
                                </div>
                            </div>
                        </Card>
                    ))}

               <div className="mt-6 flex justify-between items-center bg-[#2AB9A4] p-5 rounded-xl text-white shadow-lg">
    <div>
        <span className="text-xs opacity-90 block uppercase font-bold tracking-wider">
            Estimated Delivery Charge
        </span>
        <span className="text-4xl font-black">${quote.paymentInfo?.deliveryCharge}</span>
    </div>
    <div className="text-right">

        <div className="bg-white px-4 py-2 rounded-full shadow-sm">
            <span className="text-[#2AB9A4] font-bold text-xs uppercase tracking-wide">
                Ready for Pickup
            </span>
        </div>
    </div>
</div>
                </div>
            ) : <Empty />}
        </Modal>
    );
};

export default QuoteDetailsModal;