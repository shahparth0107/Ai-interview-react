// import React, { useEffect, useMemo, useRef, useState } from 'react';
// import { Alert, Button, Card, Divider, Input, Progress, Space, Tag, Typography, message, Modal } from 'antd';
// import { ExclamationCircleOutlined } from '@ant-design/icons';
// import QuestionTimer from './QuestionTimer';
// import { getStaticQuestions, DURATIONS } from '../../utils/questionBank';

// const { Text, Title } = Typography;
// const { confirm } = Modal;
// const [startedAt] = useState(() => new Date().toISOString());


// function levelColor(level) {
//   if (level === 'easy') return 'green';
//   if (level === 'medium') return 'orange';
//   return 'red';
// }

// export default function InterviewFlow({ candidate, onFinish }) {
//   const questions = useMemo(() => getStaticQuestions(), []);
//   const [idx, setIdx] = useState(0);
//   const [running, setRunning] = useState(true);
//   const [answer, setAnswer] = useState('');
//   const [answers, setAnswers] = useState([]);
//   const [finished, setFinished] = useState(false);

//   const startTimeRef = useRef(Date.now());
//   const total = questions.length;
//   const q = questions[idx];
//   const duration = DURATIONS[q.level];

//   const progressPercent = Math.round((idx / total) * 100);

//   useEffect(() => {
//     // focus textarea on question load
//     const el = document.getElementById('answer-box');
//     if (el) el.focus();
//   }, [idx]);

//   // Submit payload for current question
//   const submitCurrent = (auto = false) => {
//     const elapsedSec = Math.min(duration, Math.round((Date.now() - startTimeRef.current) / 1000));
//     setAnswers(prev => [
//       ...prev,
//       {
//         id: q.id,
//         level: q.level,
//         text: q.text,
//         answer: (answer || '').trim(),
//         timeTaken: elapsedSec,
//         autoSubmitted: auto,
//       },
//     ]);
//   };

//   const goNext = () => {
//     if (idx + 1 < total) {
//       setIdx(idx + 1);
//       setAnswer('');
//       setRunning(true);
//       startTimeRef.current = Date.now();
//     } else {
//       setFinished(true);
//       setRunning(false);
//       onFinish?.({
//         candidate,
//         questions,
//         responses: answers,
//         score: null,
//         summary: null,
//           startedAt,
//         completedAt: new Date().toISOString(),
//       });
//     }
//   };

//   const handleExpire = () => {
//     submitCurrent(true);
//     setRunning(false);
//     message.warning('⏱️ Time up! Auto-submitted your answer.');
//     setTimeout(goNext, 350);
//   };

//   const handleManualSubmit = () => {
//     if (!answer.trim()) {
//       message.info('Type something or use “Skip / Time up”.');
//       return;
//     }
//     submitCurrent(false);
//     setRunning(false);
//     message.success('submitted');
//     setTimeout(goNext, 250);
//   };

// //   const handleSkipConfirm = () => {
// //     confirm({
// //       title: 'Skip this question?',
// //       icon: <ExclamationCircleOutlined />,
// //       content: 'Your current answer (if any) will be auto-submitted.',
// //       okText: 'Skip',
// //       cancelText: 'Keep answering',
// //       onOk: () => handleExpire(),
// //     });
// //   };

//   // Ctrl/Cmd + Enter to submit
  
//   // add/replace this
// const handleSkip = () => {
//   if (!running) return;               // ignore if timer already stopped
//   submitCurrent(true);                // mark as auto-submitted
//   setRunning(false);
//   // optional toast:
//   // message.warning('Skipped. Auto-submitted your answer.');
//   setTimeout(goNext, 250);
// };

//   const onKeyDown = (e) => {
//     if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
//       e.preventDefault();
//       if (running) handleManualSubmit();
//     }
//   };

//   return (
//     <Space direction="vertical" style={{ width: '100%' }} size="large">
//       <Card
//         bodyStyle={{ padding: 16 }}
//         headStyle={{ padding: '12px 16px' }}
//         title={
//           <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//             <Title level={4} style={{ margin: 0 }}>
//               Question {idx + 1} / {total}
//             </Title>
//             <Tag color={levelColor(q.level)}>{q.level.toUpperCase()}</Tag>
//           </div>
//         }
//         extra={
//           <div style={{ width: 260 }}>
//             <Progress percent={progressPercent} />
//           </div>
//         }
//       >
//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: 16,
//             justifyContent: 'space-between',
//             marginBottom: 8,
//           }}
//         >
//           <div style={{ flex: 1 }}>
//             <Text type="secondary">
//               Candidate: <Text strong>{candidate?.name || '—'}</Text>
//             </Text>
//             <div style={{ marginTop: 2 }}>
//               <Text type="secondary" style={{ fontSize: 12 }}>
//                 Tip: Press <Text code>Ctrl/⌘ + Enter</Text> to submit faster.
//               </Text>
//             </div>
//           </div>

//           <QuestionTimer seconds={duration} running={running} onExpire={handleExpire} />
//         </div>

//         <Divider style={{ margin: '12px 0' }} />

//         <div style={{ marginBottom: 12, fontSize: 16, lineHeight: 1.65 }}>
//           <Text strong>Q:</Text> {q.text}
//         </div>

//         <Input.TextArea
//           id="answer-box"
//           rows={7}
//           placeholder="Type your answer here..."
//           value={answer}
//           onChange={(e) => setAnswer(e.target.value)}
//           onKeyDown={onKeyDown}
//           disabled={!running}
//           style={{ fontSize: 15 }}
//         />

//         <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
//           <Button onClick={handleSkip} danger>
//             Skip / Time up
//           </Button>
//           <Button type="primary" onClick={handleManualSubmit} disabled={!answer.trim()}>
//             Submit & Next
//           </Button>
//         </div>
//       </Card>

//       {finished && (
//         <Alert
//           type="success"
//           showIcon
//           message="Interview finished"
//           description="Great! We’ve captured your responses. Next, we’ll score them and generate a short summary."
//         />
//       )}
//     </Space>
//   );
// }


// src/components/Chat/InterviewFlow.jsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Button, Card, Divider, Input, Progress, Space, Tag, Typography, message } from 'antd';
import QuestionTimer from './QuestionTimer';
import { getStaticQuestions, DURATIONS } from '../../utils/questionBank';

const { Text, Title } = Typography;

function levelColor(level) {
  if (level === 'easy') return 'green';
  if (level === 'medium') return 'orange';
  return 'red';
}

export default function InterviewFlow({ candidate, onFinish }) {
  const questions = useMemo(() => getStaticQuestions(), []);
  const [idx, setIdx] = useState(0);
  const [running, setRunning] = useState(true);
  const [answer, setAnswer] = useState('');
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [startedAt] = useState(() => new Date().toISOString());

  const startTimeRef = useRef(Date.now());

  const total = questions.length;
  const q = questions[idx];
  const duration = DURATIONS[q.level];
  const progressPercent = Math.round((idx / total) * 100);

  useEffect(() => {
    // focus textarea on question load
    const el = document.getElementById('answer-box');
    if (el) el.focus();
  }, [idx]);

  const submitCurrent = (auto = false) => {
    const elapsedSec = Math.min(duration, Math.round((Date.now() - startTimeRef.current) / 1000));
    setAnswers(prev => [
      ...prev,
      { id: q.id, level: q.level, text: q.text, answer: (answer || '').trim(), timeTaken: elapsedSec, autoSubmitted: auto },
    ]);
  };

  const goNext = () => {
    if (idx + 1 < total) {
      setIdx(idx + 1);
      setAnswer('');
      setRunning(true);
      startTimeRef.current = Date.now();
    } else {
      setFinished(true);
      setRunning(false);
      onFinish?.({
        candidate,
        questions,
        responses: answers,
        score: null,
        summary: null,
        startedAt,
        completedAt: new Date().toISOString(),
      });
    }
  };

  const handleExpire = () => {
    submitCurrent(true);
    setRunning(false);
    message.warning('⏱️ Time up! Auto-submitted your answer.');
    setTimeout(goNext, 300);
  };

  const handleManualSubmit = () => {
    if (!answer.trim()) {
      message.info('Type something or use “Skip / Time up”.');
      return;
    }
    submitCurrent(false);
    setRunning(false);
    message.success('Submitted');
    setTimeout(goNext, 200);
  };

  const handleSkip = () => {
    if (!running) return;
    submitCurrent(true);
    setRunning(false);
    setTimeout(goNext, 250);
  };

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && running) {
      e.preventDefault();
      handleManualSubmit();
    }
  };

  return (
    <Space direction="vertical" style={{ width: '100%' }} size="large">
      <Card
        bodyStyle={{ padding: 16 }}
        headStyle={{ padding: '12px 16px' }}
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Title level={4} style={{ margin: 0 }}>Question {idx + 1} / {total}</Title>
            <Tag color={levelColor(q.level)}>{q.level.toUpperCase()}</Tag>
          </div>
        }
        extra={<div style={{ width: 260 }}><Progress percent={progressPercent} /></div>}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ flex: 1 }}>
            <Text type="secondary">Candidate: <Text strong>{candidate?.name || '—'}</Text></Text>
            <div style={{ marginTop: 2 }}><Text type="secondary" style={{ fontSize: 12 }}>Tip: <Text code>Ctrl/⌘ + Enter</Text> to submit.</Text></div>
          </div>
          <QuestionTimer seconds={duration} running={running} onExpire={handleExpire} />
        </div>

        <Divider style={{ margin: '12px 0' }} />

        <div style={{ marginBottom: 12, fontSize: 16, lineHeight: 1.65 }}>
          <Text strong>Q:</Text> {q.text}
        </div>

        <Input.TextArea
          id="answer-box"
          rows={7}
          placeholder="Type your answer here..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={!running}
          style={{ fontSize: 15 }}
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
          <Button onClick={handleSkip} danger>Skip / Time up</Button>
          <Button type="primary" onClick={handleManualSubmit} disabled={!answer.trim()}>Submit & Next</Button>
        </div>
      </Card>

      {finished && (
        <Alert type="success" showIcon message="Interview finished" description="Great! We’ve captured your responses." />
      )}
    </Space>
  );
}
