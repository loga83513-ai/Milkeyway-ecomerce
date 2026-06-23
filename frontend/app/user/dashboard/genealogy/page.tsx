import { redirect } from "next/navigation";

export default function GenealogyHome() {
  redirect("/user/dashboard/genealogy/my-direct");
}