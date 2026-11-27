import { siteConfig } from './config'

export default function RustoreBadge({ business = false }: { business?: boolean }) {
  const packageName = business ? 'ru.lanwash.business' : 'ru.lanwash.app'
  const href = new URL(business ? siteConfig.businessRustoreUrl : siteConfig.rustoreUrl)
  href.searchParams.set('utm_source', 'available_in_rustore')
  href.searchParams.set('utm_medium', packageName)
  href.searchParams.set('rsm', '1')
  href.searchParams.set('mt_link_id', 'iios36')
  href.searchParams.set('mt_sub1', packageName)

  return (
    <a className="rustore-store-link" href={href.toString()} target="_blank" rel="noopener noreferrer">
      <img src="/rustore-badge-blue.svg" width="188" height="63" alt="Скачайте из RuStore" />
    </a>
  )
}
