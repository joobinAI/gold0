export const toPersianDigits = (n: string | number): string => {
    const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return n
        .toString()
        .replace(/\d/g, (x) => farsiDigits[parseInt(x)]);
};

export const formatPrice = (price: number): string => {
    return toPersianDigits(price.toLocaleString('en-US'));
};
