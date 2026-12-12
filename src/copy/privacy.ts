export type Inline = string | { strong: string } | { href: string; label: string };

export type Block = { type: 'p'; content: Inline[] } | { type: 'ul'; items: Inline[][] };

export interface PolicyCopy {
  meta: string;
  intro: Block[];
  summary: string[];
  sections: { id: string; title: string; blocks: Block[] }[];
}

// Source of truth: docs/play-store/privacy-policy.md in the pure-scan repo.
export const privacy: Record<'en' | 'fr', PolicyCopy> = {
  en: {
    meta: 'Effective date: 2026-09-28',
    intro: [
      {
        type: 'p',
        content: [
          'Pure Scan is a document scanner that works entirely on your device. It has no accounts, no servers, no ads and no analytics. Your documents never leave your device unless you choose to share them.',
        ],
      },
    ],
    summary: [
      'Pure Scan has no accounts, no backend server, no ads, and no analytics or crash-reporting SDK.',
      "The app's own code does not send anything over the network.",
      "Your scanned images, recognized text and PDFs are stored only in the app's private storage on your device.",
      'Your documents never leave your device, except when you explicitly share or save an export to a destination you choose.',
      "Google's ML Kit components, which power scanning and text recognition, are covered in their own section below.",
    ],
    sections: [
      {
        id: 'data-we-collect',
        title: 'Data We Collect',
        blocks: [
          {
            type: 'p',
            content: [
              'Pure Scan does not collect personal information. The developer receives no data from the app: there is no account system, no server that receives your data, and no third-party advertising or analytics service built into the app.',
            ],
          },
          {
            type: 'p',
            content: [
              'Scanned pages, recognized text, document names and PDFs you create are kept on your device only, in storage that other apps cannot read. Deleting a document removes it from the app, and uninstalling the app removes everything it stored.',
            ],
          },
        ],
      },
      {
        id: 'camera-permission',
        title: 'Camera Permission',
        blocks: [
          {
            type: 'p',
            content: [
              'Pure Scan asks for camera access so that you can scan document pages. The camera is used only when you start a scan. Photos are processed on your device and are not uploaded anywhere by the app.',
            ],
          },
        ],
      },
      {
        id: 'your-documents-stay-on-your-device',
        title: 'Your Documents Stay on Your Device',
        blocks: [
          {
            type: 'p',
            content: [
              'Your documents never leave your device. Images, recognized text and PDFs are processed and stored locally.',
            ],
          },
          {
            type: 'p',
            content: [
              "The only time content leaves the app is when you deliberately share or save a PDF or text export through the Android share sheet. In that case the content goes to the destination you pick, such as another app, email or a cloud drive, and that destination's own privacy policy applies from then on.",
            ],
          },
        ],
      },
      {
        id: 'google-ml-kit',
        title: 'Google ML Kit',
        blocks: [
          {
            type: 'p',
            content: ['Pure Scan uses two Google ML Kit components:'],
          },
          {
            type: 'ul',
            items: [
              [
                {
                  strong: 'Text recognition',
                },
                ' runs on your device to read the text in your scans.',
              ],
              [
                {
                  strong: 'The document scanner',
                },
                " is provided by Google Play services and shows Google's own scanning screen.",
              ],
            ],
          },
          {
            type: 'p',
            content: [
              "According to Google's ML Kit data disclosure, these components may send Google technical diagnostics, such as your device model, Android version, the app's package name and version, and performance measurements. This is Google's own processing under Google's terms; Pure Scan does not receive this information. Document images and recognized text are not part of what Google lists as collected. You can read Google's description here: ",
              {
                href: 'https://developers.google.com/ml-kit/android-data-disclosure',
                label: 'https://developers.google.com/ml-kit/android-data-disclosure',
              },
            ],
          },
        ],
      },
      {
        id: 'backups',
        title: 'Backups',
        blocks: [
          {
            type: 'p',
            content: [
              "Android automatic cloud backup is turned off for Pure Scan. Your scanned documents are therefore not copied to your Google account through Android's backup service. If you reinstall the app or move to a new phone, your documents do not come with you. Export anything you want to keep as a PDF first.",
            ],
          },
        ],
      },
      {
        id: 'permissions',
        title: 'Permissions',
        blocks: [
          {
            type: 'ul',
            items: [
              [
                {
                  strong: 'Camera',
                },
                ': used to scan document pages.',
              ],
              [
                {
                  strong: 'Internet and network state',
                },
                ": declared by the underlying framework and libraries. Pure Scan's own code does not use them to send your data anywhere.",
              ],
              [
                {
                  strong: 'Storage (Android 12L and below only)',
                },
                ': used only for saving exports on older Android versions.',
              ],
              [
                {
                  strong: 'Vibrate',
                },
                ': used for haptic feedback.',
              ],
            ],
          },
        ],
      },
      {
        id: 'children',
        title: 'Children',
        blocks: [
          {
            type: 'p',
            content: [
              'Pure Scan does not knowingly collect personal information from anyone, including children.',
            ],
          },
        ],
      },
      {
        id: 'changes-to-this-policy',
        title: 'Changes to This Policy',
        blocks: [
          {
            type: 'p',
            content: [
              'If this policy changes, the updated version will be posted on this page with a new effective date.',
            ],
          },
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        blocks: [
          {
            type: 'p',
            content: [
              'Questions about this policy can be sent to YASD at ',
              {
                href: 'mailto:hello@yasd.io',
                label: 'hello@yasd.io',
              },
              '.',
            ],
          },
        ],
      },
    ],
  },
  fr: {
    meta: "Date d'entrée en vigueur : 2026-09-28",
    intro: [
      {
        type: 'p',
        content: [
          "Pure Scan est un scanner de documents qui fonctionne entièrement sur votre appareil. Il n'a ni comptes, ni serveurs, ni publicités, ni outils d'analyse. Vos documents ne quittent jamais votre appareil, sauf si vous choisissez de les partager.",
        ],
      },
    ],
    summary: [
      "Pure Scan n'a ni comptes, ni serveur central, ni publicités, ni SDK d'analyse ou de rapport de plantage.",
      "Le code de l'application n'envoie rien sur le réseau.",
      "Vos images numérisées, le texte reconnu et vos PDF sont stockés uniquement dans l'espace de stockage privé de l'application sur votre appareil.",
      'Vos documents ne quittent jamais votre appareil, sauf lorsque vous partagez ou enregistrez explicitement un export vers une destination de votre choix.',
      'Les composants Google ML Kit, qui assurent la numérisation et la reconnaissance de texte, sont décrits dans une section dédiée ci-dessous.',
    ],
    sections: [
      {
        id: 'donnees-collectees',
        title: 'Données collectées',
        blocks: [
          {
            type: 'p',
            content: [
              "Pure Scan ne collecte aucune information personnelle. Le développeur ne reçoit aucune donnée de l'application : il n'y a ni système de comptes, ni serveur qui reçoive vos données, ni service publicitaire ou d'analyse tiers intégré à l'application.",
            ],
          },
          {
            type: 'p',
            content: [
              "Les pages numérisées, le texte reconnu, les noms de documents et les PDF que vous créez sont conservés uniquement sur votre appareil, dans un espace de stockage que les autres applications ne peuvent pas lire. Supprimer un document le retire de l'application, et désinstaller l'application supprime tout ce qu'elle a enregistré.",
            ],
          },
        ],
      },
      {
        id: 'autorisation-de-l-appareil-photo',
        title: "Autorisation de l'appareil photo",
        blocks: [
          {
            type: 'p',
            content: [
              "Pure Scan demande l'accès à l'appareil photo pour que vous puissiez numériser des pages de documents. L'appareil photo n'est utilisé que lorsque vous lancez une numérisation. Les photos sont traitées sur votre appareil et ne sont envoyées nulle part par l'application.",
            ],
          },
        ],
      },
      {
        id: 'vos-documents-restent-sur-votre-appareil',
        title: 'Vos documents restent sur votre appareil',
        blocks: [
          {
            type: 'p',
            content: [
              'Vos documents ne quittent jamais votre appareil. Les images, le texte reconnu et les PDF sont traités et stockés localement.',
            ],
          },
          {
            type: 'p',
            content: [
              "Le seul cas où du contenu quitte l'application est lorsque vous partagez ou enregistrez volontairement un export PDF ou texte via le menu de partage Android. Le contenu est alors envoyé vers la destination que vous choisissez, par exemple une autre application, un e-mail ou un stockage cloud, et la politique de confidentialité de cette destination s'applique dès lors.",
            ],
          },
        ],
      },
      {
        id: 'google-ml-kit',
        title: 'Google ML Kit',
        blocks: [
          {
            type: 'p',
            content: ['Pure Scan utilise deux composants Google ML Kit :'],
          },
          {
            type: 'ul',
            items: [
              [
                {
                  strong: 'La reconnaissance de texte',
                },
                " s'exécute sur votre appareil pour lire le texte de vos numérisations.",
              ],
              [
                {
                  strong: 'Le scanner de documents',
                },
                " est fourni par les services Google Play et affiche l'écran de numérisation propre à Google.",
              ],
            ],
          },
          {
            type: 'p',
            content: [
              "D'après la divulgation de données de Google pour ML Kit, ces composants peuvent envoyer à Google des diagnostics techniques, tels que le modèle de votre appareil, la version d'Android, le nom de package et la version de l'application, ainsi que des mesures de performance. Il s'agit d'un traitement propre à Google, soumis aux conditions de Google ; Pure Scan ne reçoit pas ces informations. Les images de documents et le texte reconnu ne font pas partie de ce que Google indique collecter. Vous pouvez lire la description de Google ici : ",
              {
                href: 'https://developers.google.com/ml-kit/android-data-disclosure',
                label: 'https://developers.google.com/ml-kit/android-data-disclosure',
              },
            ],
          },
        ],
      },
      {
        id: 'sauvegardes',
        title: 'Sauvegardes',
        blocks: [
          {
            type: 'p',
            content: [
              "La sauvegarde automatique Android dans le cloud est désactivée pour Pure Scan. Vos documents numérisés ne sont donc pas copiés vers votre compte Google par le service de sauvegarde d'Android. Si vous réinstallez l'application ou changez de téléphone, vos documents ne vous suivent pas. Exportez d'abord en PDF tout ce que vous souhaitez conserver.",
            ],
          },
        ],
      },
      {
        id: 'autorisations',
        title: 'Autorisations',
        blocks: [
          {
            type: 'ul',
            items: [
              [
                {
                  strong: 'Appareil photo',
                },
                ' : utilisé pour numériser les pages de documents.',
              ],
              [
                {
                  strong: 'Internet et état du réseau',
                },
                ' : déclarées par le framework et les bibliothèques sous-jacents. Le code de Pure Scan ne les utilise pas pour envoyer vos données où que ce soit.',
              ],
              [
                {
                  strong: 'Stockage (Android 12L et versions antérieures uniquement)',
                },
                " : utilisé uniquement pour enregistrer les exports sur les anciennes versions d'Android.",
              ],
              [
                {
                  strong: 'Vibration',
                },
                ' : utilisée pour le retour haptique.',
              ],
            ],
          },
        ],
      },
      {
        id: 'enfants',
        title: 'Enfants',
        blocks: [
          {
            type: 'p',
            content: [
              "Pure Scan ne collecte sciemment aucune information personnelle, y compris auprès d'enfants.",
            ],
          },
        ],
      },
      {
        id: 'modifications-de-cette-politique',
        title: 'Modifications de cette politique',
        blocks: [
          {
            type: 'p',
            content: [
              "Si cette politique change, la version mise à jour sera publiée sur cette page avec une nouvelle date d'entrée en vigueur.",
            ],
          },
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        blocks: [
          {
            type: 'p',
            content: [
              'Les questions sur cette politique peuvent être envoyées à YASD à ',
              {
                href: 'mailto:hello@yasd.io',
                label: 'hello@yasd.io',
              },
              '.',
            ],
          },
        ],
      },
    ],
  },
};
