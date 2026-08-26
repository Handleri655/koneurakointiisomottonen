# Koneurakointi ja kuljetus J. Isomöttönen Oy

Uudet verkkosivut yritykselle. Suomenkieliset osoitteet ovat juuressa (`/maanrakennus`), englanti elää `/en`-polun alla.

## Paikallinen kehitys

```bash
cd site
npm install
npm run dev
```

Avaa [http://localhost:3000](http://localhost:3000).

## Julkaisu

Sivusto on Next.js-sovellus kansiossa `site`. Helpoin julkaisu on [Vercel](https://vercel.com): juuren `vercel.json` osoittaa tuohon kansioon. Jos deploy silti 404, aseta Project Settings → Root Directory → `site` ja redeploy. Liitä oma domain `koneurakointiisomottonen.com` DNS-asetuksista.

## Yhteydenottolomake

Lomake lähettää viestit osoitteeseen `j.isomottonen@gmail.com` FormSubmit-palvelun kautta. Ensimmäisen lähetyksen jälkeen FormSubmit pyytää sähköpostivahvistuksen. Vahvista se, jotta lomake toimii tuotannossa.

Vaihtoehtoinen päätepiste: aseta `CONTACT_FORM_ENDPOINT` (esim. Formspree).

## Sisältö

Yritystiedot: `src/lib/company.ts`  
Tekstit FI/EN: `src/lib/content.ts`  
Kuvat: `public/images/`
