let studets = [
    {
        id: 2,
        names: 'Bilol',
        surname: 'PDD',
        coin: 12221,
        quvvat: 441,
        daraja: 'hard',
        ustoziniIsmi: 'Ertan Emirhan',
        qaysiGUrux: 1951,
        profilRasimi: 'https://petepop.com.br/wp-content/uploads/2024/03/instagram-2.jpg',
        login: 'jonka2020',
        password: 32313,

    },
    {
        id: 1,
        names: 'abu',
        surname: 'Abujonka',
        coin: 2024,
        quvvat: 590,
        daraja: 'bot',
        natija: '⭐⭐⭐⭐',
        ustoziniIsmi: 'Ertan Emirhan',
        qaysiGUrux: 1951,
        profilRasimi: 'https://avatars.mds.yandex.net/i?id=d1bc69e82e3c08f99cc4d25e0399f015_l-5338379-images-thumbs&n=13',
        login: 'abuxunu8989',
        password: 444112,
    },
    {
        id: 3,
        names: 'Azizbek',
        surname: 'Surmanov',
        coin: 13000000,
        quvvat: 100,
        daraja: 'starter',
        ustoziniIsmi: 'Ertan Emirhan',
        qaysiGUrux: 3212,
        profilRasimi: 'https://sun9-76.userapi.com/impg/BH2W9722Ce0jD7skEULOVJZ8Cp7et_8-2u5a5w/cxlD6Z-2NsI.jpg?size=1080x1335&quality=95&sign=c1a50b5124821b0b9f8b853c721f4961&c_uniq_tag=ggD_cjRNs1XrHayvW-_bhZ8jk5YgTkVtRIoSLC4cX-k&type=album',
        login: 'lulu',
        password: 666666,
    },
    {
        id: 4,
        names: 'Jaska',
        surname: 'Xunuev',
        coin: 10000,
        quvvat: 0,
        daraja: 'bot',
        ustoziniIsmi: 'Ertan Emirhan',
        qaysiGUrux: 777,
        profilRasimi: 'https://gdb.voanews.com/7f93f6fb-0e9d-474e-ae4f-b642b119fdad_w408_r1_s.jpg',
        login: 'klon',
        password: 333333,
    },
    {
        id: 5,
        names: 'AbdumavlonJonka',
        surname: 'Kochabek',
        coin: 120,
        quvvat: 1000,
        daraja: 'supe-Bot',
        ustoziniIsmi: 'Ertan Emirhan',
        qaysiGUrux: 2665,
        natija: '⭐',
        profilRasimi: 'https://gdb.voanews.com/7f93f6fb-0e9d-474e-ae4f-b642b119fdad_w408_r1_s.jpg',
        login: 'sattoR9090',
        password: 77882200,
    }
]


function findUser(users) {
    let submit = document.querySelector('.submit')
    submit.addEventListener('submit', (e) => {
        e.preventDefault()

        let textLogin = document.querySelector('.login')
        let numberPasword = document.querySelector('.password')
        let textLoginValue = textLogin.value.toLowerCase().trim()
        let numberPaswordValue = numberPasword.value.trim()

        if (textLogin.value !== '' && numberPasword.value !== '') {
            let foundded = users.find((user) =>
                user.login.toString().toLowerCase().includes(textLoginValue) &&
                user.password.toString().includes(numberPaswordValue)
            )
            if (!foundded) {
                let text = document.querySelector(`.text`)
                text.style.display = `block`
                textLogin.style.border = '1px red solid'
                numberPasword.style.border = '1px red solid'
            } else {
                let local = localStorage.setItem('students', JSON.stringify(foundded))
                window.location.href = './about.html'

            }
        }

    })
    // users.forEach(element => {

    // });
}
findUser(studets)












// let local = localStorage.setItem('object', JSON.stringify(jonka))
// let getlocal = JSON.parse(localStorage.getItem('object'))
// console.log(local, getlocal);






// let local = localStorage.setItem('user', 'saidAli')
// let getlocal = localStorage.getItem('user')

// console.log(local, getlocal);







