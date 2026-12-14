import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { location, site } from '@/data/site';
import { googleMapsDirectionsUrl, googleMapsEmbedUrl, googleMapsUrl } from '@/lib/location';
import type { Locale } from '@/lib/locale';
import SocialLinks from './social-links';

export default function LocationSection({ locale = 'ar' }: { locale?: Locale }) {
  const en = locale === 'en';
  const address = en ? site.addressEn : site.address;
  const city = en ? 'Riyadh, Saudi Arabia' : 'الرياض، المملكة العربية السعودية';
  const hours = location.openingHours;

  return <section className="section location-section" aria-labelledby="location-heading">
    <div className="container">
      <div className="location-heading">
        <div>
          <span className="eyebrow">{en ? 'Our location' : 'موقعنا'}</span>
          <h2 id="location-heading">{en ? 'Visit us in Riyadh.' : 'زورونا في الرياض.'}</h2>
          <p>{en ? 'Find us on the map, get directions, or start a conversation before your visit.' : 'اعثر علينا على الخريطة، احصل على الاتجاهات، أو ابدأ الحديث قبل زيارتك.'}</p>
        </div>
        <div className="location-heading-actions">
          <a className="button" href={googleMapsDirectionsUrl(locale)} target="_blank" rel="noopener noreferrer"><Navigation size={18} aria-hidden="true"/>{en ? 'Get directions' : 'الاتجاهات'}</a>
          <a className="text-link" href={googleMapsUrl(locale)} target="_blank" rel="noopener noreferrer">{en ? 'Open in Google Maps' : 'افتح في خرائط Google'}<ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
      </div>
      <div className="location-grid">
        <div className="location-map">
          <iframe src={googleMapsEmbedUrl(locale)} title={en ? 'Google Map showing the Riyadh Gypsum Decor location' : 'خريطة Google لموقع ديكورات جبس بورد الرياض'} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
        </div>
        <div className="location-card">
          <div className="location-address">
            <MapPin size={22} aria-hidden="true"/>
            <div>
              <span className="small-label">{en ? 'Address' : 'العنوان'}</span>
              <h3>{address}</h3>
              <p>{city}</p>
            </div>
          </div>
          <div className="location-actions">
            <a href={site.tel}>
              <span className="location-action-icon"><Phone size={18} aria-hidden="true"/></span>
              <span><small>{en ? 'Call us' : 'اتصل بنا'}</small><bdi>{site.phone}</bdi></span>
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <span className="location-action-icon"><MessageCircle size={18} aria-hidden="true"/></span>
              <span><small>{en ? 'WhatsApp' : 'واتساب'}</small><strong>{en ? 'Chat with us' : 'تحدث معنا'}</strong></span>
            </a>
            <a href={`mailto:${site.email}`}>
              <span className="location-action-icon"><Mail size={18} aria-hidden="true"/></span>
              <span><small>{en ? 'Email' : 'البريد الإلكتروني'}</small><bdi>{site.email}</bdi></span>
            </a>
          </div>
          {hours.length > 0 && <div className="location-hours">
            <div className="location-hours-label"><Clock3 size={18} aria-hidden="true"/><h3>{en ? 'Opening hours' : 'ساعات العمل'}</h3></div>
            <ul>{hours.map((entry) => <li key={`${entry.daysEn}-${entry.hoursEn}`}><span>{en ? entry.daysEn : entry.daysAr}</span><bdi>{en ? entry.hoursEn : entry.hoursAr}</bdi></li>)}</ul>
          </div>}
          <div className="location-social">
            <div>
              <span className="small-label">{en ? 'Follow us' : 'تابعنا'}</span>
              <p>{en ? 'Our official profiles and WhatsApp.' : 'حساباتنا الرسمية وواتساب.'}</p>
            </div>
            <SocialLinks locale={locale}/>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
