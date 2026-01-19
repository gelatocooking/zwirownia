import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProductTiles from "@/components/ProductTiles";
import UsesGrid from "@/components/UsesGrid";
import TransportArea from "@/components/TransportArea";
import OrderSteps from "@/components/OrderSteps";
import WhyUs from "@/components/WhyUs";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import OrderForm from "@/components/OrderForm";

export const metadata: Metadata = {
  title:
    "Dostawa kruszyw w okolicy Pleszewa | Żwirownia Jarocin – suchy beton, żwir, ziemia",
  description:
    "Dowozimy kruszywa, suchy beton/stabilizację, ziemię przesiewaną oraz żwir i otoczaki. Sprawny transport w promieniu 30 km, szybka wycena i zamówienie online.",
  alternates: {
    canonical: "/dostawa-kruszywa-pleszew",
  },
  openGraph: {
    title: "Kruszywa z dostawą – okolice Pleszewa | Żwirownia Jarocin",
    description:
      "Dowozimy kruszywa, suchy beton/stabilizację, ziemię przesiewaną oraz żwir i otoczaki. Sprawny transport w promieniu 30 km, szybka wycena i zamówienie online.",
    url: "/dostawa-kruszywa-pleszew",
    type: "website",
  },
};

const contactPhone = "+48 000 000 000";

export default function DostawaKruszywaPleszewPage() {
  return (
    <main className="page">
      <PageHero
        title="Dostawa kruszyw – Pleszew i okolice"
        lead="Dowozimy kruszywa drogowe, suchy beton i stabilizacje, ziemię przesiewaną oraz żwir i otoczaki. Działamy lokalnie, z własnym transportem i możliwością odbioru własnego. Zamówienia obsługujemy sprawnie – pod budowę, pod kostkę, do ogrodu i prac ziemnych."
        highlights={[
          { title: "Własny transport i szybka wycena" },
          { title: "Materiał pod budowę i ogród" },
          { title: "Odbiór własny lub dowóz" },
        ]}
        primaryCta={{ label: "Zamów teraz", href: "#zamowienie" }}
        secondaryCta={{
          label: "Zadzwoń i sprawdź dostępność",
          href: `tel:${contactPhone}`,
        }}
        microcopy="Nie widzisz swojej miejscowości? Zadzwoń — sprawdzimy możliwość transportu."
      />

      <ProductTiles
        title="Co możesz u nas zamówić?"
        lead="Dobierz materiał do celu — pod inwestycję, pod kostkę, do niwelacji lub do ogrodu."
        products={[
          {
            title: "Kruszywa drogowe – solidna baza pod inwestycje",
            description:
              "Kruszywa do budowy i utwardzania dróg, placów oraz podjazdów. Stabilne podłoże i dobra nośność — sprawdzają się zarówno przy mniejszych pracach, jak i większych realizacjach.",
          },
          {
            title: "Suchy beton i stabilizacja – trwała podbudowa",
            description:
              "Suchy beton i stabilizacje idealne pod kostkę brukową, drogi i place. Dają równą, stabilną warstwę i ułatwiają wykonanie podbudowy.",
          },
          {
            title: "Ziemia przesiewana – do ogrodu i prac ziemnych",
            description:
              "Czysta, przesiewana ziemia do niwelacji terenu, zakładania trawnika i prac ogrodowych. Dobra opcja, gdy chcesz szybko przygotować teren pod zieleń.",
          },
          {
            title: "Żwir i otoczaki – funkcjonalne i dekoracyjne",
            description:
              "Żwir i otoczaki do drenażu, ścieżek, podjazdów i ogrodu. Naturalny wygląd + praktyczne zastosowanie.",
          },
        ]}
        linkLabel="Zobacz pełną ofertę i zastosowania →"
        linkHref="/oferta"
      />

      <UsesGrid
        title="Najczęstsze zastosowania"
        items={[
          "Pod kostkę brukową (podjazdy, obejścia)",
          "Utwardzenie dojazdu i placu",
          "Podbudowy pod inwestycje i prace ziemne",
          "Drenaż i odwodnienie",
          "Ścieżki, opaski, dekoracja w ogrodzie",
          "Niwelacja terenu i zakładanie trawnika",
        ]}
        note="Nie masz pewności, co wybrać? Powiedz, do czego potrzebujesz materiału — podpowiemy rozwiązanie i policzymy ilość."
        cta={{ label: "Zadzwoń po pomoc w doborze", href: `tel:${contactPhone}` }}
      />

      <TransportArea
        title="Transport i obszar dostaw"
        lead="Działamy lokalnie i obsługujemy transport w promieniu ok. 30 km. Realizujemy dowóz oraz umożliwiamy odbiór własny."
        areas={[
          "Jarocin",
          "Pleszew",
          "Koźmin Wielkopolski",
          "Książ Wielkopolski",
          "Borek Wielkopolski",
          "Dobrzyca",
          "Żerków",
          "Pogorzela",
        ]}
        note="Nie widzisz swojej miejscowości? Zadzwoń — sprawdzimy możliwość dowozu i termin."
        cta={{ label: "Zadzwoń teraz", href: `tel:${contactPhone}` }}
      />

      <OrderSteps
        title="Jak zamówić kruszywa z dostawą?"
        steps={[
          {
            title: "Powiedz, co potrzebujesz",
            description: "Rodzaj materiału i zastosowanie.",
          },
          {
            title: "Podaj miejsce i orientacyjną ilość",
            description: "Tony lub m³ — pomożemy przeliczyć.",
          },
          {
            title: "Ustalamy termin i dostawę",
            description: "Dowóz lub odbiór własny.",
          },
        ]}
        details={[
          "Transport obsługuje zamówienia w przedziale od ok. 1 do 27 ton.",
          "Przyjmowanie zamówień: ok. 6:00 – 20:00.",
          "Realizacja transportu / odbiór własny: ok. 6:00 – 17:00.",
        ]}
      />

      <WhyUs
        title="Dlaczego klienci wybierają Żwirownię w Jarocine?"
        reasons={[
          "Lokalna obsługa i szybka logistyka",
          "Materiał pod budowę i ogród w jednym miejscu",
          "Jasne zasady dostawy i kontakt bez “kręcenia”",
          "Możliwość zamówienia online oraz telefonicznie",
        ]}
      />

      <Reviews
        title="Zobacz, co mówią o nas"
        lead="Klienci doceniają sprawny dowóz, kontakt i jakość materiału."
        reviews={[
          {
            name: "Jan D.",
            text: "Szybka dostawa i bezproblemowy kontakt. Polecam, wszystko na czas.",
          },
          {
            name: "Karolina W.",
            text: "Pomogli dobrać materiał pod kostkę, wszystko sprawnie i uczciwie.",
          },
          {
            name: "Piotr S.",
            text: "Dobry materiał i sensowne ceny. Dostawa w umówionym terminie.",
          },
        ]}
      />

      <Faq
        title="Pytania i odpowiedzi"
        items={[
          {
            question: "Jak szybko możecie dowieźć materiał?",
            answer:
              "Zależy od obłożenia i rodzaju materiału, ale działamy lokalnie i zwykle jesteśmy w stanie zaproponować realny, szybki termin. Najlepiej zadzwonić i podać miejscowość oraz ilość.",
          },
          {
            question: "Jaką frakcję wybrać pod kostkę brukową?",
            answer:
              "To zależy od grubości warstw i warunków gruntu. Powiedz, czy chodzi o podjazd, obejście czy parking — podpowiemy, co zadziała i jaką ilość przyjąć.",
          },
          {
            question: "Czy dowozicie małe ilości?",
            answer:
              "Obsługujemy zarówno mniejsze, jak i większe zamówienia — finalnie liczy się dostępność transportu i logistyka. Skontaktuj się, a dopasujemy rozwiązanie.",
          },
          {
            question: "Czy mogę odebrać materiał samodzielnie?",
            answer:
              "Tak — jest możliwość odbioru własnego w godzinach pracy (szczegóły potwierdzisz telefonicznie).",
          },
          {
            question: "Jak przeliczyć tony na m³?",
            answer:
              "To zależy od rodzaju kruszywa i wilgotności. Daj znać, co chcesz zamówić i do czego — pomożemy przeliczyć orientacyjnie, żeby nie zabrakło materiału.",
          },
          {
            question: "Czy oferujecie suchy beton i stabilizację pod kostkę?",
            answer:
              "Tak — dostarczamy suchy beton i stabilizacje, które dobrze sprawdzają się jako równa, trwała podbudowa.",
          },
          {
            question: "Czy macie żwir/otoczaki do ogrodu i drenażu?",
            answer:
              "Tak — dobieramy materiał w zależności od zastosowania (drenaż, ścieżki, dekoracja).",
          },
          {
            question: "Jak złożyć zamówienie najszybciej?",
            answer:
              "Najprościej telefonicznie (dobór + termin), albo przez formularz — oddzwonimy z wyceną.",
          },
        ]}
      />

      <OrderForm
        title="Złóż zamówienie online"
        description="Podaj podstawowe informacje — wrócimy z wyceną i dostępnością terminu. Jeśli nie jesteś pewny ilości lub rodzaju materiału, wpisz zastosowanie (np. „pod kostkę na podjeździe”) — pomożemy dobrać."
        locationHelper="Wpisz miejscowość dostawy lub nazwę ulicy/okolicy."
        quantityHelper="Jeśli nie wiesz, wpisz orientacyjnie (np. „około 10t”) — doprecyzujemy."
        ctaLabel="Wyślij zapytanie"
        trustLine="Nie spamujemy — kontakt tylko w sprawie wyceny i terminu."
      />
    </main>
  );
}
