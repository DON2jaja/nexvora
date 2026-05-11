#!/data/data/com.termux/files/usr/bin/bash

# تشغيل الباك اند بالخلفية
cd ~/nexvora/backend && node server.js &

# تشغيل الفرونت
cd ~/nexvora && npm run dev -- --webpack
