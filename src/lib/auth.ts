import type { Session } from "@supabase/supabase-js";

import { supabase } from "@/lib/supabase";

export type UserProfile = {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
  status: string | null;
  roleName: string | null;
};

type AuthResult = { success: true } | { success: false; error: string };

export async function login(
  email: string,
  password: string,
): Promise<AuthResult> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}

export async function logout(): Promise<void> {
  await supabase.auth.signOut();
}

export async function getSession(): Promise<Session | null> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session;
}

export async function getCurrentProfile(): Promise<UserProfile | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, phone, avatar_url, status, role_id, roles(name)")
    .eq("id", user.id)
    .single();

  if (error) {
    throw error;
  }

  let roleName = extractRoleName(data.roles);

  if (!roleName && data.role_id) {
    const { data: roleRow, error: roleError } = await supabase
      .from("roles")
      .select("name")
      .eq("id", data.role_id)
      .single();

    if (roleError) {
      console.warn(
        "[auth] Could not read role — add RLS policy on public.roles. See supabase/rls-roles-read.sql",
        roleError.message,
      );
    } else {
      roleName = roleRow?.name ?? null;
    }
  }

  return {
    id: data.id,
    full_name: data.full_name,
    email: data.email,
    phone: data.phone,
    avatar_url: data.avatar_url,
    status: data.status,
    roleName,
  };
}

function extractRoleName(
  role: { name: string } | { name: string }[] | null,
): string | null {
  if (!role) {
    return null;
  }

  return Array.isArray(role) ? (role[0]?.name ?? null) : (role?.name ?? null);
}
