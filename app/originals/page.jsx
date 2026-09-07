import { redirect } from "next/navigation";

export default function OriginalsPage() {
  // /originals рүү ороход автоматаар /originals/experiences руу шилжүүлнэ
  redirect("/originals/experiences");
}