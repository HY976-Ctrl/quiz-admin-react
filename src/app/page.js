'use client';

import { useState } from 'react';
import { Card, Form, Input, Button, Modal, message } from 'antd';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [loginForm] = Form.useForm();
  const [registerForm] = Form.useForm();

  const handleLogin = (values) => {
    // 模拟登录逻辑
    console.log('登录信息：', values);

    // 模拟管理员登录（用户名为admin时为管理员）
    const isAdmin = values.username === 'admin';

    localStorage.setItem('token', 'mock-token-' + Date.now());
    localStorage.setItem('isAdmin', isAdmin ? 'true' : 'false');

    message.success('登录成功');

    if (isAdmin) {
      router.push('/admin');
    } else {
      message.info('您已登录，但无权访问管理后台');
      router.push('/admin');
    }
  };

  const handleRegister = (values) => {
    console.log('注册信息：', values);
    message.success('注册成功，请登录');
    setShowRegisterModal(false);
    registerForm.resetFields();
  };

  return (
    <div style={{
      width: '100%',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f9f9f9'
    }}>
      <Card style={{ width: 360 }}>
        <h2 style={{ textAlign: 'center', marginBottom: 20 }}>后台登录</h2>

        <Form form={loginForm} onFinish={handleLogin}>
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="用户名" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="密码" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
              登录
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center', marginTop: 15 }}>
            <span style={{ color: '#666', fontSize: 14 }}>还没有账号？</span>
            <Button
              type="link"
              style={{ padding: 0, color: '#1890ff' }}
              onClick={() => setShowRegisterModal(true)}
            >
              立即注册
            </Button>
          </div>
        </Form>
      </Card>

      {/* 注册弹窗 */}
      <Modal
        title="用户注册"
        open={showRegisterModal}
        onCancel={() => setShowRegisterModal(false)}
        footer={null}
        width={380}
      >
        <Form
          form={registerForm}
          onFinish={handleRegister}
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 18 }}
        >
          <Form.Item
            label="用户名"
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="请输入密码" />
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
                  return Promise.reject(new Error('两次密码输入不一致'));
                },
              }),
            ]}
          >
            <Input.Password placeholder="请再次输入密码" />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 6, span: 18 }}>
            <Button
              onClick={() => setShowRegisterModal(false)}
              style={{ marginRight: 8 }}
            >
              取消
            </Button>
            <Button type="primary" htmlType="submit">
              注册
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
