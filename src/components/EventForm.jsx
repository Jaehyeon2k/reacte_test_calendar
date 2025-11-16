// src/components/EventForm.jsx
import { useEffect, useState } from "react";

export default function EventForm({ initial, onSubmit, onCancel }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  // initial 값이 바뀔 때마다 form에 반영 (수정 모드일 때)
  useEffect(() => {
    if (initial) {
      setTitle(initial.title || "");
      setDate(initial.date || "");
      setDescription(initial.description || "");
    } else {
      setTitle("");
      setDate("");
      setDescription("");
    }
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) {
      alert("제목과 날짜는 필수입니다.");
      return;
    }
    onSubmit({
      title: title.trim(),
      date,
      description: description.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div>
        <label>
          제목{" "}
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="예: 개강, 동아리 모임"
          />
        </label>
      </div>
      <div>
        <label>
          날짜{" "}
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          내용{" "}
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="일정에 대한 설명을 입력하세요."
            rows={3}
          />
        </label>
      </div>

      <div style={{ marginTop: 8 }}>
        <button type="submit">
          {initial ? "수정 완료" : "등록"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{ marginLeft: 8 }}
          >
            취소
          </button>
        )}
      </div>
    </form>
  );
}
