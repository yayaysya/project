import { supabase } from './supabase';

// 定义接口
interface GenerateImageRequest {
  imageData: string;
  poseSketch: string;
}

interface GenerateImageResponse {
  imageUrl: string;
  remainingCredits: number;
}

interface APIError {
  error: string;
  details?: string;
}

/**
 * 调用 Netlify Function 生成图片
 * @param imageData base64 编码的图片数据
 * @param poseSketch 姿势草图数据
 * @returns Promise<{imageUrl: string, remainingCredits: number}>
 */
export async function generateImage(
  imageData: string,
  poseSketch: string
): Promise<GenerateImageResponse> {
  try {
    // 1. 获取当前用户的会话和 JWT Token
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();

    if (sessionError) {
      throw new Error(`Failed to get user session: ${sessionError.message}`);
    }

    if (!session || !session.access_token) {
      throw new Error('User not authenticated. Please login first.');
    }

    // 2. 准备请求数据
    const requestBody: GenerateImageRequest = {
      imageData,
      poseSketch,
    };

    // 3. 调用 Netlify Function
    const response = await fetch('/.netlify/functions/generate-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.access_token}`,
      },
      body: JSON.stringify(requestBody),
    });

    // 4. 处理响应
    if (!response.ok) {
      const errorData: APIError = await response.json();
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    const responseData: GenerateImageResponse = await response.json();
    return responseData;

  } catch (error) {
    console.error('Error calling generate-image function:', error);
    throw error;
  }
}

/**
 * 检查用户是否已登录
 * @returns Promise<boolean>
 */
export async function isAuthenticated(): Promise<boolean> {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    return !!session;
  } catch (error) {
    console.error('Error checking authentication:', error);
    return false;
  }
}

/**
 * 获取当前用户的 JWT Token
 * @returns Promise<string | null>
 */
export async function getAuthToken(): Promise<string | null> {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    return session?.access_token || null;
  } catch (error) {
    console.error('Error getting auth token:', error);
    return null;
  }
}

/**
 * 通用的 API 调用函数（用于其他 Netlify Functions）
 * @param endpoint 函数端点路径
 * @param method HTTP 方法
 * @param body 请求体
 * @returns Promise<any>
 */
export async function callNetlifyFunction<T = any>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  body?: any
): Promise<T> {
  try {
    const token = await getAuthToken();

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      method,
      headers,
    };

    if (body && (method === 'POST' || method === 'PUT')) {
      config.body = JSON.stringify(body);
    }

    const response = await fetch(`/.netlify/functions/${endpoint}`, config);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    return await response.json();

  } catch (error) {
    console.error(`Error calling ${endpoint} function:`, error);
    throw error;
  }
}