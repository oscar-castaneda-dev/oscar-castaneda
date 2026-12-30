export function Footer() {
  const year = String(new Date().getFullYear());

  return (
    <footer class="mx-auto max-w-7xl px-4 sm:px-8">
      {year} Oscar Castaneda
    </footer>
  );
}
