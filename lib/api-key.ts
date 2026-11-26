"use client";

// 使用者自己的 Gemini 金鑰，只存在這台電腦的瀏覽器（localStorage，未加密）

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "gemini_api_key";
const CHANGE_EVENT = "gemini-api-key-change";

// 前端傳給 /interview 用的請求標頭名稱（app/interview/route.ts 要一致）
export const API_KEY_HEADER = "x-gemini-api-key";

function read() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return ""; // 瀏覽器封鎖儲存功能時，當作沒設定
  }
}

// 金鑰只會是不含空白的英數符號；混到中文或空白代表貼錯了
export function isValidKeyFormat(value: string) {
  return /^[\x21-\x7e]{1,200}$/.test(value);
}

// 儲存或清除，成功回傳 true。傳空字串代表清除
export function saveApiKey(value: string) {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, value);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return true;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange); // 其他分頁修改時
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// null = 還沒讀到（伺服器端畫面）；"" = 沒有設定
export function useApiKey() {
  return useSyncExternalStore<string | null>(subscribe, read, () => null);
}
