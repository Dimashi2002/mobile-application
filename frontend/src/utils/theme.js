export const lightTheme = {
  primary: '#6200ee',
  secondary: '#03dac6',
  background: '#f5f5f5',
  surface: '#ffffff',
  card: '#ffffff',
  text: '#000000',
  textSecondary: '#666666',
  border: '#e0e0e0',
  error: '#b00020',
  success: '#4caf50',
  warning: '#ff9800',
};

export const darkTheme = {
  primary: '#bb86fc',
  secondary: '#03dac6',
  background: '#121212',
  surface: '#1e1e1e',
  card: '#1e1e1e',
  text: '#ffffff',
  textSecondary: '#b0b0b0',
  border: '#333333',
  error: '#cf6679',
  success: '#4caf50',
  warning: '#ff9800',
};

export const getTheme = (isDarkMode) => {
  return isDarkMode ? darkTheme : lightTheme;
};

