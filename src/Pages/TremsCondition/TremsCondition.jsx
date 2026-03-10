import React, { useState, useRef, useMemo } from 'react';
import JoditEditor from 'jodit-react';
import { useNavigate } from 'react-router-dom';
import { IoArrowBackSharp } from 'react-icons/io5';
import { Spin } from 'antd';

import { handleResponse } from '../../utils/formatedResponse';
import { useGetTermsQuery, useUpdateTermsMutation } from '../../redux/feature/setting/settingApi';

const TremsCondition = () => {
    const editor = useRef(null);
    const navigate = useNavigate();
    

    const [content, setContent] = useState('');

    // API Hooks
    const { data, isLoading } = useGetTermsQuery();
    const [updateTerms, { isLoading: isUpdating }] = useUpdateTermsMutation();


    const config = useMemo(() => ({
        readonly: false,
        placeholder: 'Define terms and conditions here...',
        height: 500,
        buttons: [
            'bold', 'italic', 'underline', 'strikethrough', '|',
            'font', 'fontsize', 'brush', 'paragraph', '|',
            'align', 'ul', 'ol', '|',
            'link', 'image', 'video', '|',
            'undo', 'redo'
        ],
        askBeforePasteHTML: false,
        askBeforePasteFromWord: false,
    }), []);

    const handleSave = async () => {
   
        const finalContent = content || data?.data?.termsCondition;
        
        const payload = { termsCondition: finalContent };
        
        await handleResponse(
            updateTerms(payload), 
            "Terms & Conditions updated successfully!"
        );
    };

    if (isLoading) return <div className="flex justify-center p-20"><Spin size="large" /></div>;

    return (
        <div className="bg-white p-6 rounded-lg min-h-[85vh]">
           
            <div className='flex items-center gap-2 mb-8'>
                <IoArrowBackSharp 
                    onClick={() => navigate(-1)} 
                    className='text-[var(--primary-color)] cursor-pointer' 
                    size={24} 
                /> 
                <p className='font-bold text-xl m-0'>Terms & Conditions</p>
            </div>

            <div className="custom-jodit-editor">
                <JoditEditor
                 
                    key={data?.data?._id || 'terms'} 
                    ref={editor}
                  
                    value={data?.data?.termsCondition || ""}
                    config={config}
     
                    onBlur={newContent => setContent(newContent)}
                />
                
                <div className='flex items-center justify-center mt-10'>
                    <button 
                        onClick={handleSave}
                        disabled={isUpdating}
                        className='bg-[var(--primary-color)] text-white px-12 py-3 rounded-full font-bold text-lg shadow-md hover:opacity-90 disabled:bg-gray-300 transition-all'
                    >
                        {isUpdating ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TremsCondition;