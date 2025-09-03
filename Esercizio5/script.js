function somma(...numeri) {
    return numeri.reduce((tot, n) => tot + n, 0);
}

console.log(somma(2, 3, 5)); // 10
