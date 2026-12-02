
const title = '1984';
const author = 'J. Orwell';
const isAvailable = true;

function getBookInfo(title: string, author: string) : string {
    return `${title} - ${author}`;
}
const availability = (isAvailable: boolean): string => {
    return `${isAvailable ? 'Книга доступна' : 'Книга выдана'}`;
}

console.log(getBookInfo(title, author));
console.log(availability(true));
console.log(availability(false));