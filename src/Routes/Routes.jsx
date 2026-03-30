import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Pages/MainLayout/MainLayout";
import PrivetRoute from "./PrivetRoute"; 

import DeliveryDetails from "../Pages/DeliveryDetails/DeliveryDetails";
import Transaction from "../Pages/Transaction/Transaction";
import UserManagement from "../Pages/UserManagement/UserMangment";
import Drivers from "../Pages/Drivers/Drivers";
import Profile from "../Pages/Profile/Profile";
import FAQ from "../Pages/FAQ/FAQ";
import ProfileUpdatePage from "../Pages/ProfileUpdatePage/ProfileUpdatePage";
import TremsCondition from "../Pages/TremsCondition/TremsCondition";
import PrivacyPolicy from "../Pages/PrivacyPolicy/PrivacyPolicy";
import Notification from "../Pages/Notification/Notification";
import Login from "../Pages/Login/Login";
import ForgetPassword from "../Pages/ForgetPassword/ForgetPassword";
import Otp from "../Pages/Otp/Otp";
import UpdatePassword from "../Pages/UpdatePassword/UpdatePassword";
import App from "../App";
import SupportPage from "../Pages/Support/SupportPage";


export const router = createBrowserRouter([
    {
        path: '/',
        element: (
            <PrivetRoute>
                <MainLayout />
            </PrivetRoute>
        ),
        children: [
              {
                index: true, 
                element: <App />
            },
        
            { path: '/delivery-details', element: <DeliveryDetails /> },
            { path: '/transaction', element: <Transaction /> },
            { path: '/user-management', element: <UserManagement /> },
            { path: '/drivers', element: <Drivers /> },
            { path: '/profile-update-request', element: <ProfileUpdatePage /> },
            { path: '/profile', element: <Profile /> },
            { path: '/faq', element: <FAQ /> },
            { path: '/terms-condition', element: <TremsCondition /> },
            { path: '/privacy-policy', element: <PrivacyPolicy /> },
            { path: "/notification", element: <Notification /> },
            { path: '/support', element: <SupportPage /> },
        ],
    },
    {
        path: '/auth/login',
        element: <Login />
    },
    {
        path: '/auth/forget-password',
        element: <ForgetPassword />
    },
    {
        path: '/auth/otp',
        element: <Otp />
    },
    {
        path: '/auth/update-password',
        element: <UpdatePassword />
    }
]);