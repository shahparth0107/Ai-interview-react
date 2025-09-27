import React from 'react';
import { Tabs } from 'antd';
import Interviewee from './pages/Interviewee';
import Interviewer from './pages/Interviewer';
import ShellCheck from './ShellCheck';


const App = () => {
  return (
    <div style={{ padding: 20 }}>
      <h1>🧠 AI Interview Assistant</h1>
      <Tabs defaultActiveKey="1" centered>
        <Tabs.TabPane tab="Interviewee (Chat)" key="1">
          <Interviewee />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Interviewer (Dashboard)" key="2">
          <Interviewer />
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
};

export default App;
