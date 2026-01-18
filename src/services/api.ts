import { ApiResponse, Store, Document } from '../types';

const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL;

if (!WEBHOOK_URL) {
  console.error('VITE_WEBHOOK_URL is not configured. Please set it in your .env file.');
}

async function callWebhook<T = any>(body: Record<string, any>): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/png;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
}

export async function listStores(): Promise<Store[]> {
  const allStores: Store[] = [];
  let pageToken: string | undefined = undefined;

  // Loop through all pages until no more nextPageToken
  do {
    const response = await callWebhook<{ stores: Store[]; nextPageToken?: string }>({
      action: 'list_stores',
      ...(pageToken && { pageToken }),
    });

    if (!response.success) {
      throw new Error(response.error || 'Failed to list stores');
    }

    if (response.stores) {
      allStores.push(...response.stores);
    }

    pageToken = response.nextPageToken;
  } while (pageToken);

  return allStores;
}

export async function listDocuments(storeId: string): Promise<Document[]> {
  // Extract store ID from full name if needed (e.g., "fileSearchStores/123" -> "123")
  const id = storeId.includes('/') ? storeId.split('/').pop() || storeId : storeId;

  const allDocuments: Document[] = [];
  let pageToken: string | undefined = undefined;

  // Loop through all pages until no more nextPageToken
  do {
    const response = await callWebhook<{ documents: Document[]; nextPageToken?: string }>({
      action: 'list_docs',
      storeId: id,
      ...(pageToken && { pageToken }),
    });

    if (!response.success) {
      throw new Error(response.error || 'Failed to list documents');
    }

    if (response.documents) {
      allDocuments.push(...response.documents);
    }

    pageToken = response.nextPageToken;
  } while (pageToken);

  return allDocuments;
}

export async function createStore(displayName: string): Promise<Store> {
  const response = await callWebhook<{ store: Store }>({
    action: 'create_store',
    displayName,
  });

  if (!response.success || !response.store) {
    throw new Error(response.error || 'Failed to create store');
  }

  return response.store;
}

export async function uploadDocument(
  storeId: string,
  file: File
): Promise<any> {
  // Extract store ID from full name if needed
  const id = storeId.includes('/') ? storeId.split('/').pop() || storeId : storeId;

  const fileData = await fileToBase64(file);
  const fileName = file.name;
  const mimeType = file.type || 'application/octet-stream';

  const response = await callWebhook({
    action: 'upload',
    storeId: id,
    fileData,
    fileName,
    mimeType,
  });

  if (!response.success) {
    throw new Error(response.error || 'Failed to upload document');
  }

  return response.data;
}

export async function deleteStore(storeId: string): Promise<void> {
  // Extract store ID from full name if needed
  const id = storeId.includes('/') ? storeId.split('/').pop() || storeId : storeId;

  const response = await callWebhook({
    action: 'delete_store',
    storeId: id,
  });

  if (!response.success) {
    throw new Error(response.error || 'Failed to delete store');
  }
}

export async function deleteDocument(
  storeId: string,
  documentId: string
): Promise<void> {
  // Extract IDs from full names if needed
  const storeIdClean = storeId.includes('/') ? storeId.split('/').pop() || storeId : storeId;
  const docIdClean = documentId.includes('/') ? documentId.split('/').pop() || documentId : documentId;

  const response = await callWebhook({
    action: 'delete_doc',
    storeId: storeIdClean,
    documentId: docIdClean,
  });

  if (!response.success) {
    throw new Error(response.error || 'Failed to delete document');
  }
}

export async function chatWithStore(
  storeId: string,
  message: string
): Promise<string> {
  // Extract store ID from full name if needed
  const id = storeId.includes('/') ? storeId.split('/').pop() || storeId : storeId;

  const response = await callWebhook<{ answer: string }>({
    action: 'chat',
    storeId: id,
    message,
  });

  if (!response.success) {
    throw new Error(response.error || 'Failed to chat with store');
  }

  return response.answer || '';
}

