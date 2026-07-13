import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import SignupForm from "./SignupForm";

export default async function SignupPage() {
  const session = await getSession();
  if (session) {
    redirect(
      session.role === "founder" ? "/founder" : session.role === "investor" ? "/investor" : "/admin"
    );
  }
  return (
    <Suspense fallback={null}>
      <SignupForm />
    </Suspense>
  );
}
