// Firebase 설정 파일
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase 설정 정보
const firebaseConfig = {
  // 키를 저장소에 직접 적지 않습니다. Vercel 환경변수 VITE_FIREBASE_API_KEY 에 등록하세요.
  apiKey: (import.meta as any).env.VITE_FIREBASE_API_KEY || '',
  authDomain: "jjh-3fire.firebaseapp.com",
  projectId: "jjh-3fire",
  storageBucket: "jjh-3fire.firebasestorage.app",
  messagingSenderId: "640057961858",
  appId: "1:640057961858:web:a11ff5e5c4f98c3455b39b"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);

// Firestore 데이터베이스 내보내기
export const db = getFirestore(app);

// Firebase Storage 내보내기
export const storage = getStorage(app);

export default app;
