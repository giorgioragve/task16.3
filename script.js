const rawCode = ' summer-sale-2026 ';

const trimmedCode = rawCode.trim();
const code = trimmedCode.toUpperCase();
const year = code.slice(-4);
const nextCode = code.replace(6,7);
const parts = code.split('-');

console.log(`კოდი: ${code} (${code.length} სიმბოლო)`);
console.log(`ფასდაკლებაა: ${code.includes('SALE')}`);
console.log(`წელი: ${year}`);
console.log(`ახალი კოდი: ${nextCode}`);
console.log(`ნაწილები: ${parts.length}`);