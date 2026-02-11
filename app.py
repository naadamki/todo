from flask import Flask, jsonify, request, render_template
from task_manager import Manager 

app = Flask(__name__)
manager = Manager()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    return jsonify([t.to_dict() for t in manager.list_tasks()])

@app.route('/api/tasks', methods=['POST'])
def add_task():
    data = request.json
    manager.add_task(data['title'], data)
    return jsonify({"status": "success"}), 201

if __name__ == '__main__':
    app.run(debug=True)
