#!/usr/bin/env python3
"""
Quick test script for CodeVibe Solutions platform
"""

import subprocess
import webbrowser
import time
import os

def main():
    print("🎓 Testing CodeVibe Solutions Platform")
    print("=" * 50)
    
    # Start the backend server
    print("🚀 Starting backend server...")
    backend_process = subprocess.Popen(
        ["python", "backend/app.py"],
        cwd=os.getcwd()
    )
    
    # Wait for server to start
    time.sleep(3)
    
    # Open the frontend
    print("🌐 Opening frontend...")
    frontend_path = os.path.abspath("frontend/index.html")
    webbrowser.open(f"file://{frontend_path}")
    
    print("\n✨ CodeVibe Solutions is running!")
    print("🔗 Backend: http://localhost:5001")
    print("🌐 Frontend: Opened in browser")
    print("\n🎯 Test these features:")
    print("   • Click 'Why Choose Us?' in navigation")
    print("   • Click 'View Details' on AWS Certifications")
    print("   • Filter programs (All/Coding/AWS)")
    print("   • Try enrolling in a program")
    print("\nPress Ctrl+C to stop")
    
    try:
        backend_process.wait()
    except KeyboardInterrupt:
        print("\n👋 Shutting down...")
        backend_process.terminate()

if __name__ == "__main__":
    main()