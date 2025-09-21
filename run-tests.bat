@echo off
echo ========================================
echo DemoBlaze Test Suite Runner
echo ========================================
echo.

echo [1/3] Installing Playwright dependencies...
cd playwright
call npm install
if %errorlevel% neq 0 (
    echo Failed to install Playwright dependencies
    exit /b 1
)

echo.
echo [2/3] Installing Playwright browsers...
call npx playwright install
if %errorlevel% neq 0 (
    echo Failed to install Playwright browsers
    exit /b 1
)

echo.
echo [3/3] Running Playwright Tests...
call npm test
if %errorlevel% neq 0 (
    echo Playwright tests failed
    exit /b 1
)
cd ..

echo.
echo ========================================
echo All Tests Completed Successfully!
echo ========================================
echo.
echo Reports available at:
echo - Playwright: playwright/playwright-report/index.html
echo.
pause
