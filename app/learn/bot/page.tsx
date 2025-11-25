import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

export default function SecurityBot() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Navigation />
      <main className="flex-grow pt-12">
        <iframe
          src="https://landbot.online/v3/H-3219199-SCXLWSCGKFFP3AXJ/index.html"
          className="w-full h-[80vh] border-0"
          title="Cybersecurity Awareness Bot"
        />
      </main>
      <Footer />
    </main>
  );
}