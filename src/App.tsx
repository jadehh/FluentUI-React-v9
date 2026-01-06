import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Basic as Example } from './example';
import TitleBar from './TitleBar';
import Dashboard from './pages/Dashboard';
import Announcements from './pages/Announcements';

const App = () => {
    return (
      <FluentProvider theme={webLightTheme}>
        <Router>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            <TitleBar />
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <Routes>
                <Route path="/" element={<Example />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/announcements" element={<Announcements />} />
              </Routes>
            </div>
          </div>
        </Router>
      </FluentProvider>
    );
};

export default App;
