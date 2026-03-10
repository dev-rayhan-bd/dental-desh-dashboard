import { Form, Input, Modal, Button, Popconfirm, Spin, Empty } from 'antd';
import React, { useState } from 'react';
import { GoPlus } from 'react-icons/go';
import { IoArrowBackSharp, IoTrashOutline } from 'react-icons/io5';
import { CiEdit } from 'react-icons/ci';
import { useNavigate } from 'react-router-dom';
import { 
    useGetAllFaqsQuery, 
    useCreateFaqMutation, 
    useUpdateFaqMutation, 
    useDeleteFaqMutation 
} from '../../redux/feature/faq/faqApi';
import { handleResponse } from '../../utils/formatedResponse';

const { TextArea } = Input;

const FAQ = () => {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedFaq, setSelectedFaq] = useState(null); 

    // API Hooks
    const { data, isLoading } = useGetAllFaqsQuery();
    const [createFaq, { isLoading: isCreating }] = useCreateFaqMutation();
    const [updateFaq, { isLoading: isUpdating }] = useUpdateFaqMutation();
    const [deleteFaq] = useDeleteFaqMutation();

    const faqs = data?.data?.result || [];

    //  (Add Mode)
    const handleAddClick = () => {
        setSelectedFaq(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    //  (Edit Mode)
    const handleEditClick = (item) => {
        setSelectedFaq(item);
        form.setFieldsValue({
            Ques: item.Ques,
            Answere: item.Answere
        });
        setIsModalOpen(true);
    };

    // (Create/Update)
    const onFinish = async (values) => {
        if (selectedFaq) {
      
            await handleResponse(
                updateFaq({ id: selectedFaq._id, data: values }),
                "FAQ updated successfully"
            ).then(() => setIsModalOpen(false));
        } else {
      
            await handleResponse(
                createFaq(values),
                "FAQ created successfully"
            ).then(() => {
                setIsModalOpen(false);
                form.resetFields();
            });
        }
    };

    const handleDelete = async (id) => {
        await handleResponse(deleteFaq(id), "FAQ deleted successfully");
    };

    if (isLoading) return <div className="flex justify-center p-20"><Spin size="large" /></div>;

    return (
        <div className='bg-white rounded-md p-6 min-h-[80vh]'>
            <div className='flex items-center gap-2 mb-6'>
                <IoArrowBackSharp 
                    onClick={() => navigate(-1)} 
                    className='text-[var(--primary-color)] cursor-pointer' 
                    size={24} 
                /> 
                <p className='font-bold text-xl m-0'>FAQ Management</p>
            </div>

      
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {faqs.length === 0 ? <div className="col-span-2"><Empty /></div> : (
                    faqs.map((item, i) => (
                        <div key={item._id} className='p-5 border rounded-xl relative hover:shadow-md transition-all'>
                            <div className="flex justify-between items-start mb-3">
                                <span className='text-xs font-bold text-gray-400 uppercase tracking-widest'>Question {i + 1}</span>
                                <div className="flex gap-2">
                                    <CiEdit 
                                        onClick={() => handleEditClick(item)} 
                                        className="text-blue-500 cursor-pointer hover:scale-110" 
                                        size={20} 
                                    />
                                    <Popconfirm title="Delete this FAQ?" onConfirm={() => handleDelete(item._id)}>
                                        <IoTrashOutline className="text-red-500 cursor-pointer hover:scale-110" size={20} />
                                    </Popconfirm>
                                </div>
                            </div>
                            <p className='bg-[#F2F2F2] p-3 rounded-lg font-semibold text-gray-700 mb-4'>{item.Ques}</p>
                            <p className='text-xs text-gray-400 uppercase font-bold mb-2'>Answer</p>
                            <p className='bg-[#F2F2F21a] border border-gray-100 p-3 rounded-lg text-gray-500 leading-relaxed'>{item.Answere}</p>
                        </div>
                    ))
                )}
            </div>

        
            <div className='flex items-center justify-center mt-12'>
                <button 
                    onClick={handleAddClick} 
                    className='flex items-center gap-2 bg-[var(--primary-color)] text-white px-8 py-3 rounded-full shadow-lg hover:opacity-90 transition-all'
                >
                    <GoPlus size={22} />
                    <span className="font-bold">Add New FAQ</span>
                </button>
            </div>

            <Modal 
                title={<p className="text-center font-bold text-lg">{selectedFaq ? "Edit FAQ" : "Add FAQ"}</p>}
                centered 
                open={isModalOpen} 
                onCancel={() => setIsModalOpen(false)}
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={onFinish} className="mt-4">
                    <Form.Item 
                        name="Ques" 
                        label="Question" 
                        rules={[{ required: true, message: 'Please type a question' }]}
                    >
                        <Input placeholder="Type question here..." className="h-11 rounded-md" />
                    </Form.Item>
                    
                    <Form.Item 
                        name="Answere" 
                        label="Answer" 
                        rules={[{ required: true, message: 'Please type an answer' }]}
                    >
                        <TextArea rows={5} placeholder="Type answer here..." className="rounded-md" />
                    </Form.Item>

                    <Form.Item className='mb-0'>
                        <Button 
                            type="primary" 
                            htmlType="submit" 
                            loading={isCreating || isUpdating}
                            block 
                            className='h-12 bg-[var(--primary-color)] font-bold text-lg rounded-md border-none'
                        >
                            {selectedFaq ? "Update FAQ" : "Save FAQ"}
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default FAQ;