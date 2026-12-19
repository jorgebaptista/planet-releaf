import { redirect } from "next/navigation";

/** Keep old bookmarks working without asking visitors for credentials. */
export default function LoginPage() {
    redirect("/dashboard");
}
