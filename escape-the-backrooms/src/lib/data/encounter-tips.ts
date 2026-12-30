import type { EntityEntry } from '@/types/entity'
import type { EntityLevelAppearance } from './entity-relations'
import type { EntityGuide } from './localized-new-entity-guides'
import type { Locale } from '@/types/locale'

interface EncounterTips {
  faqs: { title: string; copy: string }[]
  coop: string
  story: string
  image: string
  heading: string
}

export const encounterTips: Record<Locale, Record<string, EncounterTips>> = {
  "en": {
    "snow-angel": {
      "faqs": [
        {
          "title": "Does a snowball kill it?",
          "copy": "A hit outlines the Snow Angel and it can reappear nearby. Listen again before stepping onto the porch."
        },
        {
          "title": "Where should I prepare a throw?",
          "copy": "Scoop up snow outside the shelter. If you wait until the footsteps reach the door, you’ll be aiming through a narrow opening."
        }
      ],
      "coop": "Let one player watch the tracks while the other aims at the dark tree. Call the side of the platform, not “behind you”.",
      "story": "At the bus shelter, look along the bench before you step inside. Facing the poster puts the road behind you. If prints are coming in from the pumps, step sideways into open snow and throw along the line they’re following.",
      "heading": "Fresh prints near the gas station",
      "image": "/images/levels/winter-bench.webp"
    },
    "strangler": {
      "faqs": [
        {
          "title": "Can I finish scanning during a chase?",
          "copy": "Leave the signal for a moment. Turn behind a solid corner, wait for the aisle to clear and approach the last reading from the other side."
        },
        {
          "title": "Should I run straight to the portal?",
          "copy": "Check the landing first. A clear takeoff means little if a Strangler is already standing where you need to land."
        }
      ],
      "coop": "One player listens for movement while the other compares totem pitches. Stop calling directions during playback.",
      "story": "The first carving is on the approach to the false wall. It’s tempting to run through empty-handed. If you’ve already crossed, mark the melody computer as your return point before going back for the missing carving.",
      "heading": "The totem before the wall",
      "image": "/images/levels/b25-corridor.webp"
    }
  },
  "de": {
    "wanderer": {
      "faqs": [
        {
          "title": "Wo treffen wir uns nach einer Trennung?",
          "copy": "Nennt einen festen Ort wie die Leiter. „Beim gelben Gang“ passt auf fast jede Ecke."
        },
        {
          "title": "Wer nimmt den Schlüssel?",
          "copy": "Wer den Rückweg kennt, meldet den Fund und wartet am Schloss."
        },
        {
          "title": "Was melden wir nach einem Tod?",
          "copy": "Nennt den letzten sicheren Raum und wer jetzt die Gegenstände trägt."
        }
      ],
      "coop": "Sagt beim Aufteilen Richtung und Ziel laut an.",
      "heading": "Die Leiter als Treffpunkt",
      "story": "Leg vor dem ersten Abzweig fest, wo ihr euch wiederseht. Wer ein Teil findet, bringt es gleich zur Leiter. So weiß der Rest, welcher Weg noch offen ist.",
      "image": "/images/levels/level-01-01.webp"
    },
    "bacteria": {
      "faqs": [
        {
          "title": "Soll ich dem Klopfen folgen?",
          "copy": "Nein. Dreh zur letzten bekannten Abzweigung ab und such zwei Kurven hintereinander."
        },
        {
          "title": "Wann kann ich zurück zum Hebel?",
          "copy": "Warte im Versteck, bis das Heulen verklungen und der Weg wieder frei ist."
        },
        {
          "title": "Kann ich Bacteria abhängen?",
          "copy": "Ein Sprint verschafft dir Zeit. Nutz sie für mehrere Kurven, statt geradeaus zu laufen."
        }
      ],
      "coop": "Brecht bei einer Jagd den Countdown ab und zählt erst wieder, wenn alle an den Hebeln stehen.",
      "heading": "Wenn die Jagd am Rolltor beginnt",
      "story": "Lass den Hebel los und merk dir die nächste Lüftung. Der Weg vom Versteck zum Schalter ist wichtiger als ein weiterer Versuch, während Bacteria noch im Gang ist.",
      "image": "/images/levels/level-36-01.webp"
    },
    "skin-stealer": {
      "faqs": [
        {
          "title": "Reicht ein gelber Anzug als Beweis?",
          "copy": "Nein. Frag über den Sprachchat nach dem letzten gemeinsamen Raum und halte Abstand."
        },
        {
          "title": "Ist die Lampe in der Höhle ein Mitspieler?",
          "copy": "Auch der Skin-Stealer trägt dort eine Lampe. Geh hinter eine Ecke, bevor du nachfragst."
        },
        {
          "title": "Was mache ich an der Tür?",
          "copy": "Geh durch, schließ einmal und mach Platz am Griff. Zwei Spieler können die Tür versehentlich wieder öffnen."
        }
      ],
      "coop": "Meldet den Rückweg, bevor ihr nach der Suche wieder zum Team stoßt.",
      "heading": "Zimmersuche im Hotel",
      "story": "Prüf vom Eingang aus Bett und Schrank. Taucht beim Lesen eine Gestalt im Flur auf, hast du schon ein Versteck und musst nicht an ihr vorbei zur Tür.",
      "image": "/images/levels/level-06-01.webp"
    },
    "smiler": {
      "faqs": [
        {
          "title": "Hilft Licht bei jeder Begegnung?",
          "copy": "Nur bei frei umherziehenden Smilern lohnt sich der Lichtstrahl. Im Rohrgang musst du laufen."
        },
        {
          "title": "Wo biege ich im Rohrgang ab?",
          "copy": "Nimm am Ende links den Durchgang mit Gitter."
        },
        {
          "title": "Was mache ich beim Stromausfall?",
          "copy": "Lass die Suche in der Garage liegen und lauf zum beleuchteten Seitengang."
        }
      ],
      "coop": "Wer vorne läuft, ruft die letzte Kurve aus, ohne stehen zu bleiben.",
      "heading": "Die letzte Abzweigung",
      "story": "Im Dampf ist der Ausgang erst spät zu sehen. Halt dich so, dass du nach links ziehen kannst, ohne an den Rohren hängen zu bleiben. Beim Umdrehen verpasst du leicht die Öffnung.",
      "image": "/images/levels/level-03-03.webp"
    },
    "hound": {
      "faqs": [
        {
          "title": "Wohin ziele ich?",
          "copy": "Leuchte beim Angriff direkt in die Augen. Nutz die kurze Pause für die nächste Tür."
        },
        {
          "title": "Kann ich einfach wegrennen?",
          "copy": "Auf gerader Strecke holt er dich ein. Schließ eine Tür zwischen euch."
        },
        {
          "title": "Soll ich sofort noch einmal blenden?",
          "copy": "Nutz die erste Pause zum Rückzug. Verlass dich nicht auf einen zweiten Treffer."
        }
      ],
      "coop": "Eine Person blendet den Hound, die andere bedient den Schalter.",
      "heading": "Vor dem Sicherungskasten",
      "story": "Schau vom Schalter zurück zur Tür. Kommt der Hound aus diesem Gang, geh seitlich weg, damit du ihn beim Blenden nicht direkt am Griff vorbeilocken musst.",
      "image": "/images/levels/level-04-02.webp"
    },
    "male-deathmoth": {
      "faqs": [
        {
          "title": "Woher kommt Moth Jelly?",
          "copy": "Besprüh die kleinen Motten im Hotel und heb das Gelee auf."
        },
        {
          "title": "Wohin damit?",
          "copy": "Geh zum Speiseaufzug zurück, bevor du weitere Zimmer absuchst."
        },
        {
          "title": "Ist die kleine Motte gefährlich?",
          "copy": "Sie ist harmlos. Für die große Motte im Heizraum gelten andere Regeln."
        }
      ],
      "coop": "Teilt euch Spray und Rücktransport auf.",
      "heading": "Das Gelee im Hotel",
      "story": "Schau nach dem Sprühen auf den Boden unter der Motte. Erst wenn das Gelee im Inventar ist, lohnt sich der Rückweg zum Speiseaufzug.",
      "image": "/images/levels/level-06-02.webp"
    },
    "female-deathmoth": {
      "faqs": [
        {
          "title": "Warum steigt die Temperatur?",
          "copy": "Die Hitze warnt vor einer großen Motte in der Nähe. Geh langsam zurück."
        },
        {
          "title": "Zeigt das Thermometer die richtige Tür?",
          "copy": "Nein. Vergleiche die Türen erst aus sicherer Entfernung."
        },
        {
          "title": "Soll ich sie anleuchten?",
          "copy": "Richte die Lampe auf den Boden und lass die Motte in Ruhe vorbeiziehen."
        }
      ],
      "coop": "Ruft die Temperaturänderung durch, bevor die Gruppe um die Ecke geht.",
      "heading": "An der nächsten Kesselreihe",
      "story": "Lies das Thermometer vor und nach der Ecke ab. Steigt der Wert, geh hinter den letzten Kessel zurück und prüf die andere Seite, bevor du weitergehst.",
      "image": "/images/levels/level-08-02.webp"
    },
    "partygoer": {
      "faqs": [
        {
          "title": "Wo verstecke ich mich in Level Fun?",
          "copy": "Merk dir vor dem Loslaufen den nächsten Tisch, unter den du kriechen kannst."
        },
        {
          "title": "Was ändert sich bei der Afterparty?",
          "copy": "Achte auf die Musik. Ist sie aus, warte im Versteck, bevor du weiterträgst."
        },
        {
          "title": "Warum scheitert die Eskorte?",
          "copy": "Bleib hinter dem Partypooper und geh mit ihm in die Hocke. Ein zu früher Schritt kann die Gruppe verraten."
        }
      ],
      "coop": "Der Spieler ohne Last sucht den nächsten Spind und warnt vor Ballons.",
      "heading": "Der Weg unter die Tische",
      "story": "Schau von der Tischkante aus in den nächsten Raum. Warte, bis der Durchgang frei ist. Wer zu früh aufsteht, zieht die Verfolgung direkt zum nächsten Versteck.",
      "image": "/images/levels/level-10-01.webp"
    },
    "scratcher": {
      "faqs": [
        {
          "title": "Sieht mich der Scratcher?",
          "copy": "Er orientiert sich am Geräusch. Geh langsam und lass ihn den Gang verlassen."
        },
        {
          "title": "Wann hilft der Feueralarm?",
          "copy": "In der Bibliothek lenkt er die Patrouille ab. Leg vorher deinen Rückweg fest."
        },
        {
          "title": "Kann ich vorbeisprinten?",
          "copy": "Lass die Patrouille erst abbiegen. Beim Sprint verrätst du deine Richtung."
        }
      ],
      "coop": "Löst den Alarm erst aus, wenn der Sammler bereitsteht.",
      "heading": "Geräusche in Plastic Mariana",
      "story": "Bleib vor dem Durchgang stehen und hör, ob sich die Schritte entfernen. Zwei Scratcher können nacheinander vorbeikommen. Lauf dem ersten nicht sofort hinterher.",
      "image": "/images/levels/level-37-02.webp"
    },
    "wretch": {
      "faqs": [
        {
          "title": "Kann er mich im Dunkeln sehen?",
          "copy": "In Level 6 verrät dich vor allem Lärm. Warte, wenn der rote Punkt näher kommt."
        },
        {
          "title": "Bin ich im Haus sicher?",
          "copy": "In Level 9 kann der Wretch Türen öffnen. Prüf den Raum vor dem Betreten."
        },
        {
          "title": "Was bedeutet der rote Punkt?",
          "copy": "In Level 6 zeigt er dir die Gefahr im Scan. Beobachte die Bewegung vor dem nächsten Schritt."
        }
      ],
      "coop": "Eine Person prüft das Haus, die andere beobachtet die Straße.",
      "heading": "Die Häuser der Vorstadt",
      "story": "Im Haus bist du vor der Straßenpatrouille besser verdeckt. Hörst du drinnen Bewegung, lass den Weg nach draußen frei, statt am Terminal stehen zu bleiben.",
      "image": "/images/levels/level-20.webp"
    },
    "mr-kitty": {
      "faqs": [
        {
          "title": "Wer muss Mr. Kitty ansehen?",
          "copy": "Der verfolgte Spieler hält Blickkontakt und geht rückwärts."
        },
        {
          "title": "Reicht eine geschlossene Tür?",
          "copy": "Er kann Türen öffnen. Merk dir vor dem Umdrehen die nächste freie Strecke."
        },
        {
          "title": "Kann jemand anders für mich schauen?",
          "copy": "Verlass dich darauf als Ziel nicht. Lass die anderen die Puppen einsammeln."
        }
      ],
      "coop": "Lasst den beobachteten Spieler zurückweichen, während jemand anders die Puppen sucht.",
      "heading": "Rückwärts durch den Türrahmen",
      "story": "Bevor du dich der Puppe zuwendest, geh ein paar Schritte zurück. So bleibt zwischen dir und Mr. Kitty etwas Platz, wenn dein Blick beim Aufheben abreißt.",
      "image": "/images/levels/level-33-01.webp"
    },
    "snow-angel": {
      "faqs": [
        {
          "title": "Tötet ein Schneeball den Snow Angel?",
          "copy": "Ein Treffer macht ihn sichtbar. Er kann gleich in der Nähe wieder auftauchen. Horch vor der Tür noch einmal hin."
        },
        {
          "title": "Wo bereite ich den Wurf vor?",
          "copy": "Nimm draußen Schnee auf. Wartest du bis zum Eingang, musst du durch den engen Türrahmen zielen."
        }
      ],
      "coop": "Eine Person beobachtet die Spuren, die andere zielt auf den dunklen Baum. Nennt die Seite der Plattform statt „hinter dir“.",
      "story": "Schau im Wartehäuschen erst an der Bank entlang. Vor dem Plakat hast du die Straße im Rücken. Kommen Spuren von den Zapfsäulen, weich seitlich in den Schnee aus und wirf in Laufrichtung.",
      "heading": "Spuren an der Tankstelle",
      "image": "/images/levels/winter-bench.webp"
    },
    "strangler": {
      "faqs": [
        {
          "title": "Kann ich die Messung bei einer Verfolgung beenden?",
          "copy": "Geh erst hinter eine feste Ecke. Warte auf einen freien Gang und näher dich der letzten Messstelle von der anderen Seite."
        },
        {
          "title": "Direkt zum Portal sprinten?",
          "copy": "Prüf erst den Landepunkt. Ein freier Anlauf hilft wenig, wenn dort schon ein Strangler steht."
        }
      ],
      "coop": "Einer achtet auf Bewegung, der andere vergleicht die Töne. Während der Wiedergabe bleibt der Sprachchat still.",
      "story": "Die erste Figur liegt vor der falschen Wand. Im Sprint übersieht man sie leicht. Bist du schon durch, merk dir den Musikcomputer als Treffpunkt, bevor du die Figur holen gehst.",
      "heading": "Die Figur vor der Wand",
      "image": "/images/levels/b25-corridor.webp"
    }
  },
  "fr": {
    "wanderer": {
      "faqs": [
        {
          "title": "Où se retrouver après une séparation ?",
          "copy": "Choisissez l’échelle. « Dans le couloir jaune » pourrait désigner presque toute la carte."
        },
        {
          "title": "Qui prend la clé ?",
          "copy": "La personne qui connaît le chemin du retour annonce la trouvaille et attend à la serrure."
        },
        {
          "title": "Que signaler après une mort ?",
          "copy": "Indiquez la dernière pièce sûre et qui transporte désormais les objets."
        }
      ],
      "coop": "Annoncez votre direction et votre destination en partant.",
      "heading": "L’échelle comme point de ralliement",
      "story": "Décidez où vous retrouver avant le premier embranchement. Rapportez chaque pièce à l’échelle dès sa découverte pour que les autres voient ce qui manque.",
      "image": "/images/levels/level-01-01.webp"
    },
    "bacteria": {
      "faqs": [
        {
          "title": "Faut-il suivre les coups ?",
          "copy": "Non. Revenez au dernier embranchement connu et enchaînez deux virages."
        },
        {
          "title": "Quand retourner au levier ?",
          "copy": "Restez caché jusqu’à la fin du hurlement puis vérifiez le passage."
        },
        {
          "title": "Peut-on semer Bacteria ?",
          "copy": "Le sprint fait gagner du temps. Profitez-en pour enchaîner les virages."
        }
      ],
      "coop": "Interrompez le décompte en cas de poursuite. Reprenez quand chacun a rejoint son levier.",
      "heading": "Une poursuite devant le rideau",
      "story": "Repérez le conduit le plus proche du levier. Mieux vaut mémoriser le retour depuis la cachette que relancer le mécanisme pendant que Bacteria rôde dans le couloir.",
      "image": "/images/levels/level-36-01.webp"
    },
    "skin-stealer": {
      "faqs": [
        {
          "title": "La combinaison jaune suffit-elle à reconnaître un allié ?",
          "copy": "Non. Demandez par micro quelle salle vous venez de quitter sans vous rapprocher."
        },
        {
          "title": "La lampe dans la grotte appartient-elle à un allié ?",
          "copy": "Le Skin-Stealer en porte une aussi. Mettez-vous à couvert avant de vérifier."
        },
        {
          "title": "Que faire à la porte ?",
          "copy": "Passez, fermez une fois et libérez la poignée. À deux, vous risquez de la rouvrir."
        }
      ],
      "coop": "Annoncez votre retour avant de rejoindre le groupe.",
      "heading": "La fouille des chambres",
      "story": "Depuis le seuil, repérez le lit et le placard. Si une silhouette passe pendant la lecture des notes, vous saurez où vous cacher sans retraverser le couloir.",
      "image": "/images/levels/level-06-01.webp"
    },
    "smiler": {
      "faqs": [
        {
          "title": "La lampe suffit-elle toujours ?",
          "copy": "Elle aide face aux Smilers errants. Dans les tuyaux, continuez à courir."
        },
        {
          "title": "Où tourner dans les tuyaux ?",
          "copy": "Visez le passage grillagé à gauche à la fin."
        },
        {
          "title": "Et si le garage plonge dans le noir ?",
          "copy": "Arrêtez de fouiller et rejoignez un passage latéral éclairé."
        }
      ],
      "coop": "En tête, annoncez le dernier virage sans vous arrêter.",
      "heading": "Le dernier virage",
      "story": "La vapeur masque la sortie. Laissez assez de place pour tourner à gauche sans accrocher les tuyaux. Un regard en arrière suffit à manquer le passage.",
      "image": "/images/levels/level-03-03.webp"
    },
    "hound": {
      "faqs": [
        {
          "title": "Où viser ?",
          "copy": "Éclairez les yeux pendant la charge et profitez du répit pour atteindre la porte."
        },
        {
          "title": "Puis-je le distancer ?",
          "copy": "En ligne droite il vous rattrape. Fermez une porte derrière vous."
        },
        {
          "title": "Faut-il l’éblouir deux fois ?",
          "copy": "Profitez du premier répit pour partir sans compter sur un second éclair."
        }
      ],
      "coop": "Pendant que l’un éblouit le Hound, l’autre actionne le commutateur.",
      "heading": "Devant le tableau électrique",
      "story": "Regardez la porte depuis le tableau. Si le Hound arrive par là, décalez-vous pour éviter de l’attirer devant la poignée au moment de sortir.",
      "image": "/images/levels/level-04-02.webp"
    },
    "male-deathmoth": {
      "faqs": [
        {
          "title": "Comment obtenir la gelée ?",
          "copy": "Pulvérisez le spray sur les petits papillons de l’hôtel puis ramassez la gelée."
        },
        {
          "title": "Où l’apporter ?",
          "copy": "Retournez au monte-plats avant de fouiller les autres chambres."
        },
        {
          "title": "Le petit papillon est-il dangereux ?",
          "copy": "Il est inoffensif. Le grand papillon de la chaufferie se comporte autrement."
        }
      ],
      "coop": "Répartissez le ramassage et le transport entre deux joueurs.",
      "heading": "La gelée de l’hôtel",
      "story": "Après avoir pulvérisé le produit, regardez par terre sous le papillon. Vérifiez que la gelée est dans l’inventaire avant de revenir au monte-plats.",
      "image": "/images/levels/level-06-02.webp"
    },
    "female-deathmoth": {
      "faqs": [
        {
          "title": "Pourquoi la température monte-t-elle ?",
          "copy": "La chaleur signale un grand papillon proche. Reculez doucement."
        },
        {
          "title": "Le thermomètre indique-t-il la sortie ?",
          "copy": "Non. Examinez les portes depuis un endroit sûr."
        },
        {
          "title": "Faut-il l’éclairer ?",
          "copy": "Orientez la lampe vers le sol et laissez passer le papillon."
        }
      ],
      "coop": "Annoncez la hausse avant que le groupe tourne au coin du mur.",
      "heading": "Entre les chaudières",
      "story": "Lisez la température avant et après le virage. Si elle monte, revenez derrière la dernière chaudière et observez l’autre côté avant de repartir.",
      "image": "/images/levels/level-08-02.webp"
    },
    "partygoer": {
      "faqs": [
        {
          "title": "Où se cacher dans Level Fun ?",
          "copy": "Repérez une table sous laquelle vous glisser avant de courir."
        },
        {
          "title": "Et à l’Afterparty ?",
          "copy": "Écoutez la musique. Si elle s’arrête, attendez à couvert avant de reprendre le corps."
        },
        {
          "title": "Pourquoi l’escorte échoue-t-elle ?",
          "copy": "Restez derrière le Partypooper et accroupissez-vous avec lui. Un pas prématuré peut révéler le groupe."
        }
      ],
      "coop": "La personne libre repère les casiers et prévient pour les ballons.",
      "heading": "D’une table à l’autre",
      "story": "Depuis le bord de la table, surveillez la pièce suivante. Si vous vous relevez avant que le passage soit libre, vous attirez la poursuite vers votre prochaine cachette.",
      "image": "/images/levels/level-10-01.webp"
    },
    "scratcher": {
      "faqs": [
        {
          "title": "Le Scratcher me voit-il ?",
          "copy": "Il se fie au bruit. Avancez doucement et laissez-le quitter l’allée."
        },
        {
          "title": "Quand déclencher l’alarme ?",
          "copy": "Dans la bibliothèque elle détourne la patrouille. Prévoyez votre retour avant de la lancer."
        },
        {
          "title": "Puis-je passer en courant ?",
          "copy": "Laissez la patrouille tourner. Le bruit de la course indique votre direction."
        }
      ],
      "coop": "Attendez le signal du joueur qui ramasse les cassettes.",
      "heading": "Les bruits de Plastic Mariana",
      "story": "À l’entrée, écoutez les pas s’éloigner. Deux Scratchers peuvent passer à la suite. Évitez de vous engager juste derrière le premier.",
      "image": "/images/levels/level-37-02.webp"
    },
    "wretch": {
      "faqs": [
        {
          "title": "Me voit-il dans le noir ?",
          "copy": "Au niveau 6, le bruit vous trahit. Attendez si le point rouge approche."
        },
        {
          "title": "La maison est-elle sûre ?",
          "copy": "Au niveau 9, il ouvre les portes. Inspectez la pièce avant d’entrer."
        },
        {
          "title": "Que signifie le point rouge ?",
          "copy": "Au niveau 6, le scanner signale le danger. Suivez son déplacement avant d’avancer."
        }
      ],
      "coop": "Un joueur vérifie la maison pendant que l’autre surveille la rue.",
      "heading": "Les maisons de banlieue",
      "story": "La maison vous masque aux yeux de la patrouille. Si vous entendez du mouvement à l’intérieur, gardez un accès à la sortie au lieu de rester devant le terminal.",
      "image": "/images/levels/level-20.webp"
    },
    "mr-kitty": {
      "faqs": [
        {
          "title": "Qui doit regarder Mr. Kitty ?",
          "copy": "La personne ciblée garde les yeux sur lui en reculant."
        },
        {
          "title": "Une porte fermée suffit-elle ?",
          "copy": "Il ouvre les portes. Repérez la prochaine voie libre avant de vous retourner."
        },
        {
          "title": "Un allié peut-il le surveiller à ma place ?",
          "copy": "Si vous êtes la cible, gardez le regard sur lui. Confiez les poupées aux autres."
        }
      ],
      "coop": "Laissez la cible reculer pendant qu’un autre joueur cherche les poupées.",
      "heading": "Reculer dans l’encadrement",
      "story": "Prenez un peu de recul avant de vous tourner vers la poupée. Vous garderez une marge si vous perdez Mr. Kitty de vue en la ramassant.",
      "image": "/images/levels/level-33-01.webp"
    },
    "snow-angel": {
      "faqs": [
        {
          "title": "Une boule suffit-elle à le tuer ?",
          "copy": "Elle révèle sa silhouette et il peut réapparaître tout près. Écoutez avant de franchir le seuil."
        },
        {
          "title": "Où préparer le tir ?",
          "copy": "Ramassez de la neige dehors. Si vous attendez les pas à la porte, vous devrez viser à travers une ouverture étroite."
        }
      ],
      "coop": "L’un surveille les traces pendant que l’autre vise le sapin éteint. Indiquez le côté de la plateforme plutôt que « derrière toi ».",
      "story": "À l’abribus, regardez le long du banc avant d’entrer. Face à l’affiche, vous tournez le dos à la route. Si les traces viennent des pompes, décalez-vous dans la neige et visez devant elles.",
      "heading": "Des traces près de la station",
      "image": "/images/levels/winter-bench.webp"
    },
    "strangler": {
      "faqs": [
        {
          "title": "Puis-je finir la mesure pendant la poursuite ?",
          "copy": "Passez derrière un mur. Attendez que l’allée soit libre et rejoignez le dernier signal par l’autre côté."
        },
        {
          "title": "Faut-il foncer vers le portail ?",
          "copy": "Vérifiez où vous allez atterrir. Un bon élan ne sert à rien si un Strangler occupe déjà le rebord."
        }
      ],
      "coop": "L’un guette les déplacements, l’autre compare les sons des totems. Faites silence pendant la mélodie.",
      "story": "La première figurine se trouve avant le faux mur. Dans la course, on passe facilement à côté. Si vous avez déjà traversé, repérez l’ordinateur de la mélodie avant de revenir la chercher.",
      "heading": "Le totem avant le mur",
      "image": "/images/levels/b25-corridor.webp"
    }
  },
  "es": {
    "wanderer": {
      "faqs": [
        {
          "title": "¿Dónde nos reunimos si nos separamos?",
          "copy": "Quedad en la escalera. «En el pasillo amarillo» sirve para casi cualquier rincón."
        },
        {
          "title": "¿Quién recoge la llave?",
          "copy": "Quien sepa volver avisa al recogerla y espera junto a la cerradura."
        },
        {
          "title": "¿Qué decimos tras una muerte?",
          "copy": "Indicad la última sala segura y quién lleva ahora los objetos."
        }
      ],
      "coop": "Decid hacia dónde vais y dónde pensáis parar.",
      "heading": "La escalera como punto de reunión",
      "story": "Acordad dónde volver antes del primer cruce. Llevad cada pieza a la escalera según la encontréis para que los demás vean qué falta.",
      "image": "/images/levels/level-01-01.webp"
    },
    "bacteria": {
      "faqs": [
        {
          "title": "¿Sigo los golpes?",
          "copy": "No. Vuelve al último cruce conocido y encadena dos giros."
        },
        {
          "title": "¿Cuándo vuelvo a la palanca?",
          "copy": "Espera a cubierto a que se apague el aullido y comprueba el paso."
        },
        {
          "title": "¿Puedo despistar a Bacteria?",
          "copy": "El esprint te da unos segundos. Úsalos para doblar varias esquinas."
        }
      ],
      "coop": "Cancelad la cuenta atrás si empieza la persecución. Repetidla cuando todos estén en su puesto.",
      "heading": "Una persecución junto a la persiana",
      "story": "Localiza el conducto más cercano a la palanca. Es mejor recordar cómo volver del escondite que activar el mecanismo con Bacteria todavía en el pasillo.",
      "image": "/images/levels/level-36-01.webp"
    },
    "skin-stealer": {
      "faqs": [
        {
          "title": "¿Basta el traje amarillo para reconocer a un compañero?",
          "copy": "No. Pregunta por voz de qué sala venís sin acercarte."
        },
        {
          "title": "¿La linterna de la cueva es de mi equipo?",
          "copy": "El Skin-Stealer también lleva una. Ponte a cubierto antes de preguntar."
        },
        {
          "title": "¿Qué hago en la puerta?",
          "copy": "Pasa, cierra una vez y deja libre el pomo. Si dos lo usan a la vez, pueden volver a abrir."
        }
      ],
      "coop": "Avisad antes de volver al grupo tras la búsqueda.",
      "heading": "Al registrar el hotel",
      "story": "Desde el umbral localiza la cama y el armario. Si pasa una silueta mientras lees las notas, ya sabes dónde esconderte sin volver al pasillo.",
      "image": "/images/levels/level-06-01.webp"
    },
    "smiler": {
      "faqs": [
        {
          "title": "¿Sirve siempre la linterna?",
          "copy": "Ayuda contra los Smilers que deambulan. En las tuberías sigue corriendo."
        },
        {
          "title": "¿Por dónde salgo de las tuberías?",
          "copy": "Busca la abertura con reja a la izquierda al final."
        },
        {
          "title": "¿Y si se apaga la luz del garaje?",
          "copy": "Deja de buscar y corre a un pasillo lateral iluminado."
        }
      ],
      "coop": "Quien vaya delante avisa del último giro sin detenerse.",
      "heading": "El último giro",
      "story": "El vapor oculta la salida. Deja margen para girar a la izquierda sin chocar con las tuberías. Basta mirar atrás un instante para pasarse la abertura.",
      "image": "/images/levels/level-03-03.webp"
    },
    "hound": {
      "faqs": [
        {
          "title": "¿Dónde apunto?",
          "copy": "Ilumina los ojos cuando cargue y aprovecha la pausa para alcanzar la puerta."
        },
        {
          "title": "¿Puedo dejarlo atrás?",
          "copy": "En línea recta te alcanza. Cierra una puerta entre los dos."
        },
        {
          "title": "¿Repito el destello enseguida?",
          "copy": "Aprovecha la primera pausa para retirarte sin depender de otro destello."
        }
      ],
      "coop": "Mientras uno deslumbra al Hound, el otro acciona el interruptor.",
      "heading": "Junto al cuadro eléctrico",
      "story": "Mira hacia la puerta desde el interruptor. Si el Hound viene por ahí, apártate para no atraerlo justo al pomo que necesitas para salir.",
      "image": "/images/levels/level-04-02.webp"
    },
    "male-deathmoth": {
      "faqs": [
        {
          "title": "¿Cómo consigo la gelatina?",
          "copy": "Rocía las polillas pequeñas del hotel y recoge la gelatina."
        },
        {
          "title": "¿Dónde la llevo?",
          "copy": "Vuelve al montaplatos antes de registrar más habitaciones."
        },
        {
          "title": "¿Es peligrosa la polilla pequeña?",
          "copy": "Es inofensiva. La grande de la sala de calderas se comporta de otra manera."
        }
      ],
      "coop": "Repartid la recogida y el transporte entre dos personas.",
      "heading": "La gelatina del hotel",
      "story": "Después de rociar a la polilla, mira el suelo debajo de ella. Comprueba que tienes la gelatina antes de volver al montaplatos.",
      "image": "/images/levels/level-06-02.webp"
    },
    "female-deathmoth": {
      "faqs": [
        {
          "title": "¿Por qué sube la temperatura?",
          "copy": "El calor avisa de una polilla grande cerca. Retrocede despacio."
        },
        {
          "title": "¿El termómetro indica la salida?",
          "copy": "No. Examina las puertas desde un lugar seguro."
        },
        {
          "title": "¿Le apunto con la luz?",
          "copy": "Ilumina el suelo y deja que pase la polilla."
        }
      ],
      "coop": "Avisad de la subida antes de que los demás doblen la esquina.",
      "heading": "Entre calderas",
      "story": "Lee la temperatura antes y después de doblar la esquina. Si sube, vuelve tras la última caldera y comprueba el otro lado antes de avanzar.",
      "image": "/images/levels/level-08-02.webp"
    },
    "partygoer": {
      "faqs": [
        {
          "title": "¿Dónde me escondo en Level Fun?",
          "copy": "Localiza una mesa bajo la que puedas meterte antes de correr."
        },
        {
          "title": "¿Y en Afterparty?",
          "copy": "Escucha la música. Si para, espera a cubierto antes de seguir cargando."
        },
        {
          "title": "¿Por qué falla la escolta?",
          "copy": "Quédate detrás del Partypooper y agáchate a la vez que él. Un paso antes de tiempo puede delatar al grupo."
        }
      ],
      "coop": "Quien tenga las manos libres busca taquillas y avisa de los globos.",
      "heading": "De una mesa a otra",
      "story": "Desde el borde de la mesa observa la siguiente sala. Si te levantas demasiado pronto, atraerás la persecución al siguiente escondite.",
      "image": "/images/levels/level-10-01.webp"
    },
    "scratcher": {
      "faqs": [
        {
          "title": "¿Me ve el Scratcher?",
          "copy": "Se guía por el ruido. Avanza despacio y deja que salga del pasillo."
        },
        {
          "title": "¿Cuándo uso la alarma?",
          "copy": "En la biblioteca desvía la patrulla. Planea la vuelta antes de activarla."
        },
        {
          "title": "¿Puedo pasar corriendo?",
          "copy": "Espera a que gire la patrulla. El ruido de la carrera delata tu dirección."
        }
      ],
      "coop": "Esperad el aviso de quien recoge las cintas.",
      "heading": "Los sonidos de Plastic Mariana",
      "story": "Detente en el umbral y escucha si se alejan los pasos. Pueden pasar dos Scratchers seguidos. No salgas justo detrás del primero.",
      "image": "/images/levels/level-37-02.webp"
    },
    "wretch": {
      "faqs": [
        {
          "title": "¿Me ve a oscuras?",
          "copy": "En el nivel 6 te delata el ruido. Espera si se acerca el punto rojo."
        },
        {
          "title": "¿Estoy a salvo en casa?",
          "copy": "En el nivel 9 abre puertas. Revisa la habitación antes de entrar."
        },
        {
          "title": "¿Qué indica el punto rojo?",
          "copy": "En el nivel 6 el escáner señala el peligro. Observa su movimiento antes de avanzar."
        }
      ],
      "coop": "Uno revisa la casa y el otro vigila la calle.",
      "heading": "Las casas del barrio",
      "story": "Dentro de la casa te ocultas de la patrulla. Si oyes movimiento, deja libre el camino hacia la salida en lugar de quedarte frente al terminal.",
      "image": "/images/levels/level-20.webp"
    },
    "mr-kitty": {
      "faqs": [
        {
          "title": "¿Quién debe mirar a Mr. Kitty?",
          "copy": "La persona perseguida mantiene la mirada mientras retrocede."
        },
        {
          "title": "¿Basta cerrar la puerta?",
          "copy": "Puede abrirla. Localiza un tramo despejado antes de girarte."
        },
        {
          "title": "¿Puede mirarlo otro por mí?",
          "copy": "Si eres el objetivo, sigue mirándolo y deja que los demás recojan las muñecas."
        }
      ],
      "coop": "Dejad que el objetivo retroceda mientras otra persona busca las muñecas.",
      "heading": "Cruzar el umbral de espaldas",
      "story": "Retrocede unos pasos antes de girarte hacia la muñeca. Así tendrás margen si pierdes de vista a Mr. Kitty al recogerla.",
      "image": "/images/levels/level-33-01.webp"
    },
    "snow-angel": {
      "faqs": [
        {
          "title": "¿Lo mata una bola de nieve?",
          "copy": "El impacto revela su silueta y puede reaparecer cerca. Escucha otra vez antes de cruzar la puerta."
        },
        {
          "title": "¿Dónde preparo el tiro?",
          "copy": "Recoge nieve fuera del refugio. Si esperas hasta que llegue a la puerta, tendrás que apuntar por un hueco estrecho."
        }
      ],
      "coop": "Uno vigila las pisadas mientras el otro apunta al árbol apagado. Indicad el lado de la plataforma en vez de decir «detrás de ti».",
      "story": "En la parada, mira a lo largo del banco antes de entrar. Al mirar el cartel das la espalda a la carretera. Si las huellas vienen de los surtidores, apártate hacia la nieve y apunta por delante de ellas.",
      "heading": "Huellas junto a la gasolinera",
      "image": "/images/levels/winter-bench.webp"
    },
    "strangler": {
      "faqs": [
        {
          "title": "¿Puedo acabar la medición durante la persecución?",
          "copy": "Ponte tras una pared. Espera a que se despeje el pasillo y vuelve a la última señal desde el otro lado."
        },
        {
          "title": "¿Corro directo al portal?",
          "copy": "Mira dónde vas a aterrizar. De poco sirve tener espacio para saltar si un Strangler ocupa la cornisa."
        }
      ],
      "coop": "Uno vigila los movimientos y el otro compara los tonos. Guardad silencio durante la melodía.",
      "story": "La primera talla está antes de la pared falsa. Es fácil pasar de largo al correr. Si ya has cruzado, localiza el ordenador de la melodía como punto de vuelta antes de ir a buscarla.",
      "heading": "El tótem antes de la pared",
      "image": "/images/levels/b25-corridor.webp"
    }
  }
}

const sectionNames = {
  en: ['First signs','Where to look','First response','Co-op timing','Where to take cover','Solo and co-op','Reading the danger','Encounters','Before moving on','Related encounters','Player questions'],
  de: ['Erkennungsmerkmale','Unterwegs im Level','Erste Reaktion','Im Team','Richtig ausweichen','Allein und im Team','Verhalten','Fundorte','Vor dem Weitergehen','Ähnliche Begegnungen','Häufige Fragen'],
  fr: ['Signes distinctifs','Sur le terrain','Premier réflexe','En équipe','Comment se protéger','En solo et en équipe','Comportement','Rencontres par niveau','Avant de repartir','Rencontres similaires','Questions fréquentes'],
  es: ['Cómo reconocerlo','En la partida','Primera reacción','En equipo','Cómo ponerse a salvo','En solitario y en equipo','Comportamiento','Encuentros por nivel','Antes de seguir','Encuentros similares','Preguntas frecuentes'],
}

export function encounterGuide(locale: Locale, entity: EntityEntry, routes: EntityLevelAppearance[]): EntityGuide | undefined {
  const tips = encounterTips[locale][entity.addressBar]
  if (!tips || !routes.length) return
  const [core,journal,encounter,team,counter,run,mechanics,route,after,related,faq] = sectionNames[locale]
  const [first, next = first] = routes
  const [one,two] = tips.faqs
  return {
    headings: {core,journal,encounter,team,counter,run,mechanics,route,after,related,faq},
    thesis: first.role, goal: one.copy, signal: first.role, firstMove: first.avoidance, reset: two.copy,
    teammate: tips.coop, mistake: next.avoidance, playerNote: tips.coop, routeEffects: [],
    mechanicsText: one.copy, counterText: two.copy,
    spawnNotes: routes.map(r => ({timing: entity.title,location: r.role,routeEffect: r.avoidance})),
    journal: [{
      label: entity.title,
      title: tips.heading,
      image: tips.image,
      imageAlt: tips.heading,
      paragraphs: [tips.story],
    }],
    runNotes: [{title: entity.title, solo: first.avoidance, coop: tips.coop}],
    tactics: [], debrief: [first.avoidance, next === first ? two.copy : next.avoidance],
    faqs: tips.faqs,
  }
}
