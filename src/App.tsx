import { Navigate, Route, Routes } from 'react-router-dom'
import FrameGalleryPage from './pages/FrameGalleryPage'
import FrameViewPage from './pages/FrameViewPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<FrameGalleryPage />} />
      <Route path="/:slug" element={<FrameViewPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
