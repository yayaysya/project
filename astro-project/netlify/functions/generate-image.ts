import { Handler, HandlerContext, HandlerEvent } from '@netlify/functions';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

// 定义接口
interface GenerateImageRequest {
  imageData: string;
  poseSketch: string;
}

interface GenerateImageResponse {
  imageUrl: string;
  remainingCredits: number;
}

interface NanoBananaAPIRequest {
  imageData: string;
  poseSketch: string;
}

interface NanoBananaAPIResponse {
  imageUrl: string;
  success: boolean;
  message?: string;
}

// 创建 Supabase 客户端
function createSupabaseClient(): SupabaseClient {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error('Missing Supabase environment variables');
  }

  return createClient(supabaseUrl, supabaseServiceKey);
}

// 获取用户配置文件
async function getUserProfile(supabase: SupabaseClient, userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('credit_count')
    .eq('id', userId)
    .single();

  if (error) {
    throw new Error(`Failed to fetch user profile: ${error.message}`);
  }

  return data;
}

// 更新用户积分
async function updateUserCredits(supabase: SupabaseClient, userId: string, newCredits: number) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ credit_count: newCredits, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select('credit_count')
    .single();

  if (error) {
    throw new Error(`Failed to update user credits: ${error.message}`);
  }

  return data;
}

// 调用 Nano Banana API
async function callNanoBananaAPI(imageData: string, poseSketch: string): Promise<string> {
  const apiKey = process.env.NANO_BANANA_API_KEY;

  if (!apiKey) {
    throw new Error('Missing NANO_BANANA_API_KEY environment variable');
  }

  const requestBody: NanoBananaAPIRequest = {
    imageData,
    poseSketch,
  };

  const response = await fetch('https://api.nanobanana.com/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Nano Banana API error: ${response.status} - ${errorText}`);
  }

  const responseData: NanoBananaAPIResponse = await response.json();

  if (!responseData.success || !responseData.imageUrl) {
    throw new Error(`Nano Banana API returned unsuccessful response: ${responseData.message || 'Unknown error'}`);
  }

  return responseData.imageUrl;
}

// 主要的处理器函数
const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
  try {
    // 1. 确保请求是 POST 方法
    if (event.httpMethod !== 'POST') {
      return {
        statusCode: 405,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
        body: JSON.stringify({ error: 'Method not allowed. Please use POST.' }),
      };
    }

    // 2. 验证用户身份
    const user = context.clientContext?.user;

    if (!user || !user.sub) {
      return {
        statusCode: 401,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
        body: JSON.stringify({ error: 'Unauthorized. Please login first.' }),
      };
    }

    const userId = user.sub;

    // 3. 解析请求体
    if (!event.body) {
      return {
        statusCode: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
        body: JSON.stringify({ error: 'Request body is required.' }),
      };
    }

    let requestBody: GenerateImageRequest;
    try {
      requestBody = JSON.parse(event.body);
    } catch (error) {
      return {
        statusCode: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
        body: JSON.stringify({ error: 'Invalid JSON in request body.' }),
      };
    }

    // 验证请求数据
    if (!requestBody.imageData || !requestBody.poseSketch) {
      return {
        statusCode: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
        body: JSON.stringify({ error: 'imageData and poseSketch are required.' }),
      };
    }

    // 4. 连接 Supabase 并查询用户积分
    const supabase = createSupabaseClient();
    const userProfile = await getUserProfile(supabase, userId);

    // 5. 检查积分额度
    if (userProfile.credit_count <= 0) {
      return {
        statusCode: 403,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
        body: JSON.stringify({ error: '额度不足' }),
      };
    }

    // 6. 调用外部 AI API
    let imageUrl: string;
    try {
      imageUrl = await callNanoBananaAPI(requestBody.imageData, requestBody.poseSketch);
    } catch (error) {
      console.error('Nano Banana API error:', error);
      return {
        statusCode: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
        body: JSON.stringify({ error: 'Failed to generate image. Please try again later.' }),
      };
    }

    // 7. 扣除用户积分
    const newCredits = userProfile.credit_count - 1;
    const updatedProfile = await updateUserCredits(supabase, userId, newCredits);

    // 8. 返回成功响应
    const response: GenerateImageResponse = {
      imageUrl,
      remainingCredits: updatedProfile.credit_count,
    };

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
      body: JSON.stringify(response),
    };

  } catch (error) {
    console.error('Function error:', error);
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
      body: JSON.stringify({
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
    };
  }
};

export { handler };