export default function toFixedDecimals(value, decimalPlaces) {
    // Convert the value to a number if it is not already
    const number = Number(value);
    
    // Check if the conversion is valid
    if (isNaN(number)) {
        throw new Error("Invalid input: Not a number");
    }

    // Use the toFixed method to format the number to the specified decimal places
    return number.toFixed(decimalPlaces);
};