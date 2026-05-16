@echo off
:main_menu
cls
echo ========================================
echo        WELCOME TO OUR LIBRARY
echo ========================================
echo 1. Open Library Website
echo 2. Show Project Files (OS Data)
echo 3. Exit
echo ========================================
set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    start mind.html
    goto main_menu
)

if "%choice%"=="2" (
    dir
    pause
    goto main_menu
)

if "%choice%"=="3" (
    exit
)

goto main_menu