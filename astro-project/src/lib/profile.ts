import { supabase } from './supabase';

// 获取用户配置文件
export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }

  return data;
}

// 获取当前用户的配置文件
export async function getCurrentUserProfile() {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  return await getProfile(user.id);
}

// 更新用户积分
export async function updateCredits(userId: string, newCreditCount: number) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ credit_count: newCreditCount })
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error updating credits:', error);
    return null;
  }

  return data;
}

// 减少用户积分
export async function decrementCredits(userId: string, amount: number = 1) {
  const profile = await getProfile(userId);

  if (!profile) {
    throw new Error('Profile not found');
  }

  if (profile.credit_count < amount) {
    throw new Error('Insufficient credits');
  }

  return await updateCredits(userId, profile.credit_count - amount);
}

// 增加用户积分
export async function incrementCredits(userId: string, amount: number = 1) {
  const profile = await getProfile(userId);

  if (!profile) {
    throw new Error('Profile not found');
  }

  return await updateCredits(userId, profile.credit_count + amount);
}

// 检查用户是否有足够的积分
export async function hasSufficientCredits(userId: string, requiredCredits: number = 1) {
  const profile = await getProfile(userId);

  if (!profile) {
    return false;
  }

  return profile.credit_count >= requiredCredits;
}

// 创建或更新用户配置文件
export async function upsertProfile(profileData: {
  id: string;
  email: string;
  credit_count?: number;
}) {
  const { data, error } = await supabase
    .from('profiles')
    .upsert([profileData])
    .select()
    .single();

  if (error) {
    console.error('Error upserting profile:', error);
    return null;
  }

  return data;
}