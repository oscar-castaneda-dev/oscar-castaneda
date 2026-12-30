export function Footer() {
  const year = String(new Date().getFullYear());

  return (
    <footer class="mx-auto w-full max-w-7xl px-4 sm:px-8 py-6">
      {year} Oscar Castaneda
    </footer>
  );
}
