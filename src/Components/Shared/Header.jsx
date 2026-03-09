import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Badge, Spin } from 'antd';
import { IoIosNotificationsOutline } from "react-icons/io";
import { useGetAdminProfileQuery } from '../../redux/feature/auth/authApi';
import { useGetNotificationsQuery } from '../../redux/feature/notification/notificationApi';

const Header = () => {
    const navigate = useNavigate();

    const { data: profileData, isLoading: isProfileLoading } = useGetAdminProfileQuery();
    
 
    const { data: notificationData } = useGetNotificationsQuery();

    const user = profileData?.data;
    
 
    const unreadCount = notificationData?.data?.result?.filter(n => !n.isRead).length || 0;


    const profileImg = user?.image 
        ? user.image.startsWith('http') ? user.image : `http://10.10.20.34:5000/${user.image}`
        : "https://cdn-icons-png.flaticon.com/512/149/149071.png"; 

    return (
        <div className='w-full py-4 bg-[var(--primary-color)] flex justify-end items-center gap-4 px-8 sticky top-0 z-50 shadow-md'>
            
      
            <div>
                <Link 
                    to="/notification" 
                    style={{ boxShadow: "0px 0px 10px 2px rgba(0,0,0,0.15)" }} 
                    className='bg-[#F2F2F2] h-10 flex items-center justify-center w-10 rounded-full transition-transform hover:scale-105'
                >
                    <Badge count={unreadCount} size="small" offset={[2, 2]}>
                        <IoIosNotificationsOutline className='text-[var(--primary-color)]' size={25} />
                    </Badge>
                </Link>
            </div>


            <div 
                onClick={() => navigate('/profile')} 
                className='flex justify-end items-center gap-3 p-[2px] px-3 rounded-full cursor-pointer hover:bg-[#ffffff22] transition-all'
            >
                {isProfileLoading ? (
                    <Spin size="small" />
                ) : (
                    <>
                        <div className="text-right hidden sm:block">
                            <p className='font-bold text-white text-[15px] m-0 leading-tight'>
                                {user?.fullName || "Admin User"}
                            </p>
                            <p className='text-white text-[12px] m-0 opacity-80 uppercase tracking-tighter'>
                                {user?.role || "Super Admin"}
                            </p>
                        </div>
                        
                        <div className="relative h-10 w-10">
                            <img 
                                className='h-full w-full rounded-full object-cover border-2 border-white' 
                                src={profileImg} 
                                alt="profile" 
                                onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/149/149071.png" }}
                            />
                   
                            <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-[var(--primary-color)] rounded-full"></div>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default Header;