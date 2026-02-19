import json
import os

# Function to load data to avoid global scope issues during refresh (optional but good practice)
def load_portfolio_data():
    try:
        current_dir = os.path.dirname(os.path.abspath(__file__))
        json_path = os.path.join(current_dir, 'portfolio_data.json')
        with open(json_path, 'r') as f:
            return json.load(f)
    except Exception as e:
        print(f"Error loading portfolio data: {e}")
        return {}

resume_data = load_portfolio_data()
