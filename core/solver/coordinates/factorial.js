// core/solver/coordinates/factorial.js

export const factorial = (n) => {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
};

// Precompute factorials up to 12
export const FACT = Array(13).fill(0).map((_, i) => factorial(i));