'use server'

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(username: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { username }
  })

  if (!user || user.password !== password) {
    return { error: 'Неверный логин или пароль' }
  }

  const cookieStore = await cookies()
  cookieStore.set('userId', user.id, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })

  return { success: true }
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('userId')
  redirect('/login')
}