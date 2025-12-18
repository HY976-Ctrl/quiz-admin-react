'use client';

import { useState, useEffect } from 'react';
import {
  Layout,
  Menu,
  Card,
  Button,
  Table,
  Modal,
  Form,
  Input,
  Switch,
  message,
  Pagination,
} from 'antd';
import { useRouter } from 'next/navigation';

const { Header, Sider, Content } = Layout;

// 虚拟用户数据
const mockUsers = [
  { id: 1, createdAt: '2024-01-15', username: 'admin', password: 'admin123', admin: true },
  { id: 2, createdAt: '2024-01-16', username: 'user1', password: 'pass123', admin: false },
  { id: 3, createdAt: '2024-01-17', username: 'user2', password: 'pass456', admin: false },
  { id: 4, createdAt: '2024-02-01', username: 'user3', password: 'pass789', admin: false },
  { id: 5, createdAt: '2024-02-10', username: 'manager', password: 'mgr123', admin: true },
  { id: 6, createdAt: '2024-02-15', username: 'user4', password: 'pass111', admin: false },
  { id: 7, createdAt: '2024-03-01', username: 'user5', password: 'pass222', admin: false },
  { id: 8, createdAt: '2024-03-10', username: 'user6', password: 'pass333', admin: false },
];

// 虚拟题目数据
const mockQuizzes = [
  {
    id: 1,
    question: 'JavaScript是什么类型的语言？',
    optionA: '编译型语言',
    optionB: '解释型语言',
    optionC: '汇编语言',
    optionD: '机器语言',
    answer: 'B',
  },
  {
    id: 2,
    question: 'React是由哪家公司开发的？',
    optionA: 'Google',
    optionB: 'Microsoft',
    optionC: 'Facebook',
    optionD: 'Apple',
    answer: 'C',
  },
  {
    id: 3,
    question: 'HTML的全称是什么？',
    optionA: 'Hyper Text Markup Language',
    optionB: 'High Tech Modern Language',
    optionC: 'Home Tool Markup Language',
    optionD: 'Hyperlinks Text Mark Language',
    answer: 'A',
  },
  {
    id: 4,
    question: 'CSS用于什么？',
    optionA: '数据库管理',
    optionB: '网页样式设计',
    optionC: '服务器配置',
    optionD: '编程逻辑',
    answer: 'B',
  },
  {
    id: 5,
    question: 'Vue.js的作者是谁？',
    optionA: '尤雨溪',
    optionB: '阮一峰',
    optionC: '廖雪峰',
    optionD: '张小龙',
    answer: 'A',
  },
  {
    id: 6,
    question: 'Node.js基于哪个引擎？',
    optionA: 'SpiderMonkey',
    optionB: 'V8',
    optionC: 'Chakra',
    optionD: 'JavaScriptCore',
    answer: 'B',
  },
];

export default function AdminPage() {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeMenu, setActiveMenu] = useState('user');
  const [users, setUsers] = useState([...mockUsers]);
  const [quizzes, setQuizzes] = useState([...mockQuizzes]);
  const [filteredUsers, setFilteredUsers] = useState([...mockUsers]);
  const [filteredQuizzes, setFilteredQuizzes] = useState([...mockQuizzes]);

  // 用户管理状态
  const [userKeyword, setUserKeyword] = useState('');
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm] = Form.useForm();
  const [userPage, setUserPage] = useState(1);
  const pageSize = 5;

  // 题目管理状态
  const [quizKeyword, setQuizKeyword] = useState('');
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState(null);
  const [quizForm] = Form.useForm();
  const [quizPage, setQuizPage] = useState(1);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const adminStatus = localStorage.getItem('isAdmin') === 'true';
      setIsAdmin(adminStatus);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAdmin');
    message.success('已退出登录');
    router.push('/');
  };

  // ============ 用户管理 ============
  const searchUser = () => {
    if (userKeyword.trim() === '') {
      setFilteredUsers([...users]);
    } else {
      const filtered = users.filter((user) =>
        user.username.toLowerCase().includes(userKeyword.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
    setUserPage(1);
  };

  const openUserModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      userForm.setFieldsValue({
        username: user.username,
        password: user.password,
        confirm: user.password,
        admin: user.admin,
      });
    } else {
      setEditingUser(null);
      userForm.resetFields();
    }
    setShowUserModal(true);
  };

  const handleSaveUser = (values) => {
    if (editingUser) {
      // 编辑用户
      const updatedUsers = users.map((user) =>
        user.id === editingUser.id
          ? { ...user, username: values.username, password: values.password, admin: values.admin }
          : user
      );
      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);
      message.success('修改成功');
    } else {
      // 添加用户
      const newUser = {
        id: users.length + 1,
        createdAt: new Date().toISOString().split('T')[0],
        username: values.username,
        password: values.password,
        admin: values.admin || false,
      };
      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);
      message.success('添加成功');
    }
    setShowUserModal(false);
    userForm.resetFields();
  };

  const handleDeleteUser = (user) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除用户 "${user.username}" 吗？`,
      onOk: () => {
        const updatedUsers = users.filter((u) => u.id !== user.id);
        setUsers(updatedUsers);
        setFilteredUsers(updatedUsers);
        message.success('删除成功');
      },
    });
  };

  const userColumns = [
    {
      title: '序号',
      key: 'index',
      width: 80,
      render: (_, __, index) => (userPage - 1) * pageSize + index + 1,
    },
    {
      title: '创建日期',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
    },
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
      width: 220,
    },
    {
      title: '密码',
      dataIndex: 'password',
      key: 'password',
      width: 180,
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_, record) => (
        <>
          <Button size="small" onClick={() => openUserModal(record)}>
            编辑
          </Button>
          <Button
            size="small"
            danger
            style={{ marginLeft: 8 }}
            onClick={() => handleDeleteUser(record)}
          >
            删除
          </Button>
        </>
      ),
    },
  ];

  // ============ 题目管理 ============
  const searchQuiz = () => {
    if (quizKeyword.trim() === '') {
      setFilteredQuizzes([...quizzes]);
    } else {
      const filtered = quizzes.filter((quiz) =>
        quiz.question.toLowerCase().includes(quizKeyword.toLowerCase())
      );
      setFilteredQuizzes(filtered);
    }
    setQuizPage(1);
  };

  const openQuizModal = (quiz = null) => {
    if (quiz) {
      setEditingQuiz(quiz);
      quizForm.setFieldsValue(quiz);
    } else {
      setEditingQuiz(null);
      quizForm.resetFields();
    }
    setShowQuizModal(true);
  };

  const handleSaveQuiz = (values) => {
    if (editingQuiz) {
      // 编辑题目
      const updatedQuizzes = quizzes.map((quiz) =>
        quiz.id === editingQuiz.id ? { ...quiz, ...values } : quiz
      );
      setQuizzes(updatedQuizzes);
      setFilteredQuizzes(updatedQuizzes);
      message.success('修改成功');
    } else {
      // 添加题目
      const newQuiz = {
        id: quizzes.length + 1,
        ...values,
      };
      const updatedQuizzes = [...quizzes, newQuiz];
      setQuizzes(updatedQuizzes);
      setFilteredQuizzes(updatedQuizzes);
      message.success('添加成功');
    }
    setShowQuizModal(false);
    quizForm.resetFields();
  };

  const handleDeleteQuiz = (quiz) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除题目 "${quiz.question}" 吗？`,
      onOk: () => {
        const updatedQuizzes = quizzes.filter((q) => q.id !== quiz.id);
        setQuizzes(updatedQuizzes);
        setFilteredQuizzes(updatedQuizzes);
        message.success('删除成功');
      },
    });
  };

  const quizColumns = [
    {
      title: '序号',
      key: 'index',
      width: 80,
      render: (_, __, index) => (quizPage - 1) * pageSize + index + 1,
    },
    {
      title: '问题',
      dataIndex: 'question',
      key: 'question',
      width: 220,
    },
    {
      title: '选项',
      key: 'options',
      width: 400,
      render: (_, record) => (
        <div>
          <div>A: {record.optionA}</div>
          <div>B: {record.optionB}</div>
          <div>C: {record.optionC}</div>
          <div>D: {record.optionD}</div>
        </div>
      ),
    },
    {
      title: '答案',
      dataIndex: 'answer',
      key: 'answer',
      width: 80,
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_, record) => (
        <>
          <Button size="small" onClick={() => openQuizModal(record)}>
            编辑
          </Button>
          <Button
            size="small"
            danger
            style={{ marginLeft: 8 }}
            onClick={() => handleDeleteQuiz(record)}
          >
            删除
          </Button>
        </>
      ),
    },
  ];

  // 如果不是管理员，显示无权限页面
  if (!isAdmin) {
    return (
      <div
        style={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f9f9f9',
        }}
      >
        <Card style={{ textAlign: 'center', padding: 40 }}>
          <h2>登录成功</h2>
          <p style={{ marginTop: 20, color: '#666' }}>您已登录，但无权访问管理后台</p>
          <Button type="primary" onClick={handleLogout} style={{ marginTop: 20 }}>
            返回登录
          </Button>
        </Card>
      </div>
    );
  }

  // 管理员页面
  return (
    <Layout style={{ height: '100vh' }}>
      {/* 左侧菜单 */}
      <Sider width={200} style={{ background: '#f2f2f2' }}>
        <div style={{ padding: 20, fontWeight: 'bold' }}>系统信息管理</div>
        <Menu
          mode="inline"
          selectedKeys={[activeMenu]}
          onSelect={({ key }) => setActiveMenu(key)}
          style={{ background: '#f2f2f2' }}
          items={[
            { key: 'user', label: '用户管理' },
            { key: 'quiz', label: '题目管理' },
          ]}
        />
      </Sider>

      <Layout>
        {/* 头部 */}
        <Header style={{ background: '#fff', borderBottom: '1px solid #eee', padding: '0 24px' }}>
          <h2>Quiz 后台管理</h2>
        </Header>

        {/* 主内容区 */}
        <Content style={{ padding: 24, overflow: 'auto' }}>
          {/* 用户管理 */}
          {activeMenu === 'user' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 15 }}>
                <span style={{ marginRight: 10, fontWeight: 'bold' }}>用户名：</span>
                <Input
                  value={userKeyword}
                  onChange={(e) => setUserKeyword(e.target.value)}
                  placeholder="输入用户名"
                  allowClear
                  style={{ width: 200, marginRight: 10 }}
                />
                <Button type="primary" onClick={searchUser}>
                  查询用户
                </Button>
                <Button
                  type="primary"
                  style={{ marginLeft: 10, background: '#52c41a' }}
                  onClick={() => openUserModal()}
                >
                  添加用户
                </Button>
              </div>

              <Table
                columns={userColumns}
                dataSource={filteredUsers.slice(
                  (userPage - 1) * pageSize,
                  userPage * pageSize
                )}
                rowKey="id"
                pagination={false}
                bordered
              />

              <div style={{ textAlign: 'center', marginTop: 15 }}>
                <Pagination
                  current={userPage}
                  pageSize={pageSize}
                  total={filteredUsers.length}
                  onChange={setUserPage}
                  showTotal={(total) => `共 ${total} 条`}
                />
              </div>
            </div>
          )}

          {/* 题目管理 */}
          {activeMenu === 'quiz' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 15 }}>
                <span style={{ marginRight: 10, fontWeight: 'bold' }}>题目：</span>
                <Input
                  value={quizKeyword}
                  onChange={(e) => setQuizKeyword(e.target.value)}
                  placeholder="题目关键词"
                  allowClear
                  style={{ width: 200, marginRight: 10 }}
                />
                <Button type="primary" onClick={searchQuiz}>
                  查询题目
                </Button>
                <Button
                  type="primary"
                  style={{ marginLeft: 10, background: '#52c41a' }}
                  onClick={() => openQuizModal()}
                >
                  添加题目
                </Button>
              </div>

              <Table
                columns={quizColumns}
                dataSource={filteredQuizzes.slice(
                  (quizPage - 1) * pageSize,
                  quizPage * pageSize
                )}
                rowKey="id"
                pagination={false}
                bordered
              />

              <div style={{ textAlign: 'center', marginTop: 15 }}>
                <Pagination
                  current={quizPage}
                  pageSize={pageSize}
                  total={filteredQuizzes.length}
                  onChange={setQuizPage}
                  showTotal={(total) => `共 ${total} 条`}
                />
              </div>
            </div>
          )}
        </Content>
      </Layout>

      {/* 用户添加/编辑弹窗 */}
      <Modal
        title="用户信息"
        open={showUserModal}
        onCancel={() => setShowUserModal(false)}
        footer={null}
        width={400}
      >
        <Form
          form={userForm}
          onFinish={handleSaveUser}
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 18 }}
        >
          <Form.Item
            label="用户名"
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item
            label="确认密码"
            name="confirm"
            dependencies={['password']}
            rules={[
              { required: true, message: '请再次输入密码' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item label="管理员" name="admin" valuePropName="checked">
            <Switch checkedChildren="是管理员" unCheckedChildren="普通用户" />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 6, span: 18 }}>
            <Button onClick={() => setShowUserModal(false)} style={{ marginRight: 8 }}>
              取消
            </Button>
            <Button type="primary" htmlType="submit">
              确定
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* 题目添加/编辑弹窗 */}
      <Modal
        title="题目信息"
        open={showQuizModal}
        onCancel={() => setShowQuizModal(false)}
        footer={null}
        width={500}
      >
        <Form
          form={quizForm}
          onFinish={handleSaveQuiz}
          labelCol={{ span: 5 }}
          wrapperCol={{ span: 19 }}
        >
          <Form.Item
            label="问题"
            name="question"
            rules={[{ required: true, message: '请输入问题' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="选项A"
            name="optionA"
            rules={[{ required: true, message: '请输入选项A' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="选项B"
            name="optionB"
            rules={[{ required: true, message: '请输入选项B' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="选项C"
            name="optionC"
            rules={[{ required: true, message: '请输入选项C' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="选项D"
            name="optionD"
            rules={[{ required: true, message: '请输入选项D' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="答案"
            name="answer"
            rules={[{ required: true, message: '请输入答案' }]}
          >
            <Input placeholder="请输入 A、B、C 或 D" />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 5, span: 19 }}>
            <Button onClick={() => setShowQuizModal(false)} style={{ marginRight: 8 }}>
              取消
            </Button>
            <Button type="primary" htmlType="submit">
              确定
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
}
