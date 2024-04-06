import { TypedObject } from '@portabletext/types';

declare global {

  type Slug = {
    current: string
    _type: 'slug'
  }

  type BaseLink = {
    type: 'dynamicPage' | 'listPage' | 'url'
    dynamicPage?: Page
    listPage?: string
    url?: string
    targetBlank?: boolean
  }

  type TargetBlank = {
    targetBlank?: boolean
  }

  type LinkWithTitle = {
    _type: 'linkWithTitle'
    title: string
  } & BaseLink & TargetBlank

  type Link = {
    _type: 'link'
  } & BaseLink & TargetBlank

  type PageWithExtras<T> = {
    page: T
    settings: SiteSettings
  }

  type Partner = {
    title: string
    longTitle?: string
    slug: Slug
    logo: ImageReference
    introText: string
    content: TypedObject
    url: string
    links?: {
      title: string
      url: string
    }[]
  }

  type SinglePartnerPage = {
    page: Partner
  } & PageWithExtras<Page>
  
  type PartnerPage = {
    partners: Partner[]
  } & PageWithExtras<SingletonPage<'partnerPage'>>

  type DynamicPage = PageWithExtras<Page>

  type AllPageTypes = DynamicPage | ActivityPage | RecordingPage | EventPage | PartnerPage | SinglePartnerPage

  type ActivityPage = {
    activities: Activity[]
  } & PageWithExtras<SingletonPage<'activityPage'>>

  type RecordingPage = {
    recordings: Recording[]
  } & PageWithExtras<SingletonPage<'recordingPage'>>

  type Recording = {
    title: string
    date: string
    activity: Activity
    type: 'imageWithLink' | 'embedHtml'
    embedHtml?: string
    image?: ImageReference
    link?: Link
  }

  type EventPage = {
    events: Event[]
    pastEvents: Event[]
  } & PageWithExtras<SingletonPage<'eventPage'>>

  type FooterData = {
    fundingNoteLink: LinkWithTitle
    socialMediaLinks: SocialMediaLinks
  }

  type MailchimpConfigObject = {
    mailchimpConfig: MailchimpConfig
  }

  type MailchimpConfig = {
    listId: string
    dataCenter: string
    apiKey: string
  }

  type Sitemap = {
    pages: Page[]
    partners: SinglePartner[]
    activityPage: SingletonPage<'activityPage'>
    eventPage: SingletonPage<'eventPage'>
    partnerPage: SingletonPage<'partnerPage'>
    recordingPage: SingletonPage<'recordingPage'>
    frontPage: FrontPage
  }

  type SocialMediaLinks = {
    soundcloudUrl: string
    instagramUrl: string
    youtubeUrl: string
    facebookUrl: string
  }

  type NavigationItem = {
    title: string
    href: string
    relativeUrl: string
    target: string
  }

  type Navigation = {
    menuItems: LinkWithTitle[]
    activityPage: SingletonPage<'activityPage'>
    eventPage: SingletonPage<'eventPage'>
    partnerPage: SingletonPage<'partnerPage'>
    recordingPage: SingletonPage<'recordingPage'>
  }

  type NewsletterSettings = {
    newsletterSignupActive: boolean,
    newsletterSignupPrivacyPolicyLink: Link,
  }

  type SiteSettings = FooterData & Navgation & MailchimpConfig & NewsletterSettings

  type PageMeta<T> = {
    _type: T
    _rev: string
    _id: string
    _updatedAt: string
    _createdAt: string
  }

  type Seo = {
    metaTitle: string
    metaDescription: string
    openGraphImage: ImageReference
  }

  type Page = {
    title: string
    slug: Slug
    content: TypedObject
    seo: Seo
  } & PageMeta<'page'>

  type SinglePartner = Partner & PageMeta<'page'>

  type Activity = {
    title: string
    content?: string
  }

  type Event = {
    title: string
    content?: string
    date?: string
    activity?: Activity
    linkTitle?: string
    links?: {
      title: string
      url: string
    }[]
  }

  type SingletonPage<Type> = {
    title: string,
    content: TypedObject
    seo: Seo
  } & PageMeta<Type>

  type FrontPage = {
    title: string
    seo: Seo
  } & PageMeta<'frontPage'>

  type StaticPage = {
    title: string
    value: string
    type: 'eventPage' | 'activityPage' | 'partnerPage' | 'recordingPage'
  }

  type SocialMediaItem = {
    title: string
    href: string
  }

  type ImageReference = {
    _type: 'image'
    asset: {
      _ref: string
    }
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
}