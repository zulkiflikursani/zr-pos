import { cookies } from "next/headers";
import { createClient } from "./utils/supabase/server";
import Home from "./home";
import LoginView from "./auth/LoginPage";
import { User as UserType } from "@supabase/supabase-js";

interface UserData extends UserType {
  name: string;
  role: string;
}

export default async function App() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.auth.getUser();
  const user: UserData | null = data?.user
    ? {
        ...data.user,
        name: data.user.email?.split("@")[0] || "User",
        role: "Admin", // Role hardcoded untuk demo, bisa diambil dari user_metadata atau tabel terpisah
      }
    : null;
  console.log("DEBUG USER:", data?.user);

  // 3. Cek jika tidak ada user (user belum login)
  if (error || !data?.user) {
    return <LoginView />;
  }

  // 4. Jika user ada, tampilkan halaman Home
  return <Home user={user} />;
}
