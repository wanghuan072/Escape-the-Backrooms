import { AdPlacement } from '@/components/ads/AdPlacement'
import { IntrinsicImage } from '@/components/content/IntrinsicImage'
import { getLevelCategoryKey, getLevels } from '@/lib/data/levels'
import { getMapLevelRelation, getMapsForLevel } from '@/lib/data/map-level-relations'
import { RelatedContentLinks } from '@/components/content/RelatedContentLinks'
import { VideoChapters } from '@/components/content/VideoChapters'
import { localizedPath, translate } from '@/lib/i18n/messages'
import { siteConfig } from '@/config/site'
import { JsonLd, pageJsonLd } from '@/seo/json-ld'
import { extractVideoHighlights, identifyFirstVideoIframe, optimizeRichHtml, splitRichHtmlAtFirstIframe, splitRichHtmlAtFirstParagraph } from '@/lib/html/media'
import { addContextualLinks } from '@/lib/html/contextual-links'
import { getYouTubeVideo } from '@/lib/data/youtube'
import { localizeVideoChapters } from '@/lib/data/video-chapter-copy'
import { getLevelGuideCopy, getRouteCheck, getLocalizedMultiplayerNote } from '@/lib/data/level-guide-copy'
import { getEntitiesForLevel } from '@/lib/data/entity-relations'
import type { LevelEntry } from '@/types/level'
import type { Locale } from '@/types/locale'
import '@/style/page/levels/level-detail-page.module.css'

export default function LevelDetailPage({ locale, level }: { locale: Locale; level: LevelEntry }) {
  const video = getYouTubeVideo(level.detailsHtml)
  const guideCopy = getLevelGuideCopy(locale)
  const allLevels = getLevels(locale)
  const index = allLevels.findIndex((entry) => entry.id === level.id)
  const illustrated = [38, 39, 40].includes(Number(level.id))
  const previous = index > 0 ? allLevels[index - 1] : undefined
  const next = index >= 0 && index < allLevels.length - 1 ? allLevels[index + 1] : undefined
  const relatedMaps = getMapsForLevel(locale, level.id)
  const levelEntities = getEntitiesForLevel(locale, getLevels('en').find(entry => entry.id === level.id)?.addressBar ?? level.addressBar)
  const mapLinkedHtml = addContextualLinks(level.detailsHtml, relatedMaps.flatMap((map) => {
    const relation = getMapLevelRelation(map.id)
    if (!relation) return []
    return [{
      paragraph: relation.levelLinkParagraph,
      lead: translate(locale, 'levelDetailPage.inlineMapLink'),
      href: localizedPath(`/maps-keys/${map.addressBar}`, locale),
      label: map.title,
    }]
  }))
  const levelHtml = addLevelEntityContext(locale, level.id, mapLinkedHtml)
  const highlights = extractVideoHighlights(levelHtml)
  const { remainingHtml: afterIntroHtml } = splitRichHtmlAtFirstParagraph(highlights.remainingHtml)
  const { videoHtml, remainingHtml } = splitRichHtmlAtFirstIframe(afterIntroHtml)
  const chapters = video ? localizeVideoChapters(locale, video.id, video.chapters ?? []) : []
  const contentUpdatedAt = level.contentUpdatedAt ?? video?.updatedAt
  return (
    <>
    <JsonLd data={pageJsonLd(level.seo.title || level.title, level.seo.description || level.description, `${siteConfig.url}${localizedPath(`/levels/${level.addressBar}`, locale)}`, 'Article', { authorName: 'Frontline Pathfinder', authorUrl: siteConfig.social.youtube, dateModified: contentUpdatedAt })} />
    <div className="level-detail-view">
      <section className="page-hero level-hero"><div className="container"><div className="header-content"><div className="title-section"><div className="level-eyebrow-row"><span className="level-eyebrow">{translate(locale, `levelsPage.categories.${getLevelCategoryKey(level)}`)}</span>{level.isLatest && <span className="latest-level-inline">{translate(locale, 'levelsPage.latestBadge')}</span>}</div><h1 className="page-title">{level.pageTitle}</h1>{illustrated && <div className="route-byline">Frontline Pathfinder · {new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(contentUpdatedAt!))}</div>}{video && <LevelVideoMeta locale={locale} video={video} contentUpdatedAt={contentUpdatedAt} />}<p className="level-hero-summary">{level.description}</p>{highlights.items.length > 0 && <div className="level-video-highlights"><div className="video-highlights-title">{guideCopy.highlights}</div><div className="video-highlights-grid">{highlights.items.map((item, index) => <div className="video-highlight" key={index} dangerouslySetInnerHTML={{ __html: item }} />)}</div></div>}</div><div className="level-hero-visual">{level.imageUrl ? <IntrinsicImage src={level.imageUrl} alt={level.imageAlt || level.title} priority sizes="(max-width: 768px) 100vw, 42vw" /> : <span>{level.title}</span>}</div></div></div></section>
      <section className="detail-content"><div className="container"><div className="content-layout">
        <main className="main-content">
          <div className="content-body level-overview v-html-style" dangerouslySetInnerHTML={{ __html: optimizeRichHtml(remainingHtml) }} />
          {videoHtml && <AdPlacement className="level-inline-ad level-video-ad" horizontal label={translate(locale, 'levelDetailPage.advertisement')} />}
          {videoHtml && <div id="video-guide" className="content-body level-video-guide v-html-style" dangerouslySetInnerHTML={{ __html: optimizeRichHtml(identifyFirstVideoIframe(videoHtml, `${level.title} — ${guideCopy.embeddedVideo}`)) }} />}
          {chapters.length ? <VideoChapters chapters={chapters} title={guideCopy.videoChapters} /> : null}
          {!illustrated && <LevelResearchNotes locale={locale} levelId={level.id} />}
          {levelEntities.length > 0 && <LevelEntities locale={locale} entries={levelEntities} />}
          <RelatedContentLinks
            title={translate(locale, 'levelDetailPage.relatedMaps.title')}
            actionLabel={translate(locale, 'levelDetailPage.relatedMaps.action')}
            links={relatedMaps.map((map) => ({
              href: localizedPath(`/maps-keys/${map.addressBar}`, locale),
              title: map.title,
              description: map.description,
              imageUrl: map.imageUrl,
              imageAlt: map.imageAlt,
            }))}
          />
          {(previous || next) && <div className="nav-links">
            {previous && <a href={localizedPath(`/levels/${previous.addressBar}`, locale)} className="nav-link prev-link"><span className="nav-arrow">←</span><div className="nav-content"><span className="nav-label">{translate(locale, 'levelDetailPage.navigation.previous')}</span><span className="nav-title">{previous.title}</span></div></a>}
            {next && <a href={localizedPath(`/levels/${next.addressBar}`, locale)} className="nav-link next-link"><div className="nav-content"><span className="nav-label">{translate(locale, 'levelDetailPage.navigation.next')}</span><span className="nav-title">{next.title}</span></div><span className="nav-arrow">→</span></a>}
          </div>}
          <AdPlacement className="level-footer-ad" horizontal label={translate(locale, 'levelDetailPage.advertisement')} />
        </main>
        <aside className="sidebar">
          <AdPlacement hideOnMobile />
          {level.sideBarInfo && <div className="info-card">{level.sideBarInfo.name && <div className="info-header"><h3 className="info-title">{level.sideBarInfo.name}</h3></div>}<div className="info-content">{level.sideBarInfo.difficulty && <div className="info-row"><div className="info-label">{translate(locale, 'levelDetailPage.sidebar.difficulty')}</div><div className="info-value-text">{level.sideBarInfo.difficulty}</div></div>}{level.sideBarInfo.objectives && <div className="info-row"><div className="info-label">{translate(locale, 'levelDetailPage.sidebar.objectives')}</div><div className="info-value-text">{level.sideBarInfo.objectives}</div></div>}</div></div>}
          <AdPlacement hideOnMobile />
        </aside>
      </div></div></section>
    </div>
    </>
  )
}

function addLevelEntityContext(locale: Locale, levelId: string | number, html: string) {
  if (Number(levelId) === 10) {
    const branch = { en: 'Take the purple balloon door for', de: 'Die lila Tür mit Ballons führt zur', fr: 'La porte violette aux ballons mène à', es: 'La puerta morada con globos lleva a' }[locale]
    return html + `<p>${branch} <a href="${localizedPath('/levels/escape-the-backrooms-afterparty-guide', locale)}">Afterparty</a> → <a href="${localizedPath('/levels/level-37-the-poolrooms-Walkthrough', locale)}">Poolrooms</a>.</p>`
  }
  const bacteriaHref = localizedPath('/entities/bacteria', locale)
  const lobbyHref = localizedPath('/levels/level-0-the-lobby-Walkthrough', locale)
  const replacements: Record<Locale, readonly [string, string]> = {
    en: ['not the roaming Bacteria from Level 0', `not the roaming <a href="${bacteriaHref}">Bacteria</a> from <a href="${lobbyHref}">Level 0</a>`],
    de: ['nicht um eine umherlaufende Bacteria aus Level 0', `nicht um eine umherlaufende <a href="${bacteriaHref}">Bacteria</a> aus <a href="${lobbyHref}">Level 0</a>`],
    fr: ['non de la Bacteria mobile du niveau 0', `non de la <a href="${bacteriaHref}">Bacteria</a> mobile du <a href="${lobbyHref}">niveau 0</a>`],
    es: ['no la Bacteria móvil del nivel 0', `no la <a href="${bacteriaHref}">Bacteria</a> móvil del <a href="${lobbyHref}">nivel 0</a>`],
  }
  const [from, to] = replacements[locale]
  const withBacteriaLink = String(levelId) === '11' ? html.replace(from, to) : html

  const entityHref = (slug: string) => localizedPath(`/entities/${slug}`, locale)
  const contextualNotes: Partial<Record<string, Record<Locale, string>>> = {
    '19': {
      en: `<p>On the street sections, <a href="${entityHref('neighborhood-watch')}">Neighborhood Watch</a> is the reason to choose the next house before opening the door. Its patrol and the <a href="${entityHref('wretch')}">Wretch</a> houses create two different problems: break the street sightline first, then enter with an interior exit in mind.</p>`,
      de: `<p>Auf den Straßenabschnitten ist <a href="${entityHref('neighborhood-watch')}">Neighborhood Watch</a> der Grund, das nächste Haus vor dem Öffnen der Tür festzulegen. Seine Patrouille und die <a href="${entityHref('wretch')}">Wretch</a>-Häuser sind zwei verschiedene Probleme: Brecht zuerst die Straßensicht, dann geht mit einem Innenraum-Ausweg hinein.</p>`,
      fr: `<p>Dans les rues, <a href="${entityHref('neighborhood-watch')}">Neighborhood Watch</a> oblige à choisir la prochaine maison avant d’ouvrir la porte. Sa patrouille et les maisons à <a href="${entityHref('wretch')}">Wretch</a> sont deux problèmes distincts : cassez d’abord la ligne de vue dans la rue, puis entrez avec une sortie intérieure en tête.</p>`,
      es: `<p>En las calles, <a href="${entityHref('neighborhood-watch')}">Neighborhood Watch</a> obliga a elegir la siguiente casa antes de abrir la puerta. Su patrulla y las casas con <a href="${entityHref('wretch')}">Wretch</a> son problemas distintos: romped primero la visión de la calle y luego entrad con una salida interior pensada.</p>`,
    },
    '20': {
      en: `<p>Level 10 uses two <a href="${entityHref('faceling')}">Faceling</a> behaviors that should not be mixed: turn back to push off the Stalker, then use roads, fences, and windmills as escape landmarks when the Farmer’s chainsaw starts.</p>`,
      de: `<p>Level 10 nutzt zwei <a href="${entityHref('faceling')}">Faceling</a>-Verhalten, die nicht vermischt werden sollten: Dreht euch zum Stalker um und nutzt Straße, Zaun und Windmühle als Fluchtmarken, sobald die Kettensäge des Farmers startet.</p>`,
      fr: `<p>Le niveau 10 emploie deux comportements de <a href="${entityHref('faceling')}">Faceling</a> qu’il ne faut pas confondre : regardez le Stalker, puis utilisez routes, clôtures et moulins comme repères de fuite quand la tronçonneuse du Farmer démarre.</p>`,
      es: `<p>El Nivel 10 usa dos comportamientos de <a href="${entityHref('faceling')}">Faceling</a> que no conviene mezclar: mirad atrás para alejar al Stalker y usad carreteras, vallas y molinos como referencias de salida cuando arranque la motosierra del Farmer.</p>`,
    },
    '27': {
      en: `<p>The friendly <a href="${entityHref('partypooper')}">Partypooper</a> is the timing reference for this corridor. Stay behind it and copy the full crouch-and-stand cycle; moving ahead turns the nearby <a href="${entityHref('partygoer')}">Partygoer</a> window into a guess.</p>`,
      de: `<p>Der freundliche <a href="${entityHref('partypooper')}">Partypooper</a> ist der Timing-Hinweis für diesen Flur. Bleibt hinter ihm und spiegelt den vollständigen Hock-und-Steh-Ablauf; wer vorläuft, macht das Fenster beim nahen <a href="${entityHref('partygoer')}">Partygoer</a> zum Ratespiel.</p>`,
      fr: `<p>Le <a href="${entityHref('partypooper')}">Partypooper</a> amical sert de repère de timing dans ce couloir. Restez derrière lui et copiez tout le cycle accroupi-debout ; le dépasser transforme la fenêtre du <a href="${entityHref('partygoer')}">Partygoer</a> proche en devinette.</p>`,
      es: `<p>El <a href="${entityHref('partypooper')}">Partypooper</a> amistoso marca el ritmo de este pasillo. Quedaos detrás y copiad todo el ciclo de agacharse y levantarse; adelantarlo convierte la ventana del <a href="${entityHref('partygoer')}">Partygoer</a> cercano en una adivinanza.</p>`,
    },
  }
  const note = contextualNotes[String(levelId)]?.[locale]
  return note ? withBacteriaLink.replace(/<\/p>/, `</p>${note}`) : withBacteriaLink
}

function LevelEntities({ locale, entries }: { locale: Locale; entries: ReturnType<typeof getEntitiesForLevel> }) {
  return <section className="level-entities" aria-labelledby="level-entities-title">
    <div className="level-entities-kicker">{translate(locale, 'levelDetailPage.entities.kicker')}</div>
    <h2 id="level-entities-title">{translate(locale, 'levelDetailPage.entities.title')}</h2>
    <p>{translate(locale, 'levelDetailPage.entities.intro')}</p>
    <div className="level-entities-list">{entries.map(({ entity, appearance }) => {
      const href = localizedPath(`/entities/${entity.addressBar}`, locale)
      return <article key={entity.id} className="level-entity-encounter">
        <header><span className={`entity-threat ${entity.dangerClass ?? ''}`}>{entity.dangerLevel}</span><h3><a href={href}>{entity.title}</a></h3></header>
        <div className="level-entity-notes">
          <div><span>{translate(locale, 'levelDetailPage.entities.encounter')}</span><p>{appearance.role}</p></div>
          <div><span>{translate(locale, 'levelDetailPage.entities.avoid')}</span><p>{appearance.avoidance}</p></div>
        </div>
        <a className="level-entity-link" href={href}>{translate(locale, 'levelDetailPage.entities.dossier')} <b aria-hidden="true">→</b></a>
      </article>
    })}</div>
  </section>
}

function LevelResearchNotes({ locale, levelId }: { locale: Locale; levelId: string | number }) {
  const check = getRouteCheck(locale, levelId)
  if (!check) return null
  const coOpNote = getLocalizedMultiplayerNote(locale, levelId)
  return <section className="level-research-notes" aria-labelledby="field-notes-title">
    <div className="level-research-kicker">{translate(locale, 'levelDetailPage.research.kicker')}</div>
    <div id="field-notes-title" className="level-research-title">{translate(locale, 'levelDetailPage.research.title')}</div>
    <p>{check}</p>
    <div className="level-research-coop"><span>{translate(locale, 'levelDetailPage.research.multiplayer')}</span><p>{coOpNote}</p></div>
  </section>
}

function LevelVideoMeta({ locale, video, contentUpdatedAt }: { locale: Locale; video: NonNullable<ReturnType<typeof getYouTubeVideo>>; contentUpdatedAt?: string }) {
  const guideCopy = getLevelGuideCopy(locale)
  const date = contentUpdatedAt
    ? new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : locale, { month: 'long', year: 'numeric' }).format(new Date(`${contentUpdatedAt}T00:00:00Z`))
    : null
  const duration = `${Math.floor(video.durationSeconds / 60)}:${String(video.durationSeconds % 60).padStart(2, '0')}`
  return <div className="level-video-meta">
    <div className="level-guide-facts">
      <div><span className="level-meta-label">{guideCopy.author}</span><span>Frontline Pathfinder</span></div>
      {date && <div><span className="level-meta-label">{guideCopy.updated}</span><span>{date}</span></div>}
      <div><span className="level-meta-label">{guideCopy.duration}</span><span>{duration}</span></div>
    </div>
    <div className="level-social-links">
      <a className="level-youtube-link" href={video.url} target="_blank" rel="noopener noreferrer" aria-label={guideCopy.watchVideo}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>
      </a>
    </div>
  </div>
}
