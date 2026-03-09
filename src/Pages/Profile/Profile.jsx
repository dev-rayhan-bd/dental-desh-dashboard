import React, { useState, useEffect } from "react";
import { Button, Form, Input, Spin } from "antd";
import { IoCameraOutline } from "react-icons/io5";
import { 
    useGetAdminProfileQuery, 
    useUpdateAdminProfileMutation, 
    useChangePasswordMutation 
} from "../../redux/feature/auth/authApi";
import { handleResponse } from "../../utils/formatedResponse";

const Profile = () => {
    const [form] = Form.useForm();
    const [passwordForm] = Form.useForm();
    const [tab, setTab] = useState(new URLSearchParams(window.location.search).get('tab') || "Profile");
    const [imageFile, setImageFile] = useState(null); 
    const [imagePreview, setImagePreview] = useState(null); 


    const { data: profileData, isLoading: isProfileLoading } = useGetAdminProfileQuery();
    const [updateProfile, { isLoading: isUpdating }] = useUpdateAdminProfileMutation();
    const [changePassword, { isLoading: isChanging }] = useChangePasswordMutation();

    const user = profileData?.data;

const avatar ="https://cdn-icons-png.flaticon.com/512/149/149071.png"
  useEffect(() => {
    if (user) {
        form.setFieldsValue({
            fullName: user.fullName,
            email: user.email,
            mobileNumber: user.contact,
            address: user.location,
        });

    }
}, [user, form]);

    const handleTabChange = (newTab) => {
        setTab(newTab);
        const params = new URLSearchParams(window.location.search);
        params.set('tab', newTab);
        window.history.pushState(null, "", `?${params.toString()}`);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file)); 
        }
    };


    const onEditProfile = async (values) => {
        const formData = new FormData();
        

        const bodyData = {
            fullName: values.fullName,
            contact: values.mobileNumber,
            location: values.address
        };

        formData.append("body", JSON.stringify(bodyData));
        if (imageFile) {
            formData.append("image", imageFile);
        }

        await handleResponse(updateProfile(formData), "Profile updated successfully!");
    };


    const onFinishPassword = async (values) => {
        const payload = {
            oldPassword: values.current_password,
            newPassword: values.new_password
        };

        await handleResponse(changePassword(payload), "Password updated successfully!")
            .then(() => passwordForm.resetFields());
    };

    if (isProfileLoading) return <div className="flex justify-center p-20"><Spin size="large" /></div>;

    return (
        <div className="bg-[#FEFEFE] rounded-md p-8">

            <div className='flex items-center justify-center flex-col gap-4 mb-10'>
                <div className='relative w-[140px] h-[140px]'>
                    <input type="file" onChange={handleImageChange} id='img' className="hidden" accept="image/*" />
                    <img
                        className="w-full h-full rounded-full object-cover border-4 border-[#2AB9A41a]"
              src={imagePreview || user?.image || avatar} 
                        alt="profile"
                    />
                    {tab === "Profile" && (
                        <label
                            htmlFor="img"
                            className='absolute bottom-2 right-2 bg-[var(--primary-color)] rounded-full w-8 h-8 flex items-center justify-center cursor-pointer shadow-md'
                        >
                            <IoCameraOutline className="text-white text-lg" />
                        </label>
                    )}
                </div>
                <div className='text-center'>
                    <p className='text-[#575757] text-[24px] font-semibold m-0'>{user?.fullName || "Mr. Admin"}</p>
                    <p className='text-gray-400 m-0'>{user?.role?.toUpperCase()}</p>
                </div>
            </div>

            <div className="flex items-center justify-center gap-8 mb-10 border-b">
                <p
                    onClick={() => handleTabChange("Profile")}
                    className={`pb-2 cursor-pointer text-[16px] transition-all ${tab === "Profile" ? "border-b-2 border-[var(--primary-color)] font-semibold text-[var(--primary-color)]" : "text-gray-500"}`}
                >
                    Edit Profile
                </p>
                <p
                    onClick={() => handleTabChange("Change Password")}
                    className={`pb-2 cursor-pointer text-[16px] transition-all ${tab === "Change Password" ? "border-b-2 border-[var(--primary-color)] font-semibold text-[var(--primary-color)]" : "text-gray-500"}`}
                >
                    Change Password
                </p>
            </div>

      
            <div className="max-w-[500px] mx-auto">
                {tab === "Profile" ? (
                    <Form form={form} onFinish={onEditProfile} layout="vertical">
                        <Form.Item name="fullName" label="User Name">
                            <Input className="h-11 rounded-md" />
                        </Form.Item>
                        <Form.Item name="email" label="Email">
                            <Input className="h-11 rounded-md" disabled title="Email cannot be changed" />
                        </Form.Item>
                        <Form.Item name="mobileNumber" label="Contact No">
                            <Input className="h-11 rounded-md" />
                        </Form.Item>
                        <Form.Item name="address" label="Address">
                            <Input className="h-11 rounded-md" />
                        </Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={isUpdating}
                            block
                            className="h-12 bg-[#2AB9A4] rounded-full mt-4 text-lg border-none"
                        >
                            Save Changes
                        </Button>
                    </Form>
                ) : (
                    <Form form={passwordForm} onFinish={onFinishPassword} layout="vertical">
                        <Form.Item
                            name="current_password"
                            label="Current Password"
                            rules={[{ required: true, message: "Required!" }]}
                        >
                            <Input.Password className="h-11 rounded-md" placeholder="***************" />
                        </Form.Item>
                        <Form.Item
                            name="new_password"
                            label="New Password"
                            rules={[{ required: true, min: 8, message: "Min 8 characters required!" }]}
                        >
                            <Input.Password className="h-11 rounded-md" placeholder="***************" />
                        </Form.Item>
                        <Form.Item
                            name="confirm_password"
                            label="Confirm Password"
                            dependencies={['new_password']}
                            rules={[
                                { required: true, message: "Required!" },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('new_password') === value) return Promise.resolve();
                                        return Promise.reject(new Error('Passwords do not match!'));
                                    },
                                }),
                            ]}
                        >
                            <Input.Password className="h-11 rounded-md" placeholder="***************" />
                        </Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={isChanging}
                            block
                            className="h-12 bg-[#2AB9A4] rounded-full mt-4 text-lg border-none"
                        >
                            Update Password
                        </Button>
                    </Form>
                )}
            </div>
        </div>
    );
};

export default Profile;