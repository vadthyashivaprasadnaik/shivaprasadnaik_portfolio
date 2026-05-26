import os
from flask import Flask, render_template, request, jsonify, send_from_directory

app = Flask(__name__)



@app.route('/')
def index():
    return render_template('index.html')

@app.route('/contact', methods=['POST'])
def contact():
    try:
        data = request.get_json() if request.is_json else request.form
        
        name = data.get('name')
        email = data.get('email')
        subject = data.get('subject', 'No Subject')
        message = data.get('message')
        
        if not name or not email or not message:
            return jsonify({
                'success': False,
                'message': 'Please fill in all required fields (Name, Email, Message).'
            }), 400
            
        # Log the message to console / simulated database
        print(f"--- NEW INQUIRY RECEIVED ---")
        print(f"Name: {name}")
        print(f"Email: {email}")
        print(f"Subject: {subject}")
        print(f"Message: {message}")
        print(f"----------------------------")
        
        # Permanent storage: Save inquiry to a local JSON file in root folder
        import json
        from datetime import datetime
        
        inquiry_file = 'inquiries.json'
        new_inquiry = {
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'name': name,
            'email': email,
            'subject': subject,
            'message': message
        }
        
        inquiries = []
        if os.path.exists(inquiry_file):
            try:
                with open(inquiry_file, 'r', encoding='utf-8') as f:
                    inquiries = json.load(f)
            except Exception:
                inquiries = []
                
        inquiries.append(new_inquiry)
        
        try:
            with open(inquiry_file, 'w', encoding='utf-8') as f:
                json.dump(inquiries, f, indent=4, ensure_ascii=False)
            print(f"SUCCESS: Inquiry successfully logged to '{inquiry_file}'")
        except Exception as file_err:
            print(f"WARNING: Failed to write to {inquiry_file}: {str(file_err)}")
        
        return jsonify({
            'success': True,
            'message': f"Thank you, {name}! Your message has been received. Vadthya Shiva Prasad Naik will get back to you shortly."
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'message': f"An error occurred: {str(e)}"
        }), 500



if __name__ == '__main__':
    # Start the server locally
    app.run(debug=True, port=5000)
