#!/bin/bash

echo "========================================"
echo "DemoBlaze Test Suite Runner"
echo "========================================"
echo

echo "[1/3] Installing Playwright dependencies..."
cd playwright
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install Playwright dependencies"
    exit 1
fi

echo
echo "[2/3] Installing Playwright browsers..."
npx playwright install
if [ $? -ne 0 ]; then
    echo "Failed to install Playwright browsers"
    exit 1
fi

echo
echo "[3/3] Running Playwright Tests..."
npm test
if [ $? -ne 0 ]; then
    echo "Playwright tests failed"
    exit 1
fi
cd ..

echo
echo "========================================"
echo "All Tests Completed Successfully!"
echo "========================================"
echo
echo "Reports available at:"
echo "- Playwright: playwright/playwright-report/index.html"
echo
