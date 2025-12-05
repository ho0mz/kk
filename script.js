//1
const containsChar = (str, char) => {
    return str.includes(char);
};

console.log(containsChar('hello', 'e'));
console.log(containsChar('world', 'z'));
console.log(containsChar('Hello', 'h'));

//2
const reverse = (str) => {
    return str.split('').reverse().join('');
};

console.log(reverse('listen'));
console.log(reverse('hello'));

//3
const wordsToRegister = (str) => {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        result += (i % 2 === 0) ? str[i].toLowerCase() : str[i].toUpperCase();
    }
    return result;
};

console.log(wordsToRegister('hello'));
console.log(wordsToRegister('test test'));

//4
const sumOfDigitsInString = (str) => {
    let sum = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] >= '0' && str[i] <= '9') {
            sum += parseInt(str[i]);
        }
    }
    return sum;
}

console.log(sumOfDigitsInString('abc123'));
console.log(sumOfDigitsInString('5 apples and 3 oranges'));

//5
const checkChars = (str, target, replacement) => {
    if (!str.includes(target)) {r
        return 'Error';
    }
    return str.split(target).join(replacement);
};

console.log(checkChars('Test!', '!', '?'));
console.log(checkChars('Hello world', 'a', 'b'));
console.log(checkChars('hexlet', 'e', 'o'));