import { redirect } from "next/navigation";

export default function SupportHome() {
  redirect("/user/dashboard/support/create");
}