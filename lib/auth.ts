export const getCookieValue = (name: string) => {
  if (typeof document === 'undefined') return '';

  return (
    document.cookie
      .split('; ')
      .find((row) => row.startsWith(`${name}=`))
      ?.split('=')[1] || ''
  );
};

export const logoutUser = () => {
  if (typeof document !== 'undefined') {
    document.cookie = 'token=; path=/; ';
    document.cookie = 'role=; path=/; ';
    document.cookie = 'user=; path=/; ';
    localStorage.removeItem('user');
    window.location.href = '/';
  }
};
