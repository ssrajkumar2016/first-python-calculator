# Python Calculator Web Application

A modern, responsive web calculator built with Flask and deployed on SAP BTP Cloud Foundry.

## Features

### 🧮 Calculator Operations
- **Basic Arithmetic**: Addition (+), Subtraction (-), Multiplication (×), Division (÷)
- **Advanced Operations**: Power (^), Square Root (√), Percentage (%)
- **Interactive Buttons**: Click-to-calculate interface
- **Manual Input**: Form-based calculation for complex operations

### 🎨 Modern UI/UX
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Beautiful Interface**: Modern gradient design with smooth animations
- **Real-time Display**: Live calculation results
- **Error Handling**: User-friendly error messages

### 📊 Additional Features
- **Calculation History**: Track all your calculations
- **Keyboard Support**: Use keyboard shortcuts for faster input
- **Local Storage**: History persists between sessions
- **Error Prevention**: Input validation and error handling

## Project Structure

```
first-python-calculator/
├── app.py                 # Flask web application
├── calculator.py          # Command-line calculator
├── requirements.txt       # Python dependencies
├── manifest.yml          # Cloud Foundry configuration
├── Procfile              # Process definition
├── .gitignore            # Git ignore rules
├── README.md             # This documentation
├── static/
│   ├── css/
│   │   └── style.css     # Modern CSS styling
│   └── js/
│       └── script.js     # Interactive JavaScript
└── templates/
    └── index.html        # Calculator interface
```

## Local Development

### Prerequisites
- Python 3.9+
- pip

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd first-python-calculator

# Install dependencies
pip install -r requirements.txt

# Run the application
python app.py
```

### Access the Application
Open your browser and go to: `http://localhost:5000`

## Cloud Foundry Deployment

### Prerequisites
- Cloud Foundry CLI
- SAP BTP account

### Deployment
```bash
# Login to SAP BTP
cf login -a https://api.cf.sap.hana.ondemand.com

# Deploy the application
cf push first-python-calculator
```

## Usage

### Button Calculator
1. Click number buttons to input values
2. Click operation buttons (+, -, ×, ÷, ^, √, %)
3. Click "=" to calculate the result
4. Use "C" to clear all, "CE" to clear current entry

### Manual Input
1. Enter numbers in the input fields
2. Select operation from dropdown
3. Click "Calculate" button

### Keyboard Shortcuts
- Numbers: 0-9
- Operations: +, -, *, /, ^
- Calculate: Enter or =
- Clear: Escape, C, or c
- Clear Entry: Backspace

## API Endpoints

### POST /calculate
Calculate mathematical operations.

**Request Body**:
```json
{
    "operation": "add|subtract|multiply|divide|power|sqrt|percentage",
    "num1": 10,
    "num2": 5
}
```

**Response**:
```json
{
    "result": 15,
    "success": true
}
```

## Technologies Used

- **Backend**: Flask (Python web framework)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Modern CSS with gradients and animations
- **Icons**: Font Awesome icons
- **Storage**: LocalStorage for history persistence
- **Deployment**: SAP BTP Cloud Foundry

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

Created as part of a Python calculator development project.

## Support

For issues and questions:
1. Check the [Issues](https://github.com/your-username/first-python-calculator/issues) page
2. Create a new issue if your problem isn't already reported
3. Provide detailed information about the issue

## Changelog

### Version 1.0.0
- Initial release
- Basic calculator functionality
- Modern responsive UI
- Cloud Foundry deployment support
- Calculation history
- Keyboard support