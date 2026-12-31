export function Footer() {
  const year = String(new Date().getFullYear());

  return (
    <footer class="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 sm:px-8 py-6">
      <p>
        {year} <span aria-hidden="true">·</span> Oscar Castaneda
      </p>
      <ul class="flex gap-2">
        <li>
          <a
            class="underline-offset-4 hover:underline"
            href="https://www.instagram.com/oscar_castaneda_dev"
            target="_blank"
          >
            Instagram
          </a>
        </li>
        <li class="flex gap-2">
          <span aria-hidden="true">·</span>
          <a
            class="underline-offset-4 hover:underline"
            href="https://x.com/OscarCastaDev"
            target="_blank"
          >
            X
          </a>
        </li>
        <li class="flex gap-2">
          <span aria-hidden="true">·</span>
          <a
            class="underline-offset-4 hover:underline"
            href="https://github.com/oscar-castaneda-dev"
            target="_blank"
          >
            GitHub
          </a>
        </li>
      </ul>
    </footer>
  );
}
