// Void Editor Test File
console.log('Hello, Void Editor!');

function greetUser(name) {
    return `Hello, ${name}! Welcome to Void Editor.`;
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
