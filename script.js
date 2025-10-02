let fromValuta = 'USD'
let toValuta = 'UZS'
let valueValuta = 100

async function convertCurrency(amount, from, to) {
    const api_key = 'cur_live_dTXnaqgzUdIK2RvxSpOncXsLgUAit2N3fCczA29O'
    const url = `https://api.currencyapi.com/v3/latest?apikey=${api_key}&base_currency=${from} `
    const res = await fetch(url)
    const data = await res.json()
    console.log(data);
    ImgRegion(data.data)

    const rate = data.data[to].value;
    return (amount * rate).toFixed(2)
}


convertCurrency(valueValuta, fromValuta, toValuta).then(result => {
    console.log(`100 usd = ` + result + 'uzs');
})

function ImgRegion(item) {
    for(const key in item) {

        let nimadan = document.getElementById('nimadan')
        let flag_code = key.slice(0, -1).toLowerCase()
        
        let img = `https://flagcdn.com/24x18/${flag_code}.png`
        let liNimadan = document.createElement('li')
        liNimadan.classList.add('flex', 'flex-row', 'items-center')
        liNimadan.innerHTML = `
        <img src="${img}" alt="" />
        ${key}
        
        ` 
        
        liNimadan.addEventListener('click', ()=> {
            fromValuta = key
            console.log(fromValuta);            
        })
        nimadan.append(liNimadan)
    }
    for (const key2 in item) {
        let nimaga = document.getElementById('nimaga')
        let flag_code =  key2 .slice(0, -1).toLowerCase()

        let img = `https://flagcdn.com/24x18/${flag_code}.png`
        let liNimaga = document.createElement('li')
        liNimaga.classList.add('flex', 'flex-row', 'items-center')
        liNimaga.innerHTML = `
        <img src="${img}" alt=""/>
        ${key2}
        `


        liNimaga.addEventListener('click', ()=> {
            toValuta = key2
            console.log(toValuta);            
        })

        nimaga.append(liNimaga)
    }
}



let sentBtn = document.getElementById('sentBtn')
sentBtn.addEventListener("click", ()=> {
    input.value ? valueValuta = input.value : 100 
    convertCurrency(valueValuta, fromValuta, toValuta).then(result => {
        console.log(`${valueValuta} ${fromValuta} pulidan sizga ${toValuta} ga convertation qillip berdim va ${result}${toValuta}`);
    }) 
})

