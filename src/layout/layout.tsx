import "./index.less";

import React, { useState } from "react";

// src/layout/index.tsx
import { Layout, Menu, Watermark } from "antd";

import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content, Footer } = Layout;

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Watermark content={"Ant Design Watermark"}>
      <Layout className="layout">
        {/* 左侧边栏 */}
        <Sider trigger={null} collapsible collapsed={collapsed}>
          <div className="logo">LOGO</div>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            items={[
              {
                key: "1",
                icon: <UserOutlined />,
                label: "首页",
              },
              {
                key: "2",
                icon: <VideoCameraOutlined />,
                label: "视频管理",
              },
              {
                key: "3",
                icon: <UploadOutlined />,
                label: "文件上传",
              },
            ]}
          />
        </Sider>

        {/* 右侧内容区域 */}
        <Layout>
          {/* 顶部导航 */}
          <Header style={{ padding: 0 }}>
            {React.createElement(
              collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
              {
                className: "trigger",
                onClick: () => setCollapsed(!collapsed),
              }
            )}
          </Header>

          {/* 主要内容 */}
          <Content>
            <div className="content-card">{/* 你的页面内容 */}</div>
          </Content>

          {/* 底部 */}
          <Footer style={{ textAlign: "center" }}>
            Ant Design ©{new Date().getFullYear()} Created by Ant UED
          </Footer>
        </Layout>
      </Layout>
    </Watermark>
  );
};

export default AppLayout;
