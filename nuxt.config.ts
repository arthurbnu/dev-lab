export default defineNuxtConfig({
 devtools: { enabled: true },

 modules: [
  "@nuxt/ui",
  "nuxt-icon",
  "@nuxtjs/google-fonts",
  "@nuxtjs/fontaine",
  "@nuxt/image",
  "@nuxt/content",
  "@nuxthq/studio",
  "@vueuse/nuxt",
  'nuxt-quasar-ui',
  '@formkit/auto-animate/nuxt',
  "@morev/vue-transitions/nuxt",
  'nuxt3-leaflet',
  "@nuxt/fonts",
 ],

 quasar: { 
   config: {
     brand: {
       primary: 'teal',
       secondary: '#26a69a',
       accent: '#9c27b0',

       dark: '#1d1d1d',

       positive: '#21BA45',
       negative: '#C10015',
       info: '#31CCEC',
       warning: '#F2C037'
     }
   },
},

 ui: {
   icons: ["heroicons", "lucide"],
 },

 app: {
   pageTransition: { name: "page", mode: "out-in" },
 },

 runtimeConfig: {
   supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
   supabaseUrl: process.env.SUPABASE_URL,
 },

 content: {
   highlight: {
     theme: "github-dark",
     langs : [
      'sparql',
     ]
   },
   csv: {
     delimeter: ';',
       // @ts-expect-error l'option réelle de csvtojson, absente du type de Nuxt Content
      delimiter: ';'
   }
 },

 googleFonts: {
   display: "swap",
   families: {
     Inter: [400, 500, 600, 700, 800, 900],
   },
 },

 compatibilityDate: "2024-12-17",
});