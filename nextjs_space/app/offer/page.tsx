
import MegaMenu from '@/components/mega-menu'
import Footer from '@/components/footer'

export default function OfferPage() {
  return (
    <main className="min-h-screen bg-white">
      <MegaMenu />
      
      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
            Публичная оферта
          </h1>
          
          <div className="bg-white border border-gray-200 rounded-xl p-8 space-y-6 text-gray-900 shadow-sm">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">1. Общие положения</h2>
              <p className="text-base leading-relaxed text-gray-700">
                Настоящая публичная оферта (далее — «Оферта») является официальным предложением 
                индивидуального предпринимателя (самозанятого) Ривера Александра Андреевича 
                (далее — «Исполнитель») заключить договор на оказание образовательных услуг 
                в области программирования для детей (далее — «Услуги»).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">2. Данные исполнителя</h2>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 space-y-2">
                <p className="text-gray-900"><strong className="text-gray-900">ФИО:</strong> Ривера Александр Андреевич</p>
                <p className="text-gray-900"><strong className="text-gray-900">Статус:</strong> Самозанятый</p>
                <p className="text-gray-900"><strong className="text-gray-900">ИНН:</strong> 551601369569</p>
                <p className="text-gray-900"><strong className="text-gray-900">Телефон:</strong> <a href="tel:+79994535664" className="text-purple-600 hover:underline">+7 (999) 453-56-64</a></p>
                <p className="text-gray-900"><strong className="text-gray-900">Email:</strong> <a href="mailto:rivera2017s@yandex.ru" className="text-purple-600 hover:underline">rivera2017s@yandex.ru</a></p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">3. Предмет договора</h2>
              <p className="text-base leading-relaxed mb-3 text-gray-700">
                Исполнитель обязуется оказать Заказчику образовательные услуги по обучению 
                программированию в онлайн-формате, а Заказчик обязуется принять и оплатить эти услуги.
              </p>
              <p className="text-base leading-relaxed text-gray-700">
                Услуги предоставляются в форме индивидуальных онлайн-занятий продолжительностью 
                50 минут каждое.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">4. Стоимость и порядок оплаты</h2>
              <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
                <li>Стоимость услуг указана на сайте для каждого курса отдельно</li>
                <li>Оплата производится до начала занятий</li>
                <li>Возможна оплата пакета занятий со скидкой</li>
                <li>Цены могут быть изменены Исполнителем в одностороннем порядке с уведомлением Заказчика</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">5. Права и обязанности сторон</h2>
              
              <h3 className="text-xl font-semibold mb-3 mt-4 text-gray-900">Исполнитель обязуется:</h3>
              <ul className="list-disc list-inside space-y-2 text-base mb-4 text-gray-700">
                <li>Проводить занятия в согласованное время</li>
                <li>Предоставлять качественные образовательные материалы</li>
                <li>Обеспечить индивидуальный подход к обучению</li>
                <li>Предупреждать о переносе занятий не менее чем за 24 часа</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 text-gray-900">Заказчик обязуется:</h3>
              <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
                <li>Своевременно оплачивать услуги</li>
                <li>Обеспечить присутствие ребенка на занятиях</li>
                <li>Предупреждать об отмене занятия не менее чем за 24 часа</li>
                <li>Предоставить необходимое техническое оборудование (компьютер, интернет)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">6. Отмена и перенос занятий</h2>
              <ul className="list-disc list-inside space-y-2 text-base text-gray-700">
                <li>При отмене занятия Заказчиком менее чем за 24 часа, занятие считается проведенным</li>
                <li>Пропущенные без уведомления занятия не компенсируются</li>
                <li>При отмене занятия Исполнителем, занятие переносится на другое удобное время или компенсируется</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">7. Возврат средств</h2>
              <p className="text-base leading-relaxed text-gray-700">
                Возврат оплаченных средств производится при отказе от услуг до начала занятий. 
                После начала обучения возврат производится пропорционально непроведенным занятиям 
                за вычетом стоимости уже проведенных уроков.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">8. Конфиденциальность</h2>
              <p className="text-base leading-relaxed text-gray-700">
                Исполнитель обязуется не разглашать персональные данные Заказчика третьим лицам. 
                Обработка персональных данных осуществляется в соответствии с законодательством РФ.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">9. Ответственность сторон</h2>
              <p className="text-base leading-relaxed text-gray-700">
                За неисполнение или ненадлежащее исполнение обязательств по настоящей Оферте 
                стороны несут ответственность в соответствии с законодательством Российской Федерации.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">10. Разрешение споров</h2>
              <p className="text-base leading-relaxed text-gray-700">
                Все споры и разногласия решаются путем переговоров. В случае невозможности 
                достижения соглашения, споры разрешаются в соответствии с действующим 
                законодательством Российской Федерации.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">11. Заключительные положения</h2>
              <p className="text-base leading-relaxed mb-3 text-gray-700">
                Акцептом настоящей Оферты является оплата услуг Заказчиком. С момента акцепта 
                Оферта считается заключенной на условиях, изложенных в настоящем документе.
              </p>
              <p className="text-base leading-relaxed text-gray-700">
                Исполнитель вправе вносить изменения в настоящую Оферту. Изменения вступают 
                в силу с момента их опубликования на сайте.
              </p>
            </section>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Дата публикации: {new Date().toLocaleDateString('ru-RU')}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  )
}
