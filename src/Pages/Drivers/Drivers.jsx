import { Modal, Table } from 'antd'
import React, { useState } from 'react'
import { CiSearch } from 'react-icons/ci'
import { FaArrowLeft } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import img1 from '../../assets/images/user1.png'
import img2 from '../../assets/images/user2.png'
import { MdBlock } from 'react-icons/md'
import { IoEyeOutline } from 'react-icons/io5'
import img3 from '../../assets/images/driving.png'
import img4 from '../../assets/images/vichel.png'
const Drivers = () => {
  const [isModalOpen , setIsModalOpen]= useState(false)
  const [requestUser, setRequestuser] = useState({})  

  const handleShowRequestUserDelails = (data) => {
    setIsModalOpen(true)
    setRequestuser(data)
}
  const columns = [
    {
      title: "SL no",
      dataIndex: "key",
      key: "key",
    },
    {
      title: "Driver's Name",
      dataIndex: "name",
      key: "name",
      render: (_, record) => {
        return (
          <div className="flex items-center gap-2">
            <img
              src={record?.img}
              className="w-[40px] h-[40px] rounded-[8px]"
              alt=""
            />
            <p className="font-medium">{record?.name}</p>
          </div>
        );
      },
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Contact Number",
      dataIndex: "contactNumber",
      key: "contactNumber",
    },
    {
      title: "NID/Passport No",
      dataIndex: "nid",
      key: "nid",
    },
    {
      title: "Vehicle Type",
      dataIndex: "vehicleType",
      key: "vehicleType",
    },
    {
      title: "Vehicle Number",
      dataIndex: "vehicleNumber",
      key: "vehicleNumber",
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      render: (_, record) => (
        <div className="flex gap-2">
          <button onClick={() => handleShowRequestUserDelails(record)} className="bg-[var(--primary-color)] text-white p-2 rounded">
            <IoEyeOutline size={20} />
          </button>
          <button className="bg-red-500 text-white p-2 rounded">
            <MdBlock size={20} />
          </button>
        </div>
      ),
    },
  ];



  const dataSource = [
    {
      key: "#12333",
      name: "Kathryn Murp",
      img: img1,
      email: "bockely@att.com",
      contactNumber: "(201) 555-0124",
      nid: "759175632578",
      vehicleType: "Car",
      vehicleNumber: "KH01 AE2342",
      drivingImg : img3,
      vehicleImg : img4
    },
    {
      key: "#12334",
      name: "Devon Lane",
      img: img2,
      email: "csilvers@rizon.com",
      contactNumber: "(219) 555-0114",
      nid: "759175632578",
      vehicleType: "Bike",
      vehicleNumber: "KH01 AE2342",
      drivingImg : img3,
      vehicleImg : img4
    },
    {
      key: "#12335",
      name: "Foysal Rahman",
      img: img1,
      email: "qamaho@gmail.com",
      contactNumber: "(316) 555-0116",
      nid: "759175632578",
      vehicleType: "Pickup",
      vehicleNumber: "KH01 AE2342",
      drivingImg : img3,
      vehicleImg : img4
    },
    {
      key: "#12336",
      name: "Hari Danang",
      img: img1,
      email: "xterris@gmail.com",
      contactNumber: "(907) 555-0101",
      nid: "759175632578",
      vehicleType: "Car",
      vehicleNumber: "KH01 AE2342",
      drivingImg : img3,
      vehicleImg : img4
    },
    {
      key: "#12337",
      name: "Floyd Miles",
      img: img2,
      email: "xterris@gmail.com",
      contactNumber: "(505) 555-0125",
      nid: "759175632578",
      vehicleType: "Bike",
      vehicleNumber: "KH01 AE2342",
      drivingImg : img3,
      vehicleImg : img4
    },

  ];

  console.log(requestUser);


  return (
    <div className='p-5 bg-white rounded-md'>

      <div className="flex justify-between item-center ">
        <div className="flex items-center gap-2">
          <Link to={-1}><FaArrowLeft size={18} className='text-[var(--primary-color)] ' /></Link>
          <span className='font-semibold text-[20px]'>Driver</span></div>
        <div>
          <div className="relative">
            <input
              type="text"
              placeholder="Search here..."
              className="w-full pl-10 pr-4 py-1 rounded-md border border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-1 "
            />
            <span className="absolute left-3 top-2.5 text-gray-400">

              <CiSearch />
            </span>
          </div>
        </div>
      </div>

      {/* User Management table */}
      <div className='mt-5'>
        <Table dataSource={dataSource} columns={columns} className="custom-pagination" pagination={{
          pageSize: 5,
          showTotal: (total, range) => `Showing ${range[0]}-${range[1]} out of ${total}`,
          locale: {
            items_per_page: '',
            prev_page: 'Previous',
            next_page: 'Next',
          },
        }} />
      </div>

      <Modal open={isModalOpen} centered footer={false} onCancel={() => setIsModalOpen(false)}>
        <div className='flex flex-col items-center justify-center '>
          <img src={requestUser.img} className='w-[80px] h-[80px] rounded-full' alt="" />
          <p className='mt-5 font-semibold text-2xl'>{requestUser?.name}</p>
          <p>{requestUser?.email}</p>
          <div className='w-full'>
            <div className='flex justify-between items-center'>
              <p className='font-semibold mt-5'>Phone Number:</p>
              <p>{requestUser?.contactNumber}</p>
            </div>
            <div className='flex justify-between items-center'>
              <p className='font-semibold mt-5'>National ID/ Passport No:</p>
              <p>{requestUser?.nid}</p>
            </div>
            <div className='flex justify-between items-center'>
              <p className='font-semibold mt-5'>Vehicle Type:</p>
              <p>{requestUser?.vehicleType}</p>
            </div>
            <div className='flex justify-between items-center'>
              <p className='font-semibold mt-5'>Vehicle Number:</p>
              <p>{requestUser?.vehicleNumber}</p>
            </div>
            <div className='flex justify-between items-center'>
              <p className='font-semibold mt-5'>Location:</p>
              <p>{requestUser?.location}</p>
            </div>
            <div className=''>
              <p className='font-semibold mt-5'>Driving License:</p>
              <img src={requestUser?.drivingImg} className='mx-auto mt-5' alt="" />
            </div>
            <div className=''>
              <p className='font-semibold mt-5'>Vehicle Photo:</p>
              <img src={requestUser?.vehicleImg} className='mx-auto mt-5' alt="" />
            </div>
          </div>
        </div>

      </Modal>



    </div>
  )
}

export default Drivers