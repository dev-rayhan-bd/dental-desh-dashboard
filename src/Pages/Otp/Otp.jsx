import React, { useState } from "react";
import OtpInput from 'react-otp-input';
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "antd";
import { useVerifyOtpMutation, useForgotPasswordMutation } from "../../redux/feature/auth/authApi";
import { handleResponse } from "../../utils/formatedResponse";

const Otp = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email || ""; 
    
    const [otp, setOtp] = useState("");
    
    // Mutations
    const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();
    const [resendOtp, { isLoading: isResending }] = useForgotPasswordMutation();

    const handleVerifyOtp = async () => {
        if (otp.length < 6) return;
        
        const payload = { email, otp };
        
        await handleResponse(
            verifyOtp(payload),
            "OTP Verified Successfully!"
        ).then(() => {
            navigate("/auth/update-password", { state: { email } });
        });
    };

    const handleResendCode = async () => {
        await handleResponse(
            resendOtp({ email }),
            "A new OTP has been sent to your email."
        );
    };

    return (
        <div className="flex justify-center items-center h-screen bg-[#2AB9A4]">
            <div className="bg-white p-12 rounded-xl shadow-lg w-full max-w-[630px]">
                <h1 className="text-3xl font-bold text-[#6A6D7C] text-center mb-4">Check your email</h1>
                <p className="text-center text-gray-400 max-w-[400px] mx-auto mb-8">
                    We sent a reset link to <span className="text-gray-700 font-medium">{email || "your email"}</span>. 
                    Enter the 6-digit code mentioned in the email.
                </p>

                <div className="flex justify-center mb-8">
                    <OtpInput
                        value={otp}
                        onChange={setOtp}
                        numInputs={6}
                        renderSeparator={<span className="mx-2"></span>}
                        renderInput={(props) => <input {...props} />}
                        inputStyle={{
                            height: "55px",
                            width: "55px",
                            borderRadius: "8px",
                            fontSize: "20px",
                            border: "1px solid #A9A9A9",
                            color: "#2B2A2A",
                            outline: "none"
                        }}
                    />
                </div>

                <Button
                    onClick={handleVerifyOtp}
                    loading={isVerifying}
                    disabled={otp.length < 6}
                    block
                    className="h-[52px] text-lg rounded-full bg-[#2AB9A4] text-white  border-none hover:bg-[#239d8b]"
                >
                    Verify OTP
                </Button>

                <div className="text-center mt-6">
                    <p className="text-gray-500">
                        Didn’t receive the code? {" "}
                        <button 
                            onClick={handleResendCode} 
                            disabled={isResending}
                            className="text-[#2AB9A4] underline font-medium disabled:text-gray-300"
                        >
                            {isResending ? "Sending..." : "Resend"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Otp;