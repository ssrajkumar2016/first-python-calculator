#!/usr/bin/env python3
"""
Simple Python Calculator
A basic calculator that performs arithmetic operations with an interactive menu.
"""

import math

def add(a, b):
    """Add two numbers."""
    return a + b

def subtract(a, b):
    """Subtract second number from first."""
    return a - b

def multiply(a, b):
    """Multiply two numbers."""
    return a * b

def divide(a, b):
    """Divide first number by second."""
    if b == 0:
        raise ValueError("Cannot divide by zero!")
    return a / b

def power(a, b):
    """Raise first number to the power of second."""
    return a ** b

def square_root(a):
    """Calculate square root of a number."""
    if a < 0:
        raise ValueError("Cannot calculate square root of negative number!")
    return math.sqrt(a)

def get_number(prompt):
    """Get a valid number from user input."""
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print("Please enter a valid number!")

def display_menu():
    """Display the calculator menu."""
    print("\n" + "="*40)
    print("      SIMPLE PYTHON CALCULATOR")
    print("="*40)
    print("1. Addition (+)")
    print("2. Subtraction (-)")
    print("3. Multiplication (*)")
    print("4. Division (/)")
    print("5. Power (^)")
    print("6. Square Root (√)")
    print("0. Exit")
    print("="*40)

def main():
    """Main function to run the calculator."""
    print("Welcome to the Simple Python Calculator!")
    
    while True:
        display_menu()
        
        try:
            choice = input("\nEnter your choice (0-6): ").strip()
            
            if choice == '0':
                print("\nThank you for using the calculator. Goodbye!")
                break
            
            elif choice == '1':  # Addition
                a = get_number("Enter first number: ")
                b = get_number("Enter second number: ")
                result = add(a, b)
                print(f"\nResult: {a} + {b} = {result}")
            
            elif choice == '2':  # Subtraction
                a = get_number("Enter first number: ")
                b = get_number("Enter second number: ")
                result = subtract(a, b)
                print(f"\nResult: {a} - {b} = {result}")
            
            elif choice == '3':  # Multiplication
                a = get_number("Enter first number: ")
                b = get_number("Enter second number: ")
                result = multiply(a, b)
                print(f"\nResult: {a} * {b} = {result}")
            
            elif choice == '4':  # Division
                a = get_number("Enter first number: ")
                b = get_number("Enter second number: ")
                try:
                    result = divide(a, b)
                    print(f"\nResult: {a} / {b} = {result}")
                except ValueError as e:
                    print(f"\nError: {e}")
            
            elif choice == '5':  # Power
                a = get_number("Enter base number: ")
                b = get_number("Enter exponent: ")
                result = power(a, b)
                print(f"\nResult: {a} ^ {b} = {result}")
            
            elif choice == '6':  # Square Root
                a = get_number("Enter number: ")
                try:
                    result = square_root(a)
                    print(f"\nResult: √{a} = {result}")
                except ValueError as e:
                    print(f"\nError: {e}")
            
            else:
                print("\nInvalid choice! Please enter a number between 0-6.")
            
            # Pause before showing menu again
            input("\nPress Enter to continue...")
            
        except KeyboardInterrupt:
            print("\n\nCalculator interrupted. Goodbye!")
            break
        except Exception as e:
            print(f"\nAn unexpected error occurred: {e}")
            input("Press Enter to continue...")

if __name__ == "__main__":
    main()
