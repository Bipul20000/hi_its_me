#!/bin/bash

# Kill any process on port 8000
lsof -ti:8000 | xargs kill -9 2>/dev/null

# Start Backend
echo "Starting Backend..."
uvicorn app.backend.main:app --reload --port 8000 &
BACKEND_PID=$!

# Start Frontend
echo "Starting Frontend..."
cd app/frontend
npm run dev &
FRONTEND_PID=$!

# Trap cleanup
trap "kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT SIGTERM

wait
