import { TypedObject } from '@portabletext/types'

declare global {

  // GENERIC
  type GenericLink = {
    title: string
    url: string
  }

  // DOCUMENT FIELD TYPES
  type Slug = {
    current: string
    _type: 'slug'
  }

  type LogoHeader = {
    _type: 'logoHeader'
    logo: ImageReference
    title: string
    size: 1 | 2 | 3 | 4 | 5 | 6
  }

  type EmbedCode = {
    _type: 'embedCode'
    embedHtml: string
    embedHtmlAspectRatio?: boolean
  }

  type FileReference = {
    _type: 'file'
    asset: {
      _id: string
      url: string
    }
  }

  type ImageAsset = {
    _ref: string
    _id: string
    url: string
    altText?: string
    title?: string
  }

  type ImageReference = {
    _type: 'image'
    asset: ImageAsset
    /*
    aspectRatio?: AspectRatio
    alt: string
    crop?: {
      _type?: string
      left: number
      bottom: number
      right: number
      top: number
    }
    hotspot?: {
      _type?: string
      width: number
      height: number
      x: number
      y: number
    }
    */
  }
  
  type ActivityAttributes = {
    date?: string
    activity?: ActivityDocument
  }

  // SEO
  type BaseSeo = {
    metaTitle: string
    metaDescription: string
    openGraphImage: ImageReference
  }

  type Seo = {
    indexPage: boolean
  } & BaseSeo

  type GlobalSeo = {
    indexSite: boolean
    siteTitle: string
    titleDelimiter: string
  } & BaseSeo

  type Robots = {
    index: boolean
    follow: boolean
  }


  // LINK TYPES
  type BaseLink = {
    type: 'dynamicPage' | 'listPage' | 'url'
    dynamicPage?: Page
    listPage?: ListPageTypeStrings
    listPageObject: {
      title: string
    }
    url?: string
    targetBlank?: boolean
  }

  type LinkTargetBlank = {
    targetBlank?: boolean
  }

  type LinkWithTitle = {
    _type: 'linkWithTitle'
    title: string
  } & BaseLink & LinkTargetBlank

  type Link = {
    _type: 'link'
  } & BaseLink & LinkTargetBlank

  type InlineLink = {
    blank: boolean
    href: string
    align: 'left' | 'center' | 'right'
    buttonStyle: boolean
  }

  // SETTINGS
  type FooterData = {
    fundingNoteLink: LinkWithTitle
    partners: SinglePartnerDocument[]
    strategicPartners: SinglePartnerDocument[]
    strategicPartnersLink: Link
    privacyPolicyLinkActive: boolean
    privacyPolicyLink: Link
  }

  type MailchimpConfig = {
    listId: string
    dataCenter: string
    apiKey: string
  }

  type SiteSettings = {
    seo: GlobalSeo
  } & FooterData & SanityNavigation & MailchimpConfig

  // LAYOUT DATA
  type LayoutData = {
    footer: FooterData
  } & SanityNavigation
  type ResolvedLayoutData = {
    footer: FooterData
  } & ResolvedSanityNavigation


  // NAVIGATION
  type SanityNavigation = {
    navigation: SanityNavigationItems
  }
  type SanityNavigationItems = SanityNavigationItem[]
  type SanityNavigationItem = LinkWithTitle

  type ResolvedSanityNavigation = {
    navigation: ResolvedSanityNavigationItems
  }
  type ResolvedSanityNavigationItems = ResolvedSanityNavigationItem[]
  type ResolvedSanityNavigationItem = {
    title: string
    href: string
    relativeUrl: string
    target: string
  }

  // PAGE METADATA TYPES
  type GlobalData = {
    settings: SiteSettings
  }

  type DocumentMeta<T> = {
    _type: T
    _rev: string
    _id: string
    _updatedAt: string
    _createdAt: string
  }

  // FRONT PAGE
  type NewsletterSettings = {
    newsletterSignupActive: boolean,
    newsletterSignupPrivacyPolicyText: TypedObject,
  }

  type FrontPageDocument = {
    heading: string
    slug: Slug
    pageTitle: string
    pageDescription: string
    content: TypedObject
    ctaLink: LinkWithTitle
    seo: Seo
    socialMediaLinks: SocialMediaLinks
  } & NewsletterSettings & DocumentMeta<'frontPage'>

  type FrontPage = {
    page: FrontPageDocument
    upcomingEvent: EventDocument
  } & GlobalData
  
  // PARTNER PAGE - SINGLE
  type SinglePartnerDocument = {
    title: string
    pageTitle: string
    pageDescription: string
    parentPageTitle?: string
    longTitle?: string
    slug: Slug
    logo: ImageReference
    logoHover: ImageReference
    introText: TypedObject
    content: TypedObject
    url: string
    seo: Seo
    links?: GenericLink[]
  } & DocumentMeta<'partner'>

  type SinglePartnerPage = {
    page: SinglePartnerDocument
  } & GlobalData

  // PARTNER PAGE - LIST
  type AdditionalPartnerContentItem = {
    title: string
    content: TypedObject
    displayReadMoreLink: boolean
    readMoreLink: LinkWithTitle
  }

  type PartnerPageDocument = {
    title: string
    slug: Slug
    pageTitle: string
    pageDescription: string
    content: TypedObject
    seo: Seo
    partners: SinglePartnerDocument[]
    additionalContent: AdditionalPartnerContentItem[]
  } & DocumentMeta<'partnerPage'>

  type PartnerPage = {
    page: PartnerPageDocument
  } & GlobalData

  type StrategicPartner = {
    title: string
    logo: ImageReference
    logoHover: ImageReference
    url: string
  }

  // ACTIVITY PAGE
  type ActivityDocument = {
    title: string
    content?: TypedObject
  } & DocumentMeta<'activity'>

  type ActivityPageDocument = {
    title: string
    slug: Slug
    pageTitle: string
    pageDescription: string
    content: TypedObject
    seo: Seo
  } & DocumentMeta<'activityPage'>

  type ActivityPage = {
    page: ActivityPageDocument
    activities: ActivityDocument[]
  } & GlobalData

  // EVENT PAGE
  type EventDocument = {
    title: string
    content?: TypedObject
    date?: string
    activity?: ActivityDocument
    linkTitle?: string
    links?: EventLink[]
  } & ActivityAttributes & DocumentMeta<'event'>

  type EventLink = {
    shouldExpire: boolean
  } & GenericLink

  type EventPageDocument = {
    title: string
    slug: Slug
    pageTitle: string
    pageDescription: string
    content: TypedObject
    seo: Seo
  } & DocumentMeta<'eventPage'>

  type EventPage = {
    page: EventPageDocument
    events: EventDocument[]
    pastEvents: EventDocument[]
  } & GlobalData

  // RECORDING PAGE
  type RecordingDocument = {
    title: string
    content: TypedObject
    type: 'imageWithLink' | 'embedHtml'
    embedHtml?: string
    embedHtmlAspectRatio?: boolean
    image?: ImageReference
    link?: LinkWithTitle
  } & ActivityAttributes

  type RecordingPageDocument = {
    title: string
    slug: Slug
    pageTitle: string
    pageDescription: string
    content: TypedObject
    seo: Seo
  } & DocumentMeta<'recordingPage'>

  type RecordingPage = {
    page: RecordingPageDocument
    recordings: RecordingDocument[]
  } & GlobalData

  // DYNAMIC PAGE
  type PageDocument = {
    title: string
    pageTitle: string
    pageDescription: string
    content: TypedObject
    seo: Seo
    slug: Slug
  } & DocumentMeta<'page'>

  type DynamicPage = {
    page: PageDocument
  } & GlobalData

  // STATIC PAGE LIST TYPES
  type StaticListPage = {
    title: string
    slug: StaticSlugs
    type: ListPageTypeStrings
  }

  type SingletonPageTypes = FrontPage | PartnerPage | EventPage | ActivityPage | RecordingPage
  type SingletonPageDocumentTypes = FrontPageDocument | PartnerPageDocument | ActivityPageDocument | RecordingPageDocument | EventPageDocument
  
  type ListableDocumentType = EventDocument | ActivityDocument | RecordingDocument
  type StaticSlugs = 'events' | 'activities' | 'partners' | 'recordings'
  type ListPageTypeStrings = 'eventPage' | 'activityPage' | 'partnerPage' | 'recordingPage'
  type ListPageTypes = EventPage | ActivityPage | PartnerPage | RecordingPage
  type ListPageDocumentTypes = EventPageDocument | ActivityPageDocument | PartnerPageDocument | RecordingPageDocument

  type AllPageTypes = SinglePartnerPage | DynamicPage | SingletonPageTypes

  type AllSlugableSubPageTypes = SinglePartnerPage | DynamicPage | PartnerPage | EventPage | ActivityPage | RecordingPage
  type AllSlugableSubPageDocumentTypes = SinglePartnerDocument | PageDocument | PartnerPageDocument | EventPageDocument | ActivityPageDocument | RecordingPageDocument

  type AllSlugablePageTypes = SinglePartnerPage | DynamicPage | SingletonPageTypes
  type AllSlugablePageDocumentTypes = SinglePartnerDocument | PageDocument | SingletonPageDocumentTypes
  
  type Sitemap = {
    pages: PageDocument[]
    partners: SinglePartnerDocument[]
    activities: ActivityDocument[]
    events: EventDocument[]
    recordings: RecordingDocument[]
    activityPage: ActivityPageDocument
    eventPage: EventPageDocument
    partnerPage: PartnerPageDocument
    recordingPage: RecordingPageDocument
    frontPage: FrontPageDocument
    globalSeo: GlobalSeo
  }

  type SocialMediaLinks = {
    soundcloudUrl: string
    instagramUrl: string
    youtubeUrl: string
    facebookUrl: string
  }
  
  type SocialMediaItem = {
    title: string
    href: string
  }

  // ASSORTED TYPES
  type NewsletterSignupResult = {
    message: string
    resubscribeUrl?: string
    success: boolean
  }
}