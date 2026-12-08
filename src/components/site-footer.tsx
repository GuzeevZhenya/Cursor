export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground">
        <p>
          План техподдержки собран по карточкам rabota.by и каталогу Stepik 8 декабря 2026. Маршрут
          планировщика — по вакансиям Серволюкса от 7 декабря 2026. Это учебный план, не предложение о работе.
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-2">
          <a href="https://rabota.by/vacancy/139534441" className="underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
            Мерчендайзер
          </a>
          <a href="https://rabota.by/vacancy/139653057" className="underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
            Планировщик, 19 ноября
          </a>
          <a href="https://rabota.by/vacancy/140060634" className="underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
            Планировщик, 2 декабря
          </a>
        </p>
      </div>
    </footer>
  );
}
