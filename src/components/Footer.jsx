

function Footer() {
  return (
    <footer className="bg-white">
      <div className="container mx-auto">
        <div className="flex justify-between py-[32px]">
          <div className="flex flex-col gap-[160px]">
            <div className="flex gap-3">
              <img src="/Group 2 (1).png" alt="" />
              <h1 className="text-2xl font-bold">Куда Пицца</h1>
            </div>
            <p className="text-sm">© Copyright 2021 — Куда Пицца</p>
          </div>
          <div>
            <ul className="flex flex-col gap-[22px]">
              <li className="text-[20px] font-[600]">Куда пицца</li>
              <li className="text-[16px] font-[400]">О компании</li>
              <li className="text-[16px] font-[400]">Пользовательское соглашение</li>
              <li className="text-[16px] font-[400]">Условия гарантии</li>
            </ul>
          </div>
          <div>
            <ul className="flex flex-col gap-[22px]">
              <li className="text-[20px] font-[600]">Помощь</li>
              <li className="text-[16px] font-[400]">Ресторан</li>
              <li className="text-[16px] font-[400]">Контакты</li>
              <li className="text-[16px] font-[400]">Поддержка</li>
              <li className="text-[16px] font-[400]">Отследить заказ</li>
            </ul>
          </div>
          <div>
            <ul className="flex flex-col gap-[22px]">
              <li className="text-[20px] font-[600]">Контакты</li>
              <li className="text-[16px] font-[400]">+7 (926) 223-10-11</li>
              <li className="text-[16px] font-[400]">Москва, ул. Юных Ленинцев, д.99</li>
              <div className="flex gap-[30px]">
                <li className="text-[16px] font-[400]">Facebok</li>
                <li className="text-[16px] font-[400]">Instagram</li>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer