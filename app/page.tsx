import Header from "@/components/Header";
import Gallery from "@/components/Gallery"; // Хаалтгүй default import байгаа эсэхээ шалгаарай

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Gallery />
    </main>
  );
}