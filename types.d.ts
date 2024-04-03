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
  } & LinkWith & TargetBlank

  type PageWithExtras<T> = {
    page: T
    settings: Settings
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
  } & PageWithExtras<SingletonPage<'partnerPage'>>
  
  type PartnerPage = {
    partners: Partner[]
  } & PageWithExtras<SingletonPage<'partnerPage'>>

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

  type SocialMediaLinks = {
    soundcloudUrl: string
    instagramUrl: string
    youtubeUrl: string
    facebookUrl: string
  }

  type Navigation = {
    menuItems: linkWithTitle[]
  }

  type Settings = FooterData & Navgation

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
    _type: 'frontPage'
    title: string,
    seo: Seo
  } & PageMeta<'page'>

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