const baseURL = 'https://api.rawg.io/api/games'
const newE = 'https://api.rawg.io/api/games/:gameId'

const apiKEY = '5a468c92804f440d86a397954555b489'
const genresURL = 'https://api.rawg.io/api/genres'
let firstPadeMass = [1, 2, 3, 4, 5]
let res = [3, 4, 5, 6, 7]


document.addEventListener('DOMContentLoaded', featchData)
        let carentPage = 1;
        let pageSize = 21;

async function featchData(status) {
    try{
        let response = await fetch(`${baseURL}?key=${apiKEY}&page=${carentPage}&page_size=${pageSize}`)
        if(!response.ok){
            console.log('Ошибка');
        }
        console.log(response);
        let data = await response.json()
        displayGames(data.results)
        updatePagination(status)
        console.log(data);

    }
    catch(err){
        console.log(err);
    } 
}

async function genres(status) {
    let select = document.querySelector('#genres')
    try{
        let response = await fetch(`${genresURL}?key=${apiKEY}`)
        if(!response.ok){
            console.log('Ошибка');
        }
        console.log(response);
        let data = await response.json()
       
        let optionAll = document.createElement('option')
        optionAll.textContent = 'All'
        select.appendChild(optionAll)

        for(let i=0; i < data.results.length; i++){
            let option = document.createElement('option')
            option.textContent = data.results[i].name
            select.appendChild(option)
            console.log(data.results[i].name);
        }

        updatePagination(status)
        console.log(data);

    }
    catch(err){
        console.log(err);
    } 

}


async function searchGenres() {
    let input = document.querySelector('#inputSearch').value

    let select = document.querySelector('#genres')

    let genres = select.value

    let response = await fetch(`${baseURL}?key=${apiKEY}&search=${input}`)
    let resultSearch = await response.json()
        
    let arr = []
    for (let i = 0; i < resultSearch.results.length; i++) {
        let key = genres
        if(genres === 'All'){
            arr.push(resultSearch.results[i])
        }
        for(var j = 0; j < resultSearch.results[i].genres.length; j++) {
            if('name' in resultSearch.results[i].genres[j]) {
                if (resultSearch.results[i].genres[j].name == genres) {
                   arr.push(resultSearch.results[i])
                    
                }
               
            }
        }
       
    }
    displayGames(arr)
}

genres()


function displayGames(data) {
    let wrapper = document.querySelector('#main-body')
    wrapper.innerHTML = `
        
    `
   
    data.forEach(element => {
        let div = document.createElement('div')
        
        let img = document.createElement('img')
        let h3 = document.createElement('h3')
        let p = document.createElement('p')

        div.className = 'child'
        div.id = element.id
        img.src = element.background_image
        h3.textContent = element.name
        p.textContent = element.released

        
        

        wrapper.appendChild(div)
   
        
        div.appendChild(img)
        div.appendChild(h3)
        div.appendChild(p)
    });
    
}


function cd() {
    let page = document.getElementById('page')
    page.innerHTML= ``
    
}

function pageMassNext (myArray) {
    var newArray = [];
    for (var i = 0; i < myArray.length; i++) {
        newArray.push(myArray[i] + 1);
    };
    return newArray;
};

function pageMassPrev (myArray) {
    var newArray = [];
    for (var i = 0; i < myArray.length; i++) {
        newArray.push(myArray[i] - 1);
    };
    return newArray;
};

function updatePagination(status){
     cd()
     if (status === 'Далее') {
        
     
            if(carentPage <= 5){
               
                firstPadeMass.forEach(function(element, index, theArray){
                let span = document.createElement('span') 
                span.textContent = element
                if(element === carentPage)
                span.style.cssText = `
                    background: #717171;
                    width: 100px;
                    height: 100px;
                    border-radius: 50%;
                    box-shadow: 0px 0px 8px 0px #999999;
                `;
                page.appendChild(span)
               })
                
            }else if(carentPage >= 6){
                   
                res = pageMassNext(res)
                console.log(res);
                    res.forEach(function(el, index, arr) {
                       
                    let span = document.createElement('span')
                    span.textContent = el
                    if(el === carentPage){
                    span.style.cssText = `
                        background: #717171;
                        width: 100px;
                        height: 100px;
                        border-radius: 50%;
                    `;
                   }
                   page.appendChild(span)
                 })   
             }
    }else{
        
        if(carentPage <= 5){
               
            firstPadeMass.forEach(function(element, index, theArray){
            let span = document.createElement('span') 
            span.textContent = element
            if(element === carentPage)
            span.style.cssText = `
                background: #717171;
                width: 100px;
                height: 100px;
                border-radius: 50%;
            `;
            page.appendChild(span)
           })
            
        }else if(carentPage >= 6){
               
            res = pageMassPrev(res)
            console.log(res);
                res.forEach(function(el, index, arr) {
                   
                let span = document.createElement('span')
                span.textContent = el
                if(el === carentPage){
                span.style.cssText = `
                    background: #717171;
                    width: 100px;
                    height: 100px;
                    border-radius: 50%;
                `;
               }
               page.appendChild(span)
             })   
         }
    }
    
}




document.getElementById('NextBtn').addEventListener('click', function(event) {
    carentPage++
    featchData(event.target.textContent)
   
    
})

document.getElementById('prevBtn').addEventListener('click', function() {
    carentPage--
    featchData()
    
})

searchBtn.addEventListener('click', function(){
    console.log(searchGeme())
    console.log(searchGenres())
}
)


 function backMain() {
    document.querySelector('.wrapper-body').style.cssText = `display: block`
    document.querySelector('.game').style.cssText = `display: none;`
}







let main = document.querySelector('#main-body')
const oldParent = main.childNodes;


main.addEventListener('click', async function (event) {
    event.preventDefault();
    console.log(event.target.parentNode)
    let idGame = event.target.parentNode.id
    let response = await fetch(`${baseURL}/${idGame}?key=${apiKEY}`)
    let gameInfo = await response.json()
    
     console.log(gameInfo);
        let wrapper = document.querySelector('.wrapper-body').style.cssText = `display: none`
           let game = document.querySelector('.game')
           
            game.innerHTML = `
            <main> 
            <div class='header-geme'>
                <h3 class ='titleGame'>${gameInfo.name}</h3>
                <button class='backBtn' onClick = backMain()>Назад</button>
            </div>
            <div class = 'wrapper-pageGame'>
           
                <div class = 'game-info'>  
                    <img style="width:650px" src='${gameInfo.background_image} '/>
                    <div class = 'directionGame'>
                        <p class = 'game-data'>Дата выхода: ${gameInfo.released}</p>
                        <p class = 'game-direction'>Описание: ${gameInfo.description}</p>
                    </div>
                </div>

                <div class = 'video'>
                    
                        <img style="width:150px" src="${gameInfo.background_image_additional}" />
                        <img style="width:150px" src="${gameInfo.background_image_additional}" />
                        <img style="width:150px" src="${gameInfo.background_image_additional}" />
                        <img style="width:150px" src="${gameInfo.background_image_additional}" />
                        <img style="width:150px" src="${gameInfo.background_image_additional}" />
                        <img style="width:150px" src="${gameInfo.background_image_additional}" />
                        <img style="width:150px" src="${gameInfo.background_image_additional}" />
                        <img style="width:150px" src="${gameInfo.background_image_additional}" />
                     
                </div>
              
                    
               
            </div>
            </main>
            `
        
    
})





var img = new Image();
img.onload = function() { alert("Height: " + this.height); }
img.src = "http://path/to/image.jpg";

window.onload = function () {
    document.body.classList.add('loaded_hiding');
    window.setTimeout(function () {
      document.body.classList.add('loaded');
      document.body.classList.remove('loaded_hiding');
    }, 500);
  }