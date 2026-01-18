export interface Store {
  name: string;
  displayName?: string;
  [key: string]: any;
}

export interface Document {
  name: string;
  displayName?: string;
  mimeType?: string;
  createTime?: string;
  updateTime?: string;
  [key: string]: any;
}

export interface ApiResponse<T = any> {
  success: boolean;
  action?: string;
  stores?: Store[];
  documents?: Document[];
  store?: Store;
  data?: T;
  message?: string;
  error?: string;
  answer?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

