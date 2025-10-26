#!/usr/bin/env python3
"""
Web Calculator Application
A Flask web application for the Python calculator with a modern UI.
"""

from flask import Flask, render_template, request, jsonify
import math

app = Flask(__name__)

class Calculator:
    """Calculator class with all arithmetic operations."""
    
    @staticmethod
    def add(a, b):
        """Add two numbers."""
        return a + b
    
    @staticmethod
    def subtract(a, b):
        """Subtract second number from first."""
        return a - b
    
    @staticmethod
    def multiply(a, b):
        """Multiply two numbers."""
        return a * b
    
    @staticmethod
    def divide(a, b):
        """Divide first number by second."""
        if b == 0:
            raise ValueError("Cannot divide by zero!")
        return a / b
    
    @staticmethod
    def power(a, b):
        """Raise first number to the power of second."""
        return a ** b
    
    @staticmethod
    def square_root(a):
        """Calculate square root of a number."""
        if a < 0:
            raise ValueError("Cannot calculate square root of negative number!")
        return math.sqrt(a)
    
    @staticmethod
    def percentage(a, b):
        """Calculate what percentage a is of b."""
        if b == 0:
            raise ValueError("Cannot calculate percentage with zero as base!")
        return (a / b) * 100

@app.route('/')
def index():
    """Render the main calculator page."""
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    """Handle calculation requests."""
    try:
        data = request.get_json()
        operation = data.get('operation')
        num1 = float(data.get('num1', 0))
        num2 = float(data.get('num2', 0))
        
        calc = Calculator()
        result = None
        
        if operation == 'add':
            result = calc.add(num1, num2)
        elif operation == 'subtract':
            result = calc.subtract(num1, num2)
        elif operation == 'multiply':
            result = calc.multiply(num1, num2)
        elif operation == 'divide':
            result = calc.divide(num1, num2)
        elif operation == 'power':
            result = calc.power(num1, num2)
        elif operation == 'sqrt':
            result = calc.square_root(num1)
        elif operation == 'percentage':
            result = calc.percentage(num1, num2)
        else:
            return jsonify({'error': 'Invalid operation'}), 400
        
        return jsonify({
            'result': result,
            'success': True
        })
        
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': 'An unexpected error occurred'}), 500

if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_ENV') != 'production'
    app.run(debug=debug, host='0.0.0.0', port=port)
