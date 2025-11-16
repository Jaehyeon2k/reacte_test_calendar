// src/components/EventList.jsx
export default function EventList({ events, readOnly, onEdit, onDelete }) {
  if (!events || events.length === 0) {
    return <p>등록된 일정이 없습니다.</p>;
  }

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th style={thStyle}>제목</th>
          <th style={thStyle}>날짜</th>
          <th style={thStyle}>내용</th>
          {!readOnly && <th style={thStyle}>관리</th>}
        </tr>
      </thead>
      <tbody>
        {events.map(ev => (
          <tr key={ev.id}>
            <td style={tdStyle}>{ev.title}</td>
            <td style={tdStyle}>{ev.date}</td>
            <td style={tdStyle}>{ev.description}</td>
            {!readOnly && (
              <td style={tdStyle}>
                <button onClick={() => onEdit(ev)}>수정</button>
                <button
                  style={{ marginLeft: 8 }}
                  onClick={() => onDelete(ev.id)}
                >
                  삭제
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const thStyle = {
  borderBottom: "1px solid #ccc",
  padding: "8px 4px",
  textAlign: "left",
};

const tdStyle = {
  borderBottom: "1px solid #eee",
  padding: "8px 4px",
};
