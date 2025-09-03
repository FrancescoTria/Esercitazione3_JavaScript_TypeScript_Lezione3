export function calcolaMedia(arr) {
    const somma = arr.reduce((t, n) => t + Number(n), 0);
    return somma / arr.length;
}
