// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000",
});

// 전체 일정 조회
export async function getAllEvents() {
  const res = await api.get("/events");
  return res.data;
}

// 일정 생성
export async function createEventApi(data) {
  const res = await api.post("/events", data);
  return res.data;
}

// 일정 수정
export async function updateEventApi(id, data) {
  const res = await api.put(`/events/${id}`, data);
  return res.data;
}

// 일정 삭제
export async function deleteEventApi(id) {
  await api.delete(`/events/${id}`);
}
