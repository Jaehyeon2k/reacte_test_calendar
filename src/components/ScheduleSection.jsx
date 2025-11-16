// src/components/ScheduleSection.jsx
import React, { useState } from "react";

function ScheduleSection({
  title,
  events,
  readOnly,
  onCreate,
  onUpdate,
  onDelete,
}) {
  // 폼 state
  const [form, setForm] = useState({ title: "", date: "", description: "" });
  const [editingId, setEditingId] = useState(null); // null이면 신규, 아니면 수정 중

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm({ title: "", date: "", description: "" });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.date) {
      alert("제목과 날짜를 입력하세요.");
      return;
    }

    if (!onCreate || readOnly) return;

    if (editingId === null) {
      // 새 일정 추가
      onCreate(form);
    } else if (onUpdate) {
      // 일정 수정
      onUpdate(editingId, form);
    }
    resetForm();
  };

  const handleEditClick = (ev) => {
    setEditingId(ev.id);
    setForm({
      title: ev.title,
      date: ev.date,
      description: ev.description || "",
    });
  };

  const handleDeleteClick = (id) => {
    if (!onDelete) return;
    onDelete(id);
    if (editingId === id) resetForm();
  };

  return (
    <section
      style={{
        border: "1px solid #eee",
        borderRadius: 8,
        padding: 16,
        marginTop: 16,
      }}
    >
      <h2>{title}</h2>

      {/* 리스트 렌더링 – Ch10 map + key */}
      {events.length === 0 ? (
        <p>등록된 일정이 없습니다.</p>
      ) : (
        <ul>
          {events.map((ev) => (
            <li key={ev.id} style={{ marginBottom: 8 }}>
              <strong>{ev.date}</strong> - {ev.title}
              {ev.description && <span> ({ev.description})</span>}
              {!readOnly && (
                <>
                  {" "}
                  <button type="button" onClick={() => handleEditClick(ev)}>
                    수정
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteClick(ev.id)}
                    style={{ marginLeft: 4 }}
                  >
                    삭제
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* 읽기 전용이 아니면 폼 표시 – 조건부 렌더링 */}
      {!readOnly && (
        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: 12,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <input
            type="text"
            name="title"
            placeholder="일정 제목"
            value={form.title}
            onChange={handleChange}
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
          <input
            type="text"
            name="description"
            placeholder="설명 (선택)"
            value={form.description}
            onChange={handleChange}
          />
          <div>
            <button type="submit">
              {editingId === null ? "추가" : "수정 완료"}
            </button>
            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                style={{ marginLeft: 8 }}
              >
                취소
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}

export default ScheduleSection;
