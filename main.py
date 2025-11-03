#!/usr/bin/env python3
"""
CodeVibe Solutions - Main Application Launcher
Launch the coding education platform
"""

import subprocess
import sys
import os
import webbrowser
import time
from threading import Thread

def install_dependencies():
    """Install required Python packages"""
    print("📦 Installing dependencies...")
    subprocess.run([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])

def start_backend():
    """Start the Flask backend server"""
    print("🚀 Starting backend server...")
    os.chdir("backend")
    subprocess.run([sys.executable, "app.py"])

def open_frontend():
    """Open the frontend in browser"""
    time.sleep(2)  # Wait for backend to start
    print("🌐 Opening frontend...")
    frontend_path = os.path.join(os.getcwd(), "frontend", "index.html")
    webbrowser.open(f"file://{frontend_path}")

def main():
    print("🎓 Welcome to CodeVibe Solutions!")
    print("=" * 50)
    print("Modern coding education platform")
    print("Inspired by Code Ninjas + Full Stack Academy")
    print("=" * 50)
    
    # Check if we should install dependencies
    if "--install" in sys.argv:
        install_dependencies()
        return
    
    # Start backend in a separate thread
    backend_thread = Thread(target=start_backend)
    backend_thread.daemon = True
    backend_thread.start()
    
    # Open frontend
    open_frontend()
    
    print("\n✨ CodeVibe Solutions is running!")
    print("Backend: http://localhost:5000")
    print("Frontend: Opening in browser...")
    print("\nPress Ctrl+C to stop the server")
    
    try:
        # Keep main thread alive
        backend_thread.join()
    except KeyboardInterrupt:
        print("\n👋 Thanks for using CodeVibe Solutions!")

if __name__ == "__main__":
    main()