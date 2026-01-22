#!/bin/bash

echo "Starting local server..."
echo ""
echo "Choose server type:"
echo "1. Python (if installed)"
echo "2. Node.js http-server (if installed)"
echo "3. PHP (if installed)"
echo ""
read -p "Enter choice (1-3): " choice

case $choice in
    1)
        echo "Starting Python server on http://localhost:8000"
        python3 -m http.server 8000
        ;;
    2)
        echo "Starting Node.js server on http://localhost:8080"
        npx http-server -p 8080 -o
        ;;
    3)
        echo "Starting PHP server on http://localhost:8000"
        php -S localhost:8000
        ;;
    *)
        echo "Invalid choice. Starting Python server by default..."
        python3 -m http.server 8000
        ;;
esac
