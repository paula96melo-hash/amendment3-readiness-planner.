import { createClient } from "./supabase.js";
const sb = createClient(window.SUPABASE_URL, window.SUPABASE_KEY);
const $ = id => document.getElementById(id);
window.getToken = async () => (await sb.auth.getSession()).data.session?.access_token || null;
let mode = "in";

function setMode(m) {
  mode = m;
  $("authTitle").textContent = m === "in" ? "Sign in" : "Create your account";
  $("authGo").textContent = m === "in" ? "Sign in" : "Create account";
  $("authSwitch").textContent = m === "in" ? "No account yet? Create one" : "Already have an account? Sign in";
  $("authMsg").textContent = "";
}
let guest = false;
async function showFor(session) {
  const loggedIn = !!session || guest;
  $("login").hidden = loggedIn;
  $("app").hidden = !loggedIn;
  $("userbar").hidden = !loggedIn;
  if (!loggedIn) return;
  if (!session) { $("who").textContent = "Guest"; $("role").textContent = "Viewing the demo"; $("signout").textContent = "Back to sign in"; return; }
  $("signout").textContent = "Sign out";
  $("who").textContent = session.user.email;
  const { data } = await sb.from("profiles").select("role").eq("id", session.user.id).maybeSingle();
  $("role").textContent = data?.role === "super_admin" ? "Super admin" : "Staff";
}
$("authSwitch").onclick = () => setMode(mode === "in" ? "up" : "in");
$("authForm").onsubmit = async e => {
  e.preventDefault();
  const email = $("email").value.trim(), password = $("password").value;
  $("authMsg").textContent = "Please wait...";
  if (mode === "up") {
    const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.href } });
    $("authMsg").textContent = error ? error.message
      : data.session ? "" : "Account created. Check your email and click the confirmation link, then sign in.";
  } else {
    const { error } = await sb.auth.signInWithPassword({ email, password });
    $("authMsg").textContent = error ? error.message : "";
  }
};
$("guest").onclick = () => { guest = true; showFor(null); };
$("signout").onclick = async () => { guest = false; await sb.auth.signOut(); const { data } = await sb.auth.getSession(); showFor(data.session); };
sb.auth.onAuthStateChange((_ev, session) => showFor(session));
sb.auth.getSession().then(({ data }) => showFor(data.session));
setMode("in");
