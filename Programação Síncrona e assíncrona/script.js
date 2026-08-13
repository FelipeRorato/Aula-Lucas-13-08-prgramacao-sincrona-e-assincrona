// setTimeout(() =>{
//     console.log('processo assíncrono')
// }, 2000);

// console.log('1- inicio do processo')
// setTimeout(() => {
//     console.log('2- meio do processo')
// }, 1000);

// console.log('3- fim do processo')

const btn = document.getElementById('botao');
const popup = document.getElementById('popup');

btn.addEventListener('click', ()=>{
    popup.classList.add('popup-active')

    setTimeout(() =>{
        popup.classList.remove('popup-active')
    },2500)
});

// setInterval(() => {
//     console.log('tic')
// }, 1000)
// let counter = 0;
// const interval = setInterval(() =>{

//     counter++;
//     console.log('Counter:', counter);

//     if(counter >= 5){
//         clearInterval(interval)
//         console.log('O intervalo foi removido')
//     }
// }, 1000);

const eventoFuturo = (res) =>{
    return new Promise((resolve, reject) =>{
        // if(res === true) {
        //     resolve('promessa resolvida')
        // }else{
        //     reject('promessa rejeitada')
        // }
        setTimeout(() => {
            res ? resolve('promessa resolvida') : reject('promessa rejeitada')
        },2000)
    })
};

eventoFuturo(true)
    .then((response) =>{
        console.log(response)
    })
eventuFuturo(false)
    .catch((error) => {
        console.log(error)
    })
