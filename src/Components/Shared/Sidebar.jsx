import React, { useEffect, useRef, useState } from 'react'
import { FaRegUserCircle } from 'react-icons/fa'
import { FaArrowTrendUp } from 'react-icons/fa6'
import { IoIosArrowForward } from 'react-icons/io'
import { IoSettingsOutline } from 'react-icons/io5'
import { LiaCubeSolid, LiaUserCogSolid } from 'react-icons/lia'
import { MdOutlineDashboard } from 'react-icons/md'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import img from '../../assets/images/DentalDesh.png'
import { useDispatch, useSelector } from 'react-redux'
import { logout, selectCurrentToken } from '../../redux/feature/auth/authSlice'

const Sidebar = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const contentRefs = useRef([]);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = useSelector(selectCurrentToken);


  const links = [
    {
      path: '/',
      label: 'Dashboard',
      icon: <MdOutlineDashboard size={25} />,
      sub_menu: false
    },
    {
      path: '/delivery-details',
      label: 'Delivery Details',
      icon: <LiaCubeSolid size={25} />,
      sub_menu: false
    },
    {
      path: '/transaction',
      label: 'Transaction',
      icon: <FaArrowTrendUp size={25} />,
      sub_menu: false
    },
    {
      path: '/user-management',
      label: 'User Management',
      icon: <FaRegUserCircle size={25} />,
      sub_menu: false
    },
    {
      path: '/profile-update-request',
      label: 'Rider Approvals',
      icon: <LiaUserCogSolid size={25} />, 
      sub_menu: false
    },
    {
      path: '/drivers',
      label: 'Drivers',
      icon: <LiaUserCogSolid size={25} />,
      sub_menu: false
    },

    {
      path: '#',
      label: 'Setting',
      icon: <IoSettingsOutline size={25} />,
      sub_menu: [
        {
          path: '/profile',
          label: 'Profile',
          icon: <></>,
        },
        {
          path: '/faq',
          label: 'FAQ',
          icon: <></>,
        },
        {
          path: '/terms-condition',
          label: 'Terms & Condition',
          icon: <></>,
        },
        {
          path: '/privacy-policy',
          label: 'Privacy Policy',
          icon: <></>,
        },
        {
  path: '/support',
  label: 'Support Tickets',
  icon: <MdOutlineDashboard size={25} />, 
  sub_menu: false
},


      ]
    },
  ]

  const toggleAccordion = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const handleAuthClick = () => {
    if (token) {
      dispatch(logout());
      navigate('/auth/login');
    } else {
      navigate('/auth/login');
    }
  };


  useEffect(() => {
    if (openIndex !== null && contentRefs.current[openIndex]) {
      contentRefs.current[openIndex].style.maxHeight = `${contentRefs.current[openIndex].scrollHeight}px`;
    }
    contentRefs.current.forEach((ref, index) => {
      if (ref && index !== openIndex) {
        ref.style.maxHeight = '0px';
      }
    });
  }, [openIndex]);


  return (
    <div id='sidebar' className='flex flex-col gap-5  mt-[30px]'>
      <img src={img} className='w-[150px] mb-[40px] mx-auto' alt="Logo" />
    {
      links?.map((item, index) => {
        const isActive = item.path === pathname;
        const isSubMenuActive = item.sub_menu && item.sub_menu.some(subItem => subItem.path === pathname);
        if (item?.sub_menu) {
          return (
            <div key={index} >
              {isSubMenuActive ? <div className='absolute left-0  bg-black h-[45px] w-2  ' style={{
                borderRadius: "0 8px 8px 0",
              }}> 
              </div>: null}
              <div onClick={() => toggleAccordion(index)}
                className={`cursor-pointer flex justify-start ml-8  mr-3 gap-2 items-center text-[var(--primary-color)] ${isSubMenuActive ? "bg-black text-white "  : "bg-white"} py-[12px] px-2  rounded-tr-md    text-[16px] mb-[1px]`}
              >
                {item?.icon}
                {item?.label}
                <IoIosArrowForward size={16} />

              </div>

              <div
                ref={(el) => (contentRefs.current[index] = el)}
                className='accordion-content ml-8 mr-3 overflow-hidden transition-max-height duration-300 ease-in-out cursor-pointer'
              >
                {
                  item?.sub_menu?.map((sub_item, subIndex) => {
                    const isSubItemActive = sub_item.path === pathname;
                    return (
                      <NavLink
                        to={sub_item?.path}
                        key={subIndex}
                        className={`flex justify-start items-center  ${isSubItemActive ? "bg-[#2A2A2A] text-white" : "bg-white text-[var(--primary-color)]  "}  px-2  w-full py-2 mb-[1px] cursor-pointer `}
                      >
                        {sub_item?.icon}
                        {sub_item?.label}
                      </NavLink>
                    );
                  })
                }
              </div>


            </div>
          )
        } else {
          return (
            <div key={index} >
              {
                isActive ?  <div className='absolute left-0   bg-[#2A2A2A]  h-[48px] w-[6px]  ' style={{
                  borderRadius: "0 8px 8px 0",
                }}>
                </div> : null
              }
             
              <NavLink
                className={`cursor-pointer flex justify-start ml-8  mr-3 gap-2 items-center  ${isActive ? "bg-[#2A2A2A] text-white " : "bg-white text-[var(--primary-color)] "}  py-[12px] px-2  rounded-tr-md rounded-br-md font-medium text-[16px]`}
                to={item?.path}
              >
                {item?.icon}
                {item?.label}
              </NavLink>
            </div>
          )
        }
      })
    }
    
    <button
      onClick={handleAuthClick}
      className={`cursor-pointer flex justify-start ml-8 mr-3 gap-2 items-center py-[12px] px-2 rounded-tr-md rounded-br-md font-medium text-[16px] ${
        token 
          ? 'bg-red-400 text-white hover:bg-red-500' 
          : 'bg-[#2A2A2A] text-white hover:bg-[#444444]'
      } transition-colors`}
    >
      <FaRegUserCircle size={25} />
      {token ? 'Logout' : 'Login'}
    </button>

  </div >
  )
}

export default Sidebar