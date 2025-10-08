// Auto-open test.js file when Void Editor starts
const fs = require('fs');
const path = require('path');

// Ensure test.js exists
const testFile = path.join(__dirname, 'test.js');
if (!fs.existsSync(testFile)) {
    const content = `// Void Editor Test File
console.log('Hello, Void Editor!');

function greetUser(name) {
    return \`Hello, \${name}! Welcome to Void Editor.\`;
}

const user = 'Developer';
const message = greetUser(user);
console.log(message);

// Test different language features
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log('Doubled numbers:', doubled);

// Test object
const person = {
    name: 'Void Editor User',
    age: 25,
    skills: ['JavaScript', 'TypeScript', 'VS Code']
};

console.log('Person:', person);

// Test async function
async function fetchData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ data: 'Async data loaded!' });
        }, 1000);
    });
}

fetchData().then(result => {
    console.log(result.data);
});

// Test class
class Calculator {
    add(a, b) {
        return a + b;
    }

    multiply(a, b) {
        return a * b;
    }
}

const calc = new Calculator();
console.log('2 + 3 =', calc.add(2, 3));
console.log('4 * 5 =', calc.multiply(4, 5));`;

    fs.writeFileSync(testFile, content);
    console.log('test.js created successfully');
}

console.log('Void Editor auto-open script loaded');
