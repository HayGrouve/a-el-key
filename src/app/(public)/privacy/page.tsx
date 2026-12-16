import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Политика за поверителност | Андрей Какрински",
  description:
    "Политика за поверителност и защита на личните данни на Мебели Андрей Какрински.",
});

// The text describes what the site does as of the date at the bottom. Change
// both when a form, analytics or another outside service is added.
export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <h1 className="font-heading text-brand-blue mb-8 text-4xl font-bold">
        Политика за поверителност
      </h1>
      <div className="prose prose-slate text-muted-foreground max-w-none space-y-6">
        <p>
          Вашата поверителност е важна за нас. Тази политика обяснява как
          събираме, използваме и защитаваме Вашата лична информация.
        </p>

        <h2 className="text-foreground mt-8 mb-4 text-2xl font-bold">
          1. Събиране на информация
        </h2>
        <p>
          Сайтът няма форма за контакт и не изисква регистрация. Получаваме Ваша
          лична информация само когато Вие се свържете с нас по телефон, имейл
          или Viber. Това са телефонният номер или имейл адресът Ви, името Ви,
          ако ни го кажете, и съдържанието на съобщението Ви.
        </p>
        <p>
          Бутоните за Viber отварят приложението на Вашето устройство. Viber и
          доставчиците на имейл и телефонни услуги обработват съобщенията и
          разговорите по свои собствени правила за поверителност.
        </p>

        <h2 className="text-foreground mt-8 mb-4 text-2xl font-bold">
          2. Използване на информацията
        </h2>
        <p>Информацията, която събираме, се използва единствено за:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Обработка на Вашите запитвания и изготвяне на оферти;</li>
          <li>Комуникация с Вас относно Вашите проекти;</li>
          <li>Подобряване на нашите услуги.</li>
        </ul>

        <h2 className="text-foreground mt-8 mb-4 text-2xl font-bold">
          3. Споделяне с други
        </h2>
        <p>Не продаваме и не търгуваме с Вашата лична информация.</p>
        <p>
          Сайтът се намира на сървърите на Vercel, а една от снимките на
          страницата „За нас“ се зарежда от Unsplash. Когато отваряте
          страниците, тези доставчици получават технически данни, като IP адрес
          и вид на браузъра, за да ги покажат на Вашето устройство.
        </p>

        <h2 className="text-foreground mt-8 mb-4 text-2xl font-bold">
          4. Бисквитки (Cookies)
        </h2>
        <p>
          Сайтът не записва „бисквитки“ на посетителите и не използва
          инструменти за проследяване или реклама. Единствената „бисквитка“ е за
          входа на администратора на сайта.
        </p>

        <h2 className="text-foreground mt-8 mb-4 text-2xl font-bold">
          5. Вашите права
        </h2>
        <p>
          Имате право по всяко време да поискате информация за личните данни,
          които съхраняваме за Вас, както и да поискате тяхното коригиране или
          изтриване. Пишете ни на{" "}
          <a
            href="mailto:kakrinski@abv.bg"
            className="text-brand-blue underline"
          >
            kakrinski@abv.bg
          </a>{" "}
          или се обадете на{" "}
          <a href="tel:+359876566262" className="text-brand-blue underline">
            +359 87 656 6262
          </a>
          .
        </p>

        <p className="mt-12 text-sm italic">
          Последна актуализация: 15.12.2026 г.
        </p>
      </div>
    </div>
  );
}
