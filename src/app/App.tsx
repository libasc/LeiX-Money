import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BankingWithoutBorders } from './components/BankingWithoutBorders';
import { FeaturesGrid } from './components/FeaturesGrid';
import { FiatCrypto } from './components/FiatCrypto';
import { CardSection } from './components/CardSection';
import { UserPersonas } from './components/UserPersonas';
import { AppDownload } from './components/AppDownload';
import { Comparison } from './components/Comparison';
import { Security } from './components/Security';
import { Vision } from './components/Vision';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-black overflow-x-hidden transition-colors duration-300">
        <Header />
        <HeroSection />
        <BankingWithoutBorders />
        <FeaturesGrid />
        <FiatCrypto />
        <CardSection />
        <UserPersonas />
        <AppDownload />
        <Comparison />
        <Security />
        <Vision />
        <FinalCTA />
        <Footer />
      </div>
    </ThemeProvider>
  );
}
