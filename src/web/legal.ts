import type { Idioma } from "./rutas";

type Legal = { titulo: string; descripcion: string; secciones: { id: string; titulo: string; parrafos: string[] }[] };

export const LEGAL: Record<Idioma, Legal> = {
  "es": {
    "titulo": "Información legal",
    "descripcion": "Aviso legal, política de privacidad y cookies de yeraygarrido.dev.",
    "secciones": [
      {
        "id": "aviso",
        "titulo": "Aviso legal",
        "parrafos": [
          "Este sitio web es el portfolio profesional de Yeray Garrido. Su finalidad es informar sobre mi trabajo y mis servicios de desarrollo de software.",
          "El acceso es público y gratuito. Los códigos fuente enlazados pertenecen a sus repositorios en GitHub y se rigen por sus propias licencias."
        ]
      },
      {
        "id": "privacidad",
        "titulo": "Privacidad",
        "parrafos": [
          "Si me escribes desde el formulario de contacto o reservas una reunión en el calendario, tu nombre, tu correo y tu mensaje llegan a mi sistema de consultas (Plusa) y solo los uso para responderte. No los comparto con terceros ni los añado a listas de marketing.",
          "Para medir el rendimiento técnico, el alojamiento de esta web (Vercel) recoge métricas básicas y anónimas de visitas y velocidad de carga, sin cookies y sin identificarte."
        ]
      },
      {
        "id": "cookies",
        "titulo": "Cookies",
        "parrafos": [
          "Esta web no usa cookies de seguimiento ni de publicidad.",
          "Solo guarda en tu navegador si prefieres el modo claro o el oscuro, cuando lo cambias tú. Puedes borrarlo cuando quieras desde los ajustes de tu navegador."
        ]
      }
    ]
  },
  "eu": {
    "titulo": "Lege-informazioa",
    "descripcion": "yeraygarrido.dev webgunearen lege-oharra, pribatutasun-politika eta cookieak.",
    "secciones": [
      {
        "id": "aviso",
        "titulo": "Lege-oharra",
        "parrafos": [
          "Webgune hau Yeray Garridoren portfolio profesionala da. Helburua nire lanaren eta software-garapeneko zerbitzuen berri ematea da.",
          "Sarbidea publikoa eta doakoa da. Lotutako iturburu-kodeak GitHubeko biltegienak dira, eta beren lizentziak dituzte."
        ]
      },
      {
        "id": "privacidad",
        "titulo": "Pribatutasuna",
        "parrafos": [
          "Harremanetarako formulariotik idazten badidazu edo egutegian bilera bat erreserbatzen baduzu, zure izena, posta eta mezua nire kontsulta-sistemara (Plusa) iristen dira, eta zuri erantzuteko bakarrik erabiltzen ditut. Ez ditut hirugarrenekin partekatzen eta ez ditut marketin-zerrendetan sartzen.",
          "Errendimendu teknikoa neurtzeko, webgune honen ostalariak (Vercel) bisiten eta karga-abiaduraren oinarrizko metrika anonimoak biltzen ditu, cookierik gabe eta zu identifikatu gabe."
        ]
      },
      {
        "id": "cookies",
        "titulo": "Cookieak",
        "parrafos": [
          "Webgune honek ez du jarraipen- edo publizitate-cookierik erabiltzen.",
          "Modu argia edo iluna nahiago duzun bakarrik gordetzen du zure nabigatzailean, zuk aldatzen duzunean. Nahi duzunean ezaba dezakezu nabigatzailearen ezarpenetatik."
        ]
      }
    ]
  },
  "en": {
    "titulo": "Legal information",
    "descripcion": "Legal notice, privacy policy and cookies of yeraygarrido.dev.",
    "secciones": [
      {
        "id": "aviso",
        "titulo": "Legal notice",
        "parrafos": [
          "This website is the professional portfolio of Yeray Garrido. Its purpose is to share my work and my software development services.",
          "Access is public and free. Linked source code belongs to its GitHub repositories and is governed by its own licences."
        ]
      },
      {
        "id": "privacidad",
        "titulo": "Privacy",
        "parrafos": [
          "If you write to me through the contact form or book a meeting in the calendar, your name, email and message reach my enquiry system (Plusa) and I only use them to reply to you. I don't share them with third parties or add them to marketing lists.",
          "To measure technical performance, this website's host (Vercel) collects basic, anonymous visit and load-speed metrics, with no cookies and without identifying you."
        ]
      },
      {
        "id": "cookies",
        "titulo": "Cookies",
        "parrafos": [
          "This website uses no tracking or advertising cookies.",
          "It only stores in your browser whether you prefer light or dark mode, when you change it yourself. You can delete it at any time from your browser settings."
        ]
      }
    ]
  }
};
