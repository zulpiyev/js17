const nav = document.querySelector(".nav"),
    sun = document.querySelector(".sun"),
    navLinks1 = document.querySelectorAll(".nav__link"),
    nav__list = document.querySelector(".nav__list"),
    nav__logo = document.querySelector(".nav__logo"),
    moon = document.querySelector(".moon"),
    header__section = document.querySelector(".header__section"),
    header__section__text = document.querySelector(".header__section__text"),
    header__section__h3 = document.querySelector(".header__section__h3"),
    main__section = document.querySelector(".main__section"),
    main__section1 = document.querySelector(".main__section1"),
    header__section__logo = document.querySelector(".header__section__logo"),
    nav__logo1 = document.querySelector(".nav__logo1"),
    header__section__text1 = document.querySelector(".header__section__text1"),
    header__section__text2 = document.querySelector(".header__section__text2"),
    header__section__text3 = document.querySelector(".header__section__text3"),
    header__section__text4 = document.querySelector(".header__section__text4"),
    header__section__text5 = document.querySelector(".header__section__text5"),
    header__section__text6 = document.querySelector(".header__section__text6"),
    section__service = document.querySelector(".section__service"),
    nav__logo99 = document.querySelector(".nav__logo99"),
    service_card = document.querySelector(".service_card"),
    service_card1 = document.querySelector(".service_card1"),
    service_card2 = document.querySelector(".service_card2"),
    service__card__h4 = document.querySelector(".service__card__h4"),
    service__card__h5 = document.querySelector(".service__card__h5"),
    service__card__h9 = document.querySelector(".service__card__h9"),
    info__top__h2 = document.querySelector(".info__top__h2"),
    info__top__text = document.querySelector(".info__top__text"),
    rasm = document.querySelector(".rasm"),
    exper__h2 = document.querySelector(".exper__h2"),
    exper__text = document.querySelector(".exper__text"),
    cards__cardh = document.querySelector(".cards__cardh"),
    cards__cardh1 = document.querySelector(".cards__cardh1"),
    cards__cardh2 = document.querySelector(".cards__cardh2"),
    cards__cardh4 = document.querySelector(".cards__cardh4"),
    cards__cardh5 = document.querySelector(".cards__cardh5"),
    cards__cardh6 = document.querySelector(".cards__cardh6"),
    cards__card_text1 = document.querySelector(".cards__card_text1"),
    cards__card_text2 = document.querySelector(".cards__card_text2"),
    cards__card_text3 = document.querySelector(".cards__card_text3"),
    cards__card = document.querySelector(".cards__card"),
    cards__card1 = document.querySelector(".cards__card1"),
    cards__card2 = document.querySelector(".cards__card2"),
    section__exper = document.querySelector(".section__exper"),
    footer = document.querySelector(".footer"),
    info__top__h100 = document.querySelector(".info__top__h100"),
    top__text = document.querySelector(".top__text"),
    middle__text1 = document.querySelector(".middle__text1"),
    middle__text2 = document.querySelector(".middle__text2"),
    middle__text3 = document.querySelector(".middle__text3"),
    middle__text4 = document.querySelector(".middle__text4"),
    inp = document.querySelector(".inp"),
    bottomh3 = document.querySelector(".bottomh3"),
    bottom__text = document.querySelector(".bottom__text"),
    textar = document.querySelector(".textar"),
    header__section__link = document.querySelector(".header__section__link"),
    header__section__link1 = document.querySelector(".header__section__link1"),
    cards__card_h2 = document.querySelector(".cards__card_h2"),
    cards__card_h22 = document.querySelector(".cards__card_h22"),
    cards__card_h222 = document.querySelector(".cards__card_h222"),
    btn = document.querySelector(".btn"),
    span12 = document.querySelector(".span12");




sun.addEventListener("click", () => {
    nav.style = "background-color: gainsboro;"
    nav__logo.style = "color:black;"
    navLinks1.forEach(navLink => {
        navLink.style.color = 'black'
    });
    header__section.style = "background-color: rgba(255, 255, 255, 1);"
    header__section__h3.style.color = 'black'
    main__section.style = "background:white;"
    main__section1.style = "background:white;"
    header__section__logo.style.color = "black"
    nav__logo1.style.color = "black"
    header__section__text.style = "color:black;"
    header__section__text1.style = "color:black;"
    header__section__text2.style = "color:black;"
    header__section__text3.style = "color:black;"
    header__section__text4.style = "color:black;"
    header__section__text5.style = "color:black;"
    header__section__text6.style = "color:black;"
    section__service.style = "background:gainsboro;"
    nav__logo99.style = "color:black"
    service_card.style = "background:white;"
    service_card1.style = "background:white;"
    service_card2.style = "background:white;"
    service__card__h4.style = "color:black;"
    service__card__h5.style = "color:black;"
    service__card__h9.style = "color:black;"
    info__top__h2.style.color = "black"
    info__top__text.style.color = "black"
    rasm.style = "background:white"
    exper__h2.style = "color:black"
    exper__text.style = "color:black"
    cards__cardh.style.color = "black"
    cards__cardh1.style.color = "black"
    cards__cardh2.style.color = "black"
    cards__cardh4.style.color = "black"
    cards__cardh5.style.color = "black"
    cards__cardh6.style.color = "black"
    cards__card_text1.style.color = "black"
    cards__card_text2.style.color = "black"
    cards__card_text3.style.color = "black"
    cards__card.style = "background:white;"
    cards__card1.style = "background:white;"
    cards__card2.style = "background:white;"
    section__exper.style = "background:gainsboro"
    footer.style = "background:white;"
    info__top__h100.style.color = "black"
    top__text.style.color = "black"
    middle__text1.style.color = "black"
    middle__text2.style.color = "black"
    middle__text3.style.color = "black"
    middle__text4.style.color = "black"
    inp.style = "background:gainsboro;"
    bottomh3.style = "color:black;"
    bottom__text.style.color = "black"
    textar.style = "background:gainsboro;"

})
moon.addEventListener("click", () => {
    nav.style = "background-color: rgb(0, 0, 0);"
    nav__logo.style = "color:white;"
    navLinks1.forEach(navLink => {
        navLink.style.color = 'white'
    });
    header__section.style = "background-color: rgba(17, 24, 39, 1);"
    header__section__h3.style.color = 'white'
    main__section.style = "background-color: rgba(2, 6, 23, 1);"
    main__section1.style = "background-color: rgba(2, 6, 23, 1);"
    nav__logo1.style.color = "white"
    header__section__logo.style.color = "white"
    header__section__text.style = "color:white;"
    header__section__text1.style = "color:white;"
    header__section__text2.style = "color:white;"
    header__section__text3.style = "color:white;"
    header__section__text4.style = "color:white;"
    header__section__text5.style = "color:white;"
    header__section__text6.style = "color:white;"
    section__service.style = " background-color: rgba(17, 24, 39, 1);"
    nav__logo99.style = "color:white"
    service_card.style = "background-color: rgba(2, 6, 23, 1)"
    service_card.style = "background: background-color: rgba(2, 6, 23, 1);;"

    service_card1.style = "background: background-color: rgba(2, 6, 23, 1);;"
    service_card2.style = "background: background-color: rgba(2, 6, 23, 1);;"
    service__card__h4.style = "color:white;"
    service__card__h5.style = "color:white;"
    service__card__h9.style = "color:white;"
    info__top__h2.style.color = "white"
    info__top__text.style.color = "white"
    rasm.style = "rgba(2, 6, 23, 1)"
    exper__h2.style = "color:white"
    exper__text.style = "color:white"
    cards__cardh.style.color = "white"
    cards__cardh1.style.color = "white"
    cards__cardh2.style.color = "white"
    cards__cardh4.style.color = "white"
    cards__cardh5.style.color = "white"
    cards__cardh6.style.color = "white"
    cards__card_text1.style.color = "white"
    cards__card_text2.style.color = "white"
    cards__card_text3.style.color = "white"
    cards__card.style = "background-color: rgba(2, 6, 23, 1);;"
    cards__card1.style = "background-color: rgba(2, 6, 23, 1);;"
    cards__card2.style = "background-color: rgba(2, 6, 23, 1);;"
    section__exper.style = "rgba(25, 29, 40, 1)"
    footer.style = " background-color: rgba(2, 6, 23, 1);"
    info__top__h100.style.color = "white"
    top__text.style.color = "white"
    middle__text1.style.color = "white"
    middle__text2.style.color = "white"
    middle__text3.style.color = "white"
    middle__text4.style.color = "white"
    inp.style = " background-color: rgba(31, 41, 55, 1);"
    bottomh3.style = "color:white;"
    bottom__text.style.color = "white"
    textar.style = "   background-color: rgba(31, 41, 55, 1);"
})


const lang = {
    title: {
        ru: "РРИВЕТ",
        eng: "HELLO ",
    },
    link: {
        home: {
            eng: "home",
            ru: "dom",
        },
    }
}
const eng = document.querySelector(".eng"),
    ru = document.querySelector(".ru"),
    navLogo = document.querySelector(".nav__logo"),
    navLinks = document.querySelectorAll(".nav__link");


ru.addEventListener("click", () => {
    eng.classList.remove("active")
    ru.classList.add("active")
    navLogo.innerHTML = lang.title["ru"]
    navLinks[0].innerHTML = "ДОМ"
    navLinks[1].innerHTML = "O"
    navLinks[2].innerHTML = "СЕРВИС"
    navLinks[3].innerHTML = "Портфолио"
    navLinks[4].innerHTML = "Резюме"
    navLinks[5].innerHTML = "БЛОГ"
    navLinks[6].innerHTML = "КОНТАКТ"
    header__section__h3.innerHTML = "Привет, Добро пожаловать"
    header__section__logo.innerHTML = "Я Андерсон Купер"
    header__section__text.innerHTML = "Существует множество вариантов отрывков Lorem Ipsum, но большинство из них подверглось изменениям в той или иной форме, с добавлением юмора."
    header__section__link.innerHTML = "Свяжитесь с нами"
    nav__logo1.innerHTML = "ОБО МНЕ"
    header__section__text1.innerHTML = "Отрывки Lorem Ipsum доступны, но большинство из них претерпели изменения в той или иной форме, с добавлением юмора."
    header__section__text2.innerHTML = "Отрывки Lorem Ipsum доступны, но большинство из них претерпели изменения в той или иной форме, с добавлением юмора."
    header__section__link1.innerHTML = "Свяжитесь с нами"
    nav__logo99.innerHTML = "Моя служба"
    header__section__text3.innerHTML = "Существует множество вариантов отрывков Lorem Ipsum, но большинство из них подверглось изменениям в той или иной форме, с добавлением юмора."
    service__card__h4.innerHTML = "Цифровой маркетинг"
    service__card__h5.innerHTML = "Веб-разработка"
    service__card__h9.innerHTML = "Креативный дизайн"
    header__section__text4.innerHTML = "Существует множество вариантов фрагментов Lorem Ipsum, но большинство из них претерпели некоторые изменения"
    header__section__text5.innerHTML = "Существует множество вариантов фрагментов Lorem Ipsum, но большинство из них претерпели некоторые изменения"
    header__section__text6.innerHTML = "Существует множество вариантов фрагментов Lorem Ipsum, но большинство из них претерпели некоторые изменения"
    info__top__h2.innerHTML = "Моё  Портфолио"
    info__top__text.innerHTML = "Существует множество вариантов отрывков Lorem Ipsum, но большинство из них подверглось изменениям в той или иной форме, с добавлением юмора.="
    exper__h2.innerHTML = "Мой опыт"
    exper__text.innerHTML = "Существует множество вариантов отрывков Lorem Ipsum, но большинство из них подверглось изменениям в той или иной форме, с добавлением юмора."
    cards__cardh.innerHTML = "июнь 2002 - 2020"
    cards__card_h2.innerHTML = "Дизайнер UX/UI"
    cards__card_h22.innerHTML = "Дизайнер UX/UI"
    cards__card_h222.innerHTML = "Дизайнер UX/UI"
    cards__cardh4.innerHTML = "фигма"
    cards__cardh5.innerHTML = "фигма"
    cards__cardh6.innerHTML = "фигма"

    cards__card_text1.innerHTML = "Существует множество вариантов отрывков Lorem Ipsum, но большинство из них подверглось изменениям в той или иной форме, с добавлением юмора."
    cards__card_text2.innerHTML = "Существует множество вариантов отрывков Lorem Ipsum, но большинство из них подверглось изменениям в той или иной форме, с добавлением юмора."
    cards__card_text3.innerHTML = "Существует множество вариантов отрывков Lorem Ipsum, но большинство из них подверглось изменениям в той или иной форме, с добавлением юмора."
    info__top__h100.innerHTML = "Свяжитесь со мной"
    top__text.innerHTML = "Существует множество вариантов отрывков Lorem Ipsum, но большинство из них подверглось изменениям в той или иной форме, с добавлением юмора."
    middle__text1.innerHTML = "Адрес _ 23 S 80 Road, Бенедикт, Небраска, 68316, США"
    middle__text2.innerHTML = "Телефон _ +01 123 456 789"
    middle__text3.innerHTML = "Электронная почта _ abc.xyz@gmail.com"
    middle__text4.innerHTML = "Веб-сайт _ www.abc.xyz.com"
    btn.innerHTML = "Свяжитесь с нами"
    bottomh3.innerHTML = "Обо мне."
    bottom__text.innerHTML = "Существует множество вариантов отрывков Lorem Ipsum, но большинство из них в той или иной форме подверглись изменениям."
})
eng.addEventListener("click", () => {
    eng.classList.add("active")
    ru.classList.remove("active")
    navLogo.innerHTML = lang.title["eng"]
    navLinks[0].innerHTML = "HOME"
    navLinks[1].innerHTML = "ABOUT"
    navLinks[2].innerHTML = "SERVICE"
    navLinks[3].innerHTML = "PORTOFOLIO"
    navLinks[4].innerHTML = "RESUME"
    navLinks[5].innerHTML = "BLOG"
    navLinks[6].innerHTML = "CONTACT"
    header__section__h3.innerHTML = "Hello, Welcome"
    header__section__logo.innerHTML = "I m Anderson Coper"
    header__section__text.innerHTML = "There are many variations of passages ofLorem Ipsum available, but the majority havesuffered alteration in some form, by injected humour,"
    header__section__link.innerHTML = "Contact us"
    header__section__text1.innerHTML = "Passages ofLorem Ipsumavailable, but the majority havesuffered alteration in some form, by injected humour,"
    header__section__text2.innerHTML = "Passages ofLorem Ipsumavailable, but the majority havesuffered alteration in some form, by injected humour,"
    header__section__link1.innerHTML = "Contact us"
    nav__logo99.innerHTML = "My Service"
    header__section__text3.innerHTML = "There are many variations of passages ofLorem Ipsum available, but the majority havesuffered alteration in some form, by injected humour,"
    service__card__h4.innerHTML = "Digital Marketing"
    service__card__h5.innerHTML = "Web Devlopment"
    service__card__h9.innerHTML = "Creative Graphic Design"
    header__section__text4.innerHTML = "There are many variations of passages ofLorem Ipsumavailable, but the majority havesuffered alteration in some"
    header__section__text5.innerHTML = "There are many variations of passages ofLorem Ipsumavailable, but the majority havesuffered alteration in some"
    header__section__text6.innerHTML = "There are many variations of passages ofLorem Ipsumavailable, but the majority havesuffered alteration in some"
    info__top__h2.innerHTML = "MyPortfolio"
    info__top__text.innerHTML = "There are many variations of passages ofLorem Ipsum available, but the majority havesuffered alteration in some form, by injected humour,"
    exper__h2.innerHTML = "MyExperiences"
    exper__text.innerHTML = "There are many variations of passages ofLorem Ipsum available, but the majority havesuffered alteration in some form, by injected humour,"
    cards__cardh.innerHTML = "June-2002 - 2020"
    cards__card_h2.innerHTML = "UX/UI Designer"
    cards__card_h22.innerHTML = "UX/UI Designer"
    cards__card_h222.innerHTML = "UX/UI Designer"
    cards__cardh4.innerHTML = "Figma"
    cards__cardh5.innerHTML = "Figma"
    cards__cardh6.innerHTML = "Figma"
    cards__card_text1.innerHTML = "There are many variations of passages of Lorem Ipsumav ailable, but the majority have suffered alteration in some"
    cards__card_text2.innerHTML = "There are many variations of passages of Lorem Ipsumav ailable, but the majority have suffered alteration in some"
    cards__card_text3.innerHTML = "There are many variations of passages of Lorem Ipsumav ailable, but the majority have suffered alteration in some"
    info__top__h100.innerHTML = "ContactMe"
    top__text.innerHTML = "There are many variations of passages ofLorem Ipsumavailable, but the majority havesuffered alteration in some form, by injected humour,"
    middle__text1.innerHTML = "Address _ 23 S 80 Road, Benedict,ne, 68316 United States"
    middle__text2.innerHTML = "Phone _ +01 123 456 789"
    middle__text3.innerHTML = "E mail _ abc.xyz@gmail.com"
    middle__text4.innerHTML = "Website _ www.abc.xyz.com"
    btn.innerHTML = "Contact Us"
    bottomh3.innerHTML = "AboutMe"
    bottom__text.innerHTML = "There are many variations of passages ofLorem Ipsumavailable, but the majority havesuffered alteration in some form,"
})