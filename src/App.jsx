import { useEffect, useState } from 'react';
import IntroPage from './pages/IntroPage.jsx';
import AssignmentPage from './pages/AssignmentPage.jsx';

const PAGES = [
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'bai-tap', label: 'Bài tập nhóm' },
];
const fromHash = () => (window.location.hash === '#bai-tap' ? 'bai-tap' : 'gioi-thieu');

export default function App() {
  // Điều hướng bằng hash (#gioi-thieu / #bai-tap): chạy tốt trên GitHub Pages, không cần router.
  const [page, setPage] = useState(fromHash);
  useEffect(() => {
    const onHash = () => setPage(fromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <>
      <header className="top">
        <div className="top-inner">
          <div>
            <p className="course">NGUYÊN LÝ HỆ ĐIỀU HÀNH</p>
            <h1>Mô phỏng lập lịch CPU: SRTF</h1>
            <p className="teacher">Giảng viên: Thạc sĩ Phan Trung Kiên</p>
          </div>
          <nav aria-label="Trang">
            {PAGES.map((p) => (
              <a key={p.id} href={`#${p.id}`} aria-current={page === p.id ? 'page' : undefined}>{p.label}</a>
            ))}
          </nav>
        </div>
      </header>
      <div className="wrap">{page === 'gioi-thieu' ? <IntroPage /> : <AssignmentPage />}</div>
    </>
  );
}
