#!/usr/bin/env python3
"""
CodeVibe Solutions - Full Platform Launcher
Starts both backend and frontend servers
"""

import subprocess
import webbrowser
import time
import os
import sys
import threading
import http.server
import socketserver

def start_backend():
    """Start the Flask backend server"""
    print("🚀 Starting backend server on port 5002...")
    backend_path = os.path.join(os.path.dirname(__file__), "backend")
    subprocess.run([sys.executable, "app.py"], cwd=backend_path)

def start_frontend_server():
    """Start a simple HTTP server for the frontend"""
    print("🌐 Starting frontend server on port 8000...")
    frontend_path = os.path.join(os.path.dirname(__file__), "frontend")
    
    class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
        def end_headers(self):
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
            super().end_headers()
    
    # Change to frontend directory for serving files
    os.chdir(frontend_path)
    with socketserver.TCPServer(("", 8000), MyHTTPRequestHandler) as httpd:
        print("Frontend server running at http://localhost:8000")
        httpd.serve_forever()

def main():
    import sys
    
    print("🎓 CodeVibe Solutions - Full Platform")
    print("=" * 50)
    
    # Start backend in a separate thread
    backend_thread = threading.Thread(target=start_backend)
    backend_thread.daemon = True
    backend_thread.start()
    
    # Wait a moment for backend to start
    time.sleep(3)
    
    # Start frontend server in a separate thread
    frontend_thread = threading.Thread(target=start_frontend_server)
    frontend_thread.daemon = True
    frontend_thread.start()
    
    # Wait a moment for frontend server to start
    time.sleep(2)
    
    # Open browser
    print("🌐 Opening CodeVibe Solutions in browser...")
    webbrowser.open("http://localhost:8000")
    
    print("\n✨ CodeVibe Solutions is running!")
    print("🔗 Backend API: http://localhost:5002")
    print("🌐 Frontend: http://localhost:8000")
    print("\n🎯 Features to test:")
    print("   • All 7 programs should load")
    print("   • Filter tabs: All/Coding/GenAI/AWS")
    print("   • GenAI programs with purple styling")
    print("   • AWS certifications modal")
    print("   • Why Choose Us modal")
    print("\nPress Ctrl+C to stop both servers")
    
    try:
        # Keep main thread alive
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n👋 Shutting down CodeVibe Solutions...")

if __name__ == "__main__":
    main()