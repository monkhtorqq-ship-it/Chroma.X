/* ============================================================
   FONTS
   ============================================================ */
   @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500&display=swap');

   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   
   /* ============================================================
      BASE / GLOBAL (Art Partner Minimalist Style)
      ============================================================ */
   :root {
     --bg-color: #ffffff;
     --text-color: #000000;
   }
   
   html, body {
     background-color: var(--bg-color);
     color: var(--text-color);
     font-family: 'Inter', sans-serif;
     margin: 0;
     padding: 0;
     box-sizing: border-box;
     overflow-x: hidden;
     scroll-behavior: smooth;
   }
   
   /* Serif Фонт тохируулга (Гарчиг болон Логонд зориулав) */
   .font-serif, .serif {
     font-family: 'Cormorant Garamond', Georgia, serif;
   }
   
   /* Скроллбар цэвэрлэх */
   ::-webkit-scrollbar {
     width: 5px;
   }
   ::-webkit-scrollbar-track {
     background: #ffffff;
   }
   ::-webkit-scrollbar-thumb {
     background: #e5e5e5;
   }
   ::-webkit-scrollbar-thumb:hover {
     background: #000000;
   }