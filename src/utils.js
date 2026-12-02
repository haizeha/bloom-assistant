// YYYY-MM-DD
export function today() {
    return new Date().toLocaleDateString('en-CA');
  }
  
  // how many days have passed
  export function daysSince(dateStr) {
    const start = new Date(dateStr + 'T00:00');
    const now = new Date();
    return Math.floor((now - start) / (1000 * 60 * 60 * 24));
  }
  
  // colors
  export const COLORS = {
    red: '#b8323f',
    pink: '#e48a9a',
    white: '#fbf8f1',
    yellow: '#e8c35a',
    orange: '#e08a4f',
    purple: '#8e6fa6',
    green: '#7c9a63',
  };
  
  export const SELL_SOON_DAYS = 5;