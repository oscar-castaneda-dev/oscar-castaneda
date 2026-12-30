export function Footer() {
  const year = String(new Date().getFullYear());

  return <footer class="container">{year} Oscar Castaneda</footer>;
}
