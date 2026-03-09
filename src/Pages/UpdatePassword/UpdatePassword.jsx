import { Button, Form, Input } from "antd";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useResetPasswordMutation } from "../../redux/feature/auth/authApi";
import { handleResponse } from "../../utils/formatedResponse";
import { toast } from "react-toastify";

const UpdatePassword = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    // API Mutation
    const [resetPassword, { isLoading }] = useResetPasswordMutation();

    const onFinish = async (values) => {

        if (!email) {
            toast("Email session expired. Please start over.");
            return navigate("/auth/forget-password");
        }

        const payload = {
            email: email,
            newPassword: values.password 
        };

        await handleResponse(
            resetPassword(payload),
            "Password reset successfully! Please login with your new password."
        ).then(() => {
      
            navigate("/auth/login");
        });
    };

    return (
        <div className="flex justify-center items-center h-screen bg-[#2AB9A4]">
            <div className="bg-white p-12 rounded-xl shadow-lg w-full max-w-[630px]">
                <Form
                    layout="vertical"
                    onFinish={onFinish}
                >
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold text-[#38393E]">Set a new password</h1>
                        <p className="text-gray-500 mt-2 max-w-[300px] mx-auto">
                            Create a new password. Ensure it differs from previous ones for security.
                        </p>
                    </div>

                    {/* New Password */}
                    <Form.Item
                        label="New Password"
                        name="password"
                        rules={[
                            { required: true, message: "Please input your new password!" },
                            { min: 8, message: "Password must be at least 8 characters!" }
                        ]}
                    >
                        <Input.Password
                            placeholder="Enter New password"
                            className="h-12 border-[#E0E4EC] rounded-lg"
                        />
                    </Form.Item>

                    {/* Confirm Password */}
                    <Form.Item
                        label="Confirm Password"
                        name="confirmPassword"
                        dependencies={['password']} 
                        rules={[
                            { required: true, message: "Please confirm your password!" },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('password') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('The two passwords do not match!'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password
                            placeholder="Confirm your password"
                            className="h-12 border-[#E0E4EC] rounded-lg"
                        />
                    </Form.Item>

                    <Form.Item className="mt-10">
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={isLoading}
                            block
                            className="h-12 text-lg rounded-full bg-[#2AB9A4] border-none hover:!bg-[#239d8b]"
                        >
                            Reset Password
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
};

export default UpdatePassword;