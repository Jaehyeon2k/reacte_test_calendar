// src/App.jsx
import { useEffect, useState } from "react";
import { auth } from "./firebase";

// firebase 라이브러리 
import {
  onAuthStateChanged,              // 로그인 상태에 따라 callback 함수 호출
  signInWithEmailAndPassword,      // 로그인 요청 (email 형식)
  createUserWithEmailAndPassword,  // 회원가입 요청 (email 형식)
  signOut,                         // 로그아웃
} from "firebase/auth";

import {
  getAllEvents,
  createEventApi,
  updateEventApi,
  deleteEventApi,
} from "./services/api";

import AuthPanel from "./components/AuthPanel";
import ScheduleSection from "./components/ScheduleSection";

function App() {
  // ==== 1. 로그인 상태 (state + useEffect) ====
  const [user, setUser] = useState(null);

  useEffect(() => {
    // 교재 7장 useEffect + 6장 생명주기 개념
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setUser(fbUser || null);
    });
    return () => unsubscribe();
  }, []);

  // ==== 2. 일정 상태 ====
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // 처음 한 번만 일정 가져오기
  useEffect(() => {
    async function fetchEvents() {
      try {
        const data = await getAllEvents();
        setEvents(data);
      } catch (e) {
        console.error(e);
        alert("일정을 불러오는 중 오류가 발생했습니다.");
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  // 학교 일정 / 내 일정 분리 (교재 10장 리스트 + 필터)
  const schoolEvents = events.filter((ev) => ev.type === "SCHOOL");
  const myEvents = user
    ? events.filter((ev) => ev.type === "MY" && ev.userId === user.uid)
    : [];

  // ==== 3. Auth 관련 함수들 (이벤트 핸들러) ====
  async function handleLogin(email, password) {
    await signInWithEmailAndPassword(auth, email, password);
  }

  async function handleSignUp(email, password) {
    await createUserWithEmailAndPassword(auth, email, password);
  }

  async function handleLogout() {
    await signOut(auth);
  }

  // ==== 4. 일정 CRUD (내 일정만) ====
  const requireLogin = () => {
    if (!user) {
      alert("로그인이 필요합니다.");
      return false;
    }
    return true;
  };

  async function handleCreateMyEvent(form) {
    if (!requireLogin()) return;
    try {
      const newEvent = await createEventApi({
        ...form,
        type: "MY",
        userId: user.uid,
      });
      setEvents((prev) => [...prev, newEvent]);
    } catch (e) {
      console.error(e);
      alert("내 일정을 추가하는 중 오류가 발생했습니다.");
    }
  }

  async function handleUpdateMyEvent(id, form) {
    if (!requireLogin()) return;
    const target = events.find((ev) => ev.id === id);
    if (!target || target.userId !== user.uid) {
      alert("본인 일정만 수정할 수 있습니다.");
      return;
    }

    try {
      const updated = await updateEventApi(id, {
        ...target,
        ...form,
        type: "MY",
        userId: user.uid,
      });
      setEvents((prev) => prev.map((ev) => (ev.id === id ? updated : ev)));
    } catch (e) {
      console.error(e);
      alert("내 일정을 수정하는 중 오류가 발생했습니다.");
    }
  }

  async function handleDeleteMyEvent(id) {
    if (!requireLogin()) return;
    const target = events.find((ev) => ev.id === id);
    if (!target || target.userId !== user.uid) {
      alert("본인 일정만 삭제할 수 있습니다.");
      return;
    }
    if (!window.confirm("정말 삭제하시겠습니까?")) return;

    try {
      await deleteEventApi(id);
      setEvents((prev) => prev.filter((ev) => ev.id !== id));
    } catch (e) {
      console.error(e);
      alert("내 일정을 삭제하는 중 오류가 발생했습니다.");
    }
  }

  // ==== 5. 렌더링 (교재 9장 조건부 렌더링 사용) ====
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <h1>학사일정 관리</h1>

      {/* 로그인 / 회원가입 영역 – Toolbar / Form 예제 스타일 */}
      <AuthPanel
        user={user}
        onLogin={handleLogin}
        onSignUp={handleSignUp}
        onLogout={handleLogout}
      />

      {loading && <p>일정을 불러오는 중...</p>}

      {/* 전체 학사일정 – 읽기만 */}
      <ScheduleSection
        title="전체 학사일정"
        events={schoolEvents}
        readOnly={true}
      />

      {/* 내 일정 – 로그인 여부에 따라 조건부 렌더링 */}
      <div style={{ marginTop: 24 }}>
        {user ? (
          <ScheduleSection
            title="내 일정"
            events={myEvents}
            readOnly={false}
            onCreate={handleCreateMyEvent}
            onUpdate={handleUpdateMyEvent}
            onDelete={handleDeleteMyEvent}
          />
        ) : (
          <>
            <h2>내 일정</h2>
            <p>내 일정을 관리하려면 먼저 로그인하세요.</p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
