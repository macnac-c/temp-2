from flask import Flask, render_template
from flask_compress import Compress
from flask_caching import Cache

# Initialize the Flask application
app = Flask(__name__)
compress = Compress(app)

# Configure caching for the Flask application
# This is a simple, in-memory cache for a prototype.
cache = Cache(app, config={'CACHE_TYPE': 'simple'})

# Route to serve the main landing page.
@app.route("/")
@cache.cached(timeout=600)  # Cache this page for 10 minutes
def index():
    """Serves the main landing page of the website."""
    return render_template('index.html')

# This route serves the real-time routes page.
@app.route("/route")
def route_page():
    """Serves the page that shows active buses and trains."""
    return render_template('route.html')
    
# This is the new route for your bus page
@app.route("/bus")
def bus_page():
    """Serves the page that shows all available buses."""
    return render_template('bus.html')
    
# This is the new route for your train page
@app.route("/train")
def train_page():
    """Serves the page that shows all available trains."""
    return render_template('train.html')


if __name__ == "__main__":
    app.run(port=5000, debug=True)
