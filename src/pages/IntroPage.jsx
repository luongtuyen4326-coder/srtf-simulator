import { MEMBERS } from '../members.js';

const initials = (name) => name.split(' ').filter(Boolean).slice(-2).map((w) => w[0]).join('').toUpperCase();

function Member({ m }) {
  return (
    <article className="member">
      {m.photo
        ? <img src={`${import.meta.env.BASE_URL}members/${m.photo}`} alt={m.name} />
        : <div className="avatar" aria-hidden="true">{initials(m.name)}</div>}
      <div>
        <h3>{m.role}: {m.name}</h3>
        <p className="mssv">MSSV: {m.id}</p>
        <p>{m.work}</p>
      </div>
    </article>
  );
}

export default function IntroPage() {
  return (
    <div className="two-col">
      <section aria-labelledby="gt">
        <h2 id="gt" className="section-title">Giới thiệu nhóm</h2>
        <div className="members">{MEMBERS.map((m) => <Member key={m.id + m.name} m={m} />)}</div>
      </section>

      <section aria-labelledby="kt" className="knowledge">
        <h2 id="kt" className="section-title">Kiến thức cốt lõi: lập lịch CPU và SRTF</h2>

        <div className="card">
          <h3>Tiến trình và lập lịch CPU</h3>
          <p>Tiến trình (process) là chương trình đang chạy. Khi nhiều tiến trình cùng sẵn sàng (ready) mà chỉ có một CPU,
            bộ lập lịch (scheduler) chọn tiến trình nào được chạy tiếp. Mỗi lần đổi tiến trình là một lần chuyển ngữ cảnh (context switch).</p>
          <ul>
            <li><b>Arrival time (AT):</b> thời điểm tiến trình đến hàng đợi.</li>
            <li><b>Burst time (BT):</b> tổng thời gian cần CPU.</li>
            <li><b>Completion time (CT):</b> thời điểm hoàn thành.</li>
            <li><b>Turnaround (TAT)</b> = CT − AT.</li>
            <li><b>Waiting (WT)</b> = TAT − BT.</li>
            <li><b>Response (RT)</b> = lần chạy đầu tiên − AT.</li>
          </ul>
        </div>

        <div className="card">
          <h3>SRTF là gì?</h3>
          <p>SRTF (Shortest Remaining Time First) là phiên bản <b>có ngắt (preemptive)</b> của SJF. Tại mỗi thời điểm,
            CPU chạy tiến trình có <b>thời gian còn lại nhỏ nhất</b>. Khi có tiến trình mới đến và thời gian còn lại của nó
            nhỏ hơn tiến trình đang chạy, tiến trình đang chạy bị ngắt.</p>
          <ol>
            <li>Đưa các tiến trình có AT ≤ t vào hàng đợi sẵn sàng.</li>
            <li>Chọn tiến trình có remaining nhỏ nhất (hòa: đến trước chạy trước).</li>
            <li>Chạy 1 đơn vị thời gian, giảm remaining đi 1.</li>
            <li>Nếu remaining = 0 thì ghi CT; nếu chưa có tiến trình nào thì CPU idle.</li>
            <li>Lặp lại cho đến khi mọi tiến trình hoàn thành.</li>
          </ol>
        </div>

        <div className="card">
          <h3>Ví dụ</h3>
          <table className="plain results">
            <thead><tr><th>PID</th><th>AT</th><th>BT</th><th>CT</th><th>TAT</th><th>WT</th></tr></thead>
            <tbody>
              <tr><td>P1</td><td>0</td><td>8</td><td>17</td><td>17</td><td>9</td></tr>
              <tr><td>P2</td><td>1</td><td>4</td><td>5</td><td>4</td><td>0</td></tr>
              <tr><td>P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td>15</td></tr>
              <tr><td>P4</td><td>3</td><td>5</td><td>10</td><td>7</td><td>2</td></tr>
            </tbody>
          </table>
          <p className="hint">Gantt: P1 (0–1), P2 (1–5), P4 (5–10), P1 (10–17), P3 (17–26). Waiting trung bình = 6,5.</p>
        </div>

        <div className="card pros">
          <div>
            <h3>Ưu điểm</h3>
            <ul><li>Waiting time trung bình nhỏ nhất trong các thuật toán trên cùng dữ liệu.</li><li>Tiến trình ngắn được phục vụ rất nhanh.</li></ul>
          </div>
          <div>
            <h3>Nhược điểm</h3>
            <ul><li>Tiến trình dài có thể bị đói (starvation).</li><li>Nhiều chuyển ngữ cảnh.</li><li>Cần biết trước hoặc ước lượng burst time.</li></ul>
          </div>
        </div>
      </section>
    </div>
  );
}
