import { Button, Form, Input } from "antd";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useForgotPasswordMutation } from "../../redux/feature/auth/authApi";
import { handleResponse } from "../../utils/formatedResponse";

const ForgetPassword = () => {
    const navigate = useNavigate();
    const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

    const onFinish = async (values) => {
  
        await handleResponse(
            forgotPassword(values),
            "OTP sent to your email successfully!"
        ).then(() => {
     
            navigate("/auth/otp", { state: { email: values.email } });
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
                        <h1 className="text-3xl font-bold text-[#494949]">Forget Password?</h1>
                        <p className="text-gray-500 mt-2">Please enter your email to get verification code</p>
                    </div>

                    <Form.Item
                        label="Email Address"
                        name="email"
                        rules={[
                            { required: true, message: "Please input your email!" },
                            { type: 'email', message: 'Please enter a valid email!' }
                        ]}
                    >
                        <Input
                            placeholder="example@gmail.com"
                            className="h-12 border-[#E0E4EC] rounded-lg"
                        />
                    </Form.Item>

                    <Form.Item className="mt-8">
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={isLoading}
                            block
                            className="h-12 text-lg rounded-full bg-[#2AB9A4] border-none hover:!bg-[#239d8b]"
                        >
                            Continue
                        </Button>
                    </Form.Item>

                    <p className="text-center mt-4">
                        Back to <span onClick={() => navigate('/auth/login')} className="text-[#2AB9A4] cursor-pointer underline">Login</span>
                    </p>
                </Form>
            </div>
        </div>
    );
};

export default ForgetPassword;