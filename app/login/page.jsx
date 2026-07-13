import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  const session = await getSession();
  if (session) {
    redirect(
      session.role === "founder" ? "/founder" : session.role === "investor" ? "/investor" : "/admin"
    );
  }
  return <LoginForm />;
}
