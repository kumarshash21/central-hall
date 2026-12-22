"use client";
import { useActionState } from "react";
import { login } from "@/app/actions";
import { RobotScene } from "@/components/Robots";

export default function Login() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <main className="wrap narrow">
      <span className="brand"><img src="/greyorange-logo.png" alt="GreyOrange" width={284} height={62} className="brand-logo" /><span className="brand-sep" aria-hidden /><span className="brand-name">Support Portal</span></span>
      <RobotScene />
      <h1>Welcome back.</h1>
      <form action={action} className="form">
        <label>Password<input name="password" type="password" required autoFocus /></label>
        {state?.error && <p className="err">{state.error}</p>}
        <button className="btn" disabled={pending} style={{ justifyContent: "center" }}>{pending ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}
