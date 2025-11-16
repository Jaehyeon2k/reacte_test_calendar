// src/components/AuthPanel.jsx
import React, { useState } from "react";

function AuthPanel({ user, onLogin, onSignUp, onLogout }) {
  // 교재 7장 useState 사용
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [form, setForm] = useState({ email: "", password: "" });

  // 폼 입력 (제어 컴포넌트 – Ch11)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // 버튼 클릭 (이벤트 핸들링 – Ch8)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = form;
    if (!email || !password) {
      alert("이메일과 비밀번호를 입력하세요.");
      return;
    }

    try {
      if (mode === "login") {
        await onLogin(email, password);
        alert("로그인 성공");
      } else {
        await onSignUp(email, password);
        alert("회원가입 성공");
      }
      setForm({ email: "", password: "" });
    } catch (err) {
      console.error(err);
      alert("인증 중 오류: " + err.message);
    }
  };

  // 조건부 렌더링 – 로그인 여부에 따라 다른 JSX (Ch9 Toolbar 예제 느낌)
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 16,
        marginBottom: 20,
      }}
    >
      <h2>계정</h2>

      {user ? (
        // 이미 로그인된 경우
        <div>
          <p>
            현재 로그인: <strong>{user.email}</strong>
          </p>
          <button onClick={onLogout}>로그아웃</button>
        </div>
      ) : (
        // 로그인 안 된 경우 – 로그인 / 회원가입 토글
        <>
          <div style={{ marginBottom: 8 }}>
            <button
              type="button"
              onClick={() => setMode("login")}
              disabled={mode === "login"}
            >
              로그인
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              disabled={mode === "signup"}
              style={{ marginLeft: 8 }}
            >
              회원가입
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", gap: 8, alignItems: "center" }}
          >
            <input
              type="email"
              name="email"
              placeholder="이메일"
              value={form.email}
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="비밀번호"
              value={form.password}
              onChange={handleChange}
            />
            <button type="submit">
              {mode === "login" ? "로그인" : "회원가입"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default AuthPanel;
