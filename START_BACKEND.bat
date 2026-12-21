@echo off
cd /d "%~dp0backend"
echo Starting Spring Boot backend on http://localhost:8081 ...
mvn spring-boot:run
pause
