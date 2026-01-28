import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Charge explicitement les variables d'environnement depuis les fichiers .env
  const env = loadEnv(mode, process.cwd(), '');
  
  // Logs de debug pour vérifier le chargement des variables
  console.log('🔧 Configuration Vite chargée');
  console.log('📡 Mode:', mode);
  console.log('🌐 VITE_API_URL:', env.VITE_API_URL || '⚠️  NON DÉFINI - Vérifiez votre fichier .env');
  
  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    // Force Vite à exposer les variables d'environnement chargées
    define: {
      'import.meta.env.VITE_API_URL': JSON.stringify(env.VITE_API_URL),
    },
  };
});