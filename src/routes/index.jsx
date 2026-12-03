import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Sponsors from "@/components/site/Sponsors";
import Speakers from "@/components/site/Speakers";
import Agenda from "@/components/site/Agenda";
import CallForPapers from "@/components/site/CallForPapers";
import Tickets from "@/components/site/Tickets";
import Venue from "@/components/site/Venue";
import Faq from "@/components/site/Faq";
import Footer from "@/components/site/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <About />
        <Sponsors preview />
        <Speakers preview />
        <Agenda preview />
        <CallForPapers preview />
        <Tickets />
        <Venue preview />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
