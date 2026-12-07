"""Launcher for the Super Lanka Supermarket Management System web interface."""

import functools
import http.server
import pathlib
import socketserver
import threading
import webbrowser


def main():
    root = pathlib.Path(__file__).resolve().parent
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root))

    with socketserver.TCPServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        url = f"http://127.0.0.1:{port}/index.html"
        print("=============================================")
        print("  SUPER LANKA SUPERMARKET MANAGEMENT SYSTEM")
        print(f"  Serving web app at: {url}")
        print("  Press Ctrl+C to stop.")
        print("=============================================")

        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()
