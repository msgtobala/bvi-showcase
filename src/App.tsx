import { Toaster } from "sonner";
import { Header } from "@/components/layout/Header";
import { ServicePage } from "@/components/pages/ServicePage";
import { ServiceProvider } from "@/contexts/ServiceContext";
import { useTheme } from "@/contexts/ThemeContext";

function AppContent() {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-0 py-10">
        <ServicePage />
      </main>
      <Toaster
        position="top-right"
        richColors
        closeButton
        theme={theme}
      />
    </div>
  );
}

function App() {
  return (
    <ServiceProvider>
      <AppContent />
    </ServiceProvider>
  );
}

export default App;
