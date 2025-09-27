import React, { useState } from 'react';
import { Alert, Space } from 'antd';
import ResumeUploader from '../components/Chat/ResumeUploader';
import MissingInfoChat from '../components/Chat/MissingInfoChat';
import InterviewFlow from '../components/Chat/InterviewFlow';
import { useDispatch } from 'react-redux';
import { addOrUpdateCandidate } from '../redux/slices/candidateSlice';


const Interviewee = () => {
      const dispatch = useDispatch();

  const [resumeData, setResumeData] = useState(null);
  const [readyToStart, setReadyToStart] = useState(false);
  const [result, setResult] = useState(null);

  const handleCollected = (finalData) => {
    setResumeData(finalData);
    setReadyToStart(true);
  };

//   const handleFinish = (flowResult) => {
//     setResult(flowResult);
//   };

    const computeScore = (responses) => {
    // simple rubric: base on word count + level weight, cap at 100
    let score = 0;
    for (const r of responses) {
      const words = (r.answer || '').trim().split(/\s+/).filter(Boolean).length;
      const wt = r.level === 'easy' ? 1 : r.level === 'medium' ? 2 : 3;
      score += Math.min(10 * wt, words * wt); // crude
    }
    return Math.max(0, Math.min(100, Math.round(score)));
  };

  const makeSummary = (candidate, responses, score) => {
    const strengths = responses
      .filter(r => (r.answer || '').length > 40)
      .slice(0,2)
      .map(r => r.text.split(' ').slice(0,6).join(' ') + '…');
    return `Candidate ${candidate.name || '(no name)'} scored ${score}/100. `
         + (strengths.length ? `Notable areas: ${strengths.join(' | ')}` : 'Responses were brief.');
  };

  const handleFinish = (flowResult) => {
    const score = computeScore(flowResult.responses);
    const summary = makeSummary(flowResult.candidate, flowResult.responses, score);

    const record = {
      id: flowResult.candidate.id, // undefined → slice will generate one
      ...flowResult.candidate,
      score,
      summary,
      responses: flowResult.responses,
      startedAt: flowResult.startedAt || null,
      completedAt: flowResult.completedAt
    };

    dispatch(addOrUpdateCandidate(record));
    setResult({ ...flowResult, score, summary });
  };



  return (
    <Space direction="vertical" size="large" style={{ width: '100%', paddingRight: 8 }}>
      {!resumeData && (
        <>
          <Alert type="info" message="Upload your resume to begin" showIcon />
          <ResumeUploader onExtractedData={setResumeData} />
        </>
      )}

      {resumeData && !readyToStart && (
        <MissingInfoChat initialData={{ ...resumeData }} onComplete={handleCollected} />
      )}

      {resumeData && readyToStart && !result && (
        <InterviewFlow candidate={resumeData} onFinish={handleFinish} />
      )}

      {result && (
        <Alert
          type="success"
          showIcon
          message="Responses captured"
          description="We’ve saved your answers. Next step: AI scoring + summary, and pushing your profile to the dashboard."
        />
      )}
    </Space>
  );
};

export default Interviewee;
