import { Avatar, Descriptions, Modal, Spin, Tag } from "antd";
import { useGetSingleUserQuery } from "../../redux/feature/management/managementApi";

export const UserDetailsModal = ({ visible, id, onClose }) => {

    const { data, isLoading } = useGetSingleUserQuery(id, { skip: !id });
    const user = data?.data;

    return (
        <Modal
            title="User Information"
            open={visible}
            onCancel={onClose}
            footer={null}
            width={600}
            centered
        >
            {isLoading ? (
                <div className="flex justify-center p-10"><Spin /></div>
            ) : user ? (
                <div className="py-4">
                    <div className="flex flex-col items-center mb-6">
                        <Avatar size={100} src={user.image} className="border-2 border-[#2AB9A4]" />
                        <h3 className="mt-3 text-xl font-bold">{user.fullName}</h3>
                        <Tag color={user.role === 'user' ? 'blue' : 'gold'}>{user.role.toUpperCase()}</Tag>
                    </div>

                    <Descriptions bordered column={1} size="small">
                        <Descriptions.Item label="Email">{user.email}</Descriptions.Item>
                        <Descriptions.Item label="Phone">{user.contact}</Descriptions.Item>
                        <Descriptions.Item label="Business ID">{user.businessId || "N/A"}</Descriptions.Item>
                        <Descriptions.Item label="Date of Birth">
                            {user.dob ? new Date(user.dob).toLocaleDateString() : "N/A"}
                        </Descriptions.Item>
                        <Descriptions.Item label="Location">{user.location}</Descriptions.Item>
                        <Descriptions.Item label="Verification status">
                            {user.isOtpVerified ? <Tag color="success">Verified</Tag> : <Tag color="error">Unverified</Tag>}
                        </Descriptions.Item>
                        <Descriptions.Item label="Account Status">
                            <span className={user.status === 'blocked' ? "text-red-500 font-bold" : "text-green-500"}>
                                {user.status.toUpperCase()}
                            </span>
                        </Descriptions.Item>
                        <Descriptions.Item label="Joined At">
                            {new Date(user.createdAt).toLocaleString()}
                        </Descriptions.Item>
                    </Descriptions>
                </div>
            ) : (
                <p className="text-center">No details found.</p>
            )}
        </Modal>
    );
};

