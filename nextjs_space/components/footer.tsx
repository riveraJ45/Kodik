
import Link from 'next/link'
import Image from 'next/image'
import { Code2, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black/20 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="relative w-10 h-10 overflow-hidden rounded-full">
                <Image
                  src="/owl-logo.png"
                  alt="Кодик"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-2xl font-bold gradient-text">Кодик</span>
            </Link>
            <p className="text-muted-foreground mb-4 max-w-md">
              Онлайн школа программирования для детей от 8 до 14 лет. 
              Индивидуальные занятия по 50 минут с опытными преподавателями.
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
              <Code2 className="w-4 h-4" />
              <span>Программирование может изучать каждый ребёнок</span>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex items-center space-x-4">
              <a 
                href="https://vk.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110"
                aria-label="ВКонтакте"
              >
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2zm3.45 14.88h-1.4c-.46 0-.6-.37-1.42-1.19-.72-.69-1.03-.78-1.22-.78-.25 0-.32.07-.32.41v1.08c0 .29-.09.47-1.01.47-1.54 0-3.25-.93-4.45-2.66-1.8-2.62-2.29-4.6-2.29-5-.0-.25.07-.48.41-.48h1.4c.31 0 .42.14.54.47.61 1.73 1.63 3.25 2.05 3.25.16 0 .23-.07.23-.48v-1.88c-.05-.81-.48-.88-.48-1.16 0-.2.17-.41.44-.41h2.2c.26 0 .35.14.35.45v2.53c0 .26.12.35.19.35.16 0 .29-.09.58-.38 1.08-1.21 1.85-3.08 1.85-3.08.1-.2.31-.39.65-.39h1.4c.34 0 .43.17.34.45-.17.81-1.91 3.17-1.91 3.17-.14.23-.19.33 0 .59.14.19.6.59.91.95.55.64 1.08 1.17 1.21 1.55.13.37-.07.56-.43.56z"/>
                </svg>
              </a>
              
              <a 
                href="https://t.me" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110"
                aria-label="Telegram"
              >
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
              </a>
              
              <a 
                href="https://wa.me/79994535664" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Быстрые ссылки</h3>
            <div className="space-y-2 text-sm">
              <Link href="/courses" className="block text-muted-foreground hover:text-primary transition-colors">
                Курсы
              </Link>
              <Link href="/teacher" className="block text-muted-foreground hover:text-primary transition-colors">
                Преподаватель
              </Link>
              <Link href="/quiz" className="block text-muted-foreground hover:text-primary transition-colors">
                Пробный урок
              </Link>
              <Link href="/offer" className="block text-muted-foreground hover:text-primary transition-colors">
                Публичная оферта
              </Link>
              <Link href="/faq" className="block text-muted-foreground hover:text-primary transition-colors">
                FAQ
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Контакты</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@kodik-school.ru" className="hover:text-primary transition-colors">
                  info@kodik-school.ru
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+79991234567" className="hover:text-primary transition-colors">
                  +7 (999) 123-45-67
                </a>
              </div>
              <div className="text-muted-foreground mt-2">
                <p className="text-xs">Поддержка: Пн-Пт 9:00-20:00</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Кодик. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
