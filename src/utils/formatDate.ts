// Shows the day as it was picked in Contentful, for example "October 5, 2023".
// GraphQL's formatString converts to UTC first, which can show the day before.
export const formatDate = (date: string): string =>
  new Date(date.slice(0, 10)).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
