export default function formatMonthYear(value) {
    // Split the input value into month and year parts
    const [month, year] = value?.split('/');

    // Array of abbreviated month names
    const months = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    // Convert month string to a number and adjust for zero-based index
    const monthIndex = parseInt(month, 10) - 1;

    // Get the abbreviated month name and last two digits of the year
    const formattedMonth = months[monthIndex];
    const formattedYear = year?.slice(-2);

    // Return the final formatted string
    return `${formattedMonth}'${formattedYear}`;
};
