import { Avatar, Descriptions, Image, Modal, Spin } from "antd";
import { useGetSingleDriverQuery } from "../../redux/feature/management/managementApi";

export const DriverDetailsModal = ({ visible, id, onClose }) => {
    const { data, isLoading } = useGetSingleDriverQuery(id, { skip: !id });
    const driver = data?.data;

    return (
        <Modal 
            title="Driver Details & Verification" 
            open={visible} 
            onCancel={onClose} 
            footer={null} 
            width={700} 
            centered
        >
            {isLoading ? (
                <div className="flex justify-center p-10"><Spin /></div>
            ) : driver ? (
                <div className="max-h-[70vh] overflow-y-auto px-2">
                    <div className="flex flex-col items-center mb-6">
                        <Avatar size={100} src={driver.image} className="border-2 border-[#2AB9A4]" />
                        <h3 className="mt-3 text-xl font-bold">{driver.fullName}</h3>
                        <p className="text-gray-500">{driver.email}</p>
                    </div>

                    <Descriptions bordered column={2} size="small">
                        <Descriptions.Item label="Phone">{driver.contact}</Descriptions.Item>
                        <Descriptions.Item label="NID/Passport No">{driver.identificationNo}</Descriptions.Item>
                        <Descriptions.Item label="Vehicle Type">{driver.vehicleType}</Descriptions.Item>
                        <Descriptions.Item label="Vehicle Number">{driver.vehicleNumber}</Descriptions.Item>
                        <Descriptions.Item label="Location" span={2}>{driver.location}</Descriptions.Item>
                        <Descriptions.Item label="Gender">{driver.gender}</Descriptions.Item>
                        <Descriptions.Item label="DOB">{new Date(driver.dob).toLocaleDateString()}</Descriptions.Item>
                    </Descriptions>

                    <div className="mt-6 grid grid-cols-2 gap-4">
                        <div>
                            <p className="font-bold mb-2 text-gray-600">Driving License:</p>
                            <Image 
                                src={driver.drivingLicense} 
                                className="rounded-lg border object-cover h-40 w-full"
                                fallback="https://via.placeholder.com/300x200?text=No+Image"
                            />
                        </div>
                        <div>
                            <p className="font-bold mb-2 text-gray-600">Vehicle Image:</p>
                            <Image 
                                src={driver.vehicleImage} 
                                className="rounded-lg border object-cover h-40 w-full"
                                fallback="https://via.placeholder.com/300x200?text=No+Image"
                            />
                        </div>
                    </div>
                </div>
            ) : null}
        </Modal>
    );
};