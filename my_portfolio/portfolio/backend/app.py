from flask import Flask, send_from_directory, request, jsonify
import os

# Serve the frontend from the sibling rontend/ directory
app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), '..', 'frontend'),
            template_folder=os.path.join(os.path.dirname(__file__), '..', 'frontend'))


@app.route('/')
def index():
    # Serve the main index.html
    return app.send_static_file('index.html')


@app.route('/<path:path>')
def static_proxy(path):
    # Serve static files (css, js, images, resume.pdf, etc.) from frontend/
    return app.send_static_file(path)


@app.route('/api/contact', methods=['POST'])
def contact():
    # Example contact endpoint — replace with your email sending or storage logic
    data = request.get_json() or request.form
    name = data.get('name')
    email = data.get('email')
    message = data.get('message')
    # Minimal validation
    if not name or not email or not message:
        return jsonify({'status': 'error', 'message': 'Missing fields'}), 400
    # In a real app, send email or store message here.
    return jsonify({'status': 'ok', 'message': 'Received'}), 200


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)

