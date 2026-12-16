import { Navigate, Route, Routes } from 'react-router-dom';
import { PhoneFrame } from './components';
import { screenRoutes } from './routes';

export default function App() {
  return (
    <PhoneFrame>
      <Routes>
        <Route path="/" element={<Navigate to="/a/welcome" replace />} />
        {screenRoutes.map(({ id, path, Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <div className="screen" data-screen={id}>
                <Component />
              </div>
            }
          />
        ))}
        <Route path="*" element={<Navigate to="/a/welcome" replace />} />
      </Routes>
    </PhoneFrame>
  );
}
