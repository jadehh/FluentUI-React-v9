import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
} from '@fluentui/react-components';
import {
  ArrowLeft24Regular,
  ArrowMinimize24Regular,
  Maximize24Regular,
  ArrowMaximize24Regular,
  Dismiss24Regular,
} from '@fluentui/react-icons';
import './TitleBar.css';

const TitleBar = () => {
  const [isMaximized, setIsMaximized] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // 初始化标题栏功能
    const electron = (window as any).electron;
    
    // 检查窗口是否已经最大化
    const checkMaximized = async () => {
      try {
        if (electron && electron.isMaximized) {
          const maximized = await electron.isMaximized();
          setIsMaximized(maximized);
        }
      } catch (error) {
        console.error('检查窗口最大化状态失败:', error);
      }
    };

    checkMaximized();

    // 监听窗口大小变化
    const handleWindowResize = async () => {
      if (electron && electron.isMaximized) {
        const maximized = await electron.isMaximized();
        setIsMaximized(maximized);
      }
    };

    // 添加窗口大小变化事件监听
    window.addEventListener('resize', handleWindowResize);

    // 清理事件监听器
    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  }, [isMaximized]);

  // 处理返回按钮点击事件
  const handleBack = (e: React.MouseEvent) => {
    console.log('返回按钮被点击', e);
    console.log('当前位置:', location.pathname);
    console.log('history:', window.history);
    navigate(-1); // 返回上一页
  };

  // 判断是否显示返回按钮
  const showBackButton = location.pathname !== '/';

  // 处理窗口控制按钮点击事件
  const handleMinimize = () => {
    console.log('最小化按钮被点击');
    const electron = (window as any).electron;
    console.log('window.electron:', electron);
    if (electron && electron.minimize) {
      console.log('调用 electron.minimize');
      electron.minimize();
    } else {
      console.error('electron 或 minimize 方法不存在');
    }
  };

  const handleMaximizeRestore = () => {
    console.log('最大化/还原按钮被点击');
    const electron = (window as any).electron;
    console.log('window.electron:', electron);
    if (electron && electron.maximizeRestore) {
      console.log('调用 electron.maximizeRestore');
      electron.maximizeRestore();
      setIsMaximized(!isMaximized);
    } else {
      console.error('electron 或 maximizeRestore 方法不存在');
    }
  };

  const handleClose = () => {
    console.log('关闭按钮被点击');
    const electron = (window as any).electron;
    console.log('window.electron:', electron);
    if (electron && electron.close) {
      console.log('调用 electron.close');
      electron.close();
    } else {
      console.error('electron 或 close 方法不存在');
    }
  };

  return (
    <header id="titlebar">
      <div id="drag-region">
        <div id="window-title">
          {showBackButton && (
            <button
              aria-label="Back"
              onClick={handleBack}
              style={{
                marginRight: '8px',
                padding: '8px',
                backgroundColor: 'transparent',
                border: 'none',
                color: 'var(--vscode-foreground)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'auto',
                position: 'relative',
                zIndex: 10
              }}
              className="back-button"
            >
              <ArrowLeft24Regular />
            </button>
          )}
          <span>Fluent UI Demo</span>
        </div>
        <div id="window-controls">
          <Toolbar aria-label="Window controls">
          <ToolbarGroup>
            <ToolbarButton
              aria-label="Minimize"
              icon={<ArrowMinimize24Regular />}
              onClick={handleMinimize}
            />
            <ToolbarButton
              aria-label={isMaximized ? "Restore" : "Maximize"}
              icon={isMaximized ? <ArrowMaximize24Regular /> : <Maximize24Regular />}
              onClick={handleMaximizeRestore}
            />
            <ToolbarButton
              aria-label="Close"
              icon={<Dismiss24Regular />}
              onClick={handleClose}
            />
          </ToolbarGroup>
        </Toolbar>
        </div>
      </div>
    </header>
  );
};

export default TitleBar;