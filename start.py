#!/usr/bin/env python3
"""
CodeVibe Solutions - Quick Start Script
Simple way to launch the platform
"""

import os
import sys
import subprocess
import webbrowser
import time

def main():
    print("🎓 CodeVibe Solutions - Quick Start")
    print("=" * 40)
    
    # Install backend dependencies
    print("📦 Installing backend dependencies...")
    os.chdir("backend")
    subprocess.run([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"], 
                   capture_output=True)
    
    # Start Flask app
    print("🚀 Starting backend server...")
    flask_process = subprocess.Popen([sys.executable, "app.py"])
    
    # Wait a moment for server to start
    time.sleep(3)
    
    # Open frontend
    print("🌐 Opening frontend in browser...")
    frontend_path = os.path.abspath("../frontend/index.html")
    webbrowser.open(f"file://{frontend_path}")
    
    print("\n✨ CodeVibe Solutions is running!")
    print("🔗 Backend API: http://localhost:5000")
    print("🌐 Frontend: Opened in your browser")
    print("\n💡 Try these features:")
    print("   • Browse coding programs")
    print("   • Enroll in a course")
    print("   • Send a contact message")
    print("\nPress Ctrl+C to stop the server")
    
    try:
        flask_process.wait()
    except KeyboardInterrupt:
        print("\n👋 Shutting down CodeVibe Solutions...")
        flask_process.terminate()

if __name__ == "__main__":
    main()