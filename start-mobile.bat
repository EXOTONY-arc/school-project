@echo off
cd /d "%~dp0"
start "Xeofy Vite" cmd /k "npm.cmd run dev"
start "Xeofy API" cmd /k "npm.cmd run server"
start "Xeofy AI" cmd /k "npm.cmd run fastapi"
echo Xeofy is starting. Open http://192.168.10.2:5173 or http://10.61.51.166:5173 on the phone.
