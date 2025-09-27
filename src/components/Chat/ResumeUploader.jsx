import React, { useState } from 'react';
import { Upload, Button, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
// import { parseResume } from '../../utils/resumeParser';
import { parseResume } from '../../utils/resumeParser';


const ResumeUploader = ({ onExtractedData }) => {
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async ({ file }) => {
    setLoading(true);
    try {
      const allowed = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ];
      if (!allowed.includes(file.type)) {
        throw new Error('Please upload a PDF or DOCX file only.');
      }
      const parsed = await parseResume(file);
      onExtractedData?.(parsed);
      message.success('Resume parsed successfully!');
    } catch (e) {
      console.error(e);
      message.error(e.message || 'Error parsing resume.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Upload customRequest={({ file }) => handleFileUpload({ file })} showUploadList={false} accept=".pdf,.docx">
      <Button icon={<UploadOutlined />} loading={loading}>
        Upload Resume (PDF/DOCX)
      </Button>
    </Upload>
  );
};

export default ResumeUploader;
