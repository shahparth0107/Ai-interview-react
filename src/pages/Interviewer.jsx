import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Card, Input, Space, Table, Tag, Typography, Drawer, List } from 'antd';

const { Title, Text } = Typography;

const columnsDef = (onOpen) => [
  {
    title: 'Candidate',
    dataIndex: 'name',
    sorter: (a,b) => (a.name||'').localeCompare(b.name||''),
    render: (v, row) => (
      <Space direction="vertical" size={0}>
        <Text strong>{v || '(no name)'}</Text>
        <Text type="secondary" style={{ fontSize: 12 }}>{row.email || '—'}</Text>
      </Space>
    )
  },
  {
    title: 'Phone',
    dataIndex: 'phone',
    responsive: ['md'],
  },
  {
    title: 'Score',
    dataIndex: 'score',
    sorter: (a,b) => (a.score||0) - (b.score||0),
    render: (s) => <Tag color={s >= 70 ? 'green' : s >= 40 ? 'orange' : 'red'}>{s ?? '—'}</Tag>
  },
  {
    title: 'Summary',
    dataIndex: 'summary',
    ellipsis: true
  },
  {
    title: 'Actions',
    render: (_, row) => <a onClick={() => onOpen(row)}>View</a>
  }
];

export default function Interviewer(){
  const candidates = useSelector(state => state.candidates.list) || [];
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return [...candidates].sort((a,b) => (b.score||0)-(a.score||0));
    return candidates.filter(c =>
      (c.name||'').toLowerCase().includes(qq) ||
      (c.email||'').toLowerCase().includes(qq) ||
      String(c.score||'').includes(qq)
    ).sort((a,b) => (b.score||0)-(a.score||0));
  }, [q, candidates]);

  const openDetail = (row) => { setActive(row); setOpen(true); };
  const closeDetail = () => { setOpen(false); setActive(null); };

  return (
    <Space direction="vertical" style={{ width: '100%' }} size="large">
      <Card>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
          <Title level={4} style={{ margin:0 }}>Candidates</Title>
          <Input.Search
            placeholder="Search by name, email, or score…"
            allowClear
            onSearch={setQ}
            onChange={(e)=>setQ(e.target.value)}
            style={{ maxWidth: 360 }}
          />
        </div>

        <Table
          style={{ marginTop: 12 }}
          rowKey={(r) => r.id}
          columns={columnsDef(openDetail)}
          dataSource={filtered}
          pagination={{ pageSize: 8, showSizeChanger: false }}
        />
      </Card>

      <Drawer
        title={active ? (active.name || '(no name)') : 'Details'}
        open={open}
        onClose={closeDetail}
        width={720}
      >
        {active && (
          <Space direction="vertical" size="large" style={{ width:'100%' }}>
            <Space direction="vertical" size={0}>
              <Text type="secondary">Email</Text>
              <Text>{active.email || '—'}</Text>
            </Space>
            <Space direction="vertical" size={0}>
              <Text type="secondary">Phone</Text>
              <Text>{active.phone || '—'}</Text>
            </Space>
            <Space direction="vertical" size={0}>
              <Text type="secondary">Score</Text>
              <Text strong>{active.score ?? '—'}</Text>
            </Space>
            <Space direction="vertical" size={0}>
              <Text type="secondary">Summary</Text>
              <Text>{active.summary || '—'}</Text>
            </Space>

            <div>
              <Text type="secondary">Q&A</Text>
              <List
                style={{ marginTop: 8 }}
                bordered
                dataSource={active.responses || []}
                renderItem={(r, idx) => (
                  <List.Item>
                    <Space direction="vertical">
                      <Text>
                        <Text strong>Q{idx+1} ({r.level.toUpperCase()}):</Text> {r.text}
                      </Text>
                      <Text><Text strong>A:</Text> {r.answer || '(empty)'}</Text>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        Time taken: {r.timeTaken}s {r.autoSubmitted ? ' • auto-submitted' : ''}
                      </Text>
                    </Space>
                  </List.Item>
                )}
              />
            </div>
          </Space>
        )}
      </Drawer>
    </Space>
  );
}
