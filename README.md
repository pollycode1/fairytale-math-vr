# เวทมนตร์นิทานคณิต (Magic of Fairytale Math)

เกมคณิตธีมนิทานสำหรับโทรศัพท์ใส่แว่น VR: เห็นโลกจริงผ่านกล้อง และใช้มือจีบนิ้วเพื่อกด ลาก วาง

- เกมอยู่ที่ `www/index.html` (three.js + MediaPipe Hand Landmarker ทำงานในแอปโดยไม่ต้องใช้เน็ต)
- แอป Android สร้างด้วย Capacitor ทุกครั้งที่ push เข้า `main` GitHub Actions จะสร้าง APK ให้ (ดูที่แท็บ Actions → Build APK → Artifacts)
- สร้างเองในเครื่อง: `npm ci && node scripts/copy-assets.js && npx cap sync android && cd android && ./gradlew assembleDebug`
