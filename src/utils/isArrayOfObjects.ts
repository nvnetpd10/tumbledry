export default function isArrayOfObjects(arr: any[]): boolean {
    return Array.isArray(arr) && arr.every(item => typeof item === 'object' && item !== null && !Array.isArray(item));
};