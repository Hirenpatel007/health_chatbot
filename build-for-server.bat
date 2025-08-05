@echo off
echo Building Mental Health Chatbot for deployment...
echo.

echo Installing dependencies...
npm install

echo.
echo Building production version...
npm run build

echo.
echo Build completed! 
echo.
echo Files ready for upload are in the 'dist' folder:
dir dist /b

echo.
echo Upload the contents of the 'dist' folder to your web server.
echo See deploy.md for detailed instructions.
pause
