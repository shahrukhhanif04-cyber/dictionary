// fetch('https://jsonplaceholder.typicode.com/photos').then(res =>{
//     return res.json()
// }).then(data =>{

//     for(let i = 0;i<5000;i++){
//     console.log(data[i].title);
//     document.getElementById('title').innerHTML += `${data[i].id} <br>`
//     }

    
// })

// fetch('https://picsum.photos/v2/list').then(res =>{
//     return res.json()
// }).then(data =>{
//     for(let i = 0;i<30;i++){
//     console.log(data[i].author);
//     document.getElementById('title').innerHTML += `${data[i].author} <br>`
//     document.getElementById('img').src = `${data[i].download_url}`
//     }

//     //  document.getElementById('img').src = data[0].download_url;
// })


function dict(){
let word = document.getElementById('word').value

// console.log(word);


fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`).then(res =>{
    return res.json();
}).then(data => {
    console.log(data[0].meanings[0].definitions[0].definition);
    document.getElementById('def').innerHTML = data[0].meanings[0].definitions[0].definition
    
})
}
