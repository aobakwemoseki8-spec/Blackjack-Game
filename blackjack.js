let cards=[]
let sum= 0
let hasBlackjack= false
let isAlive= false
let message= ""

let messageEl=document.getElementById("message-el")
document.getElementById("startGame")
let sumEl=document.getElementById("sum-el")
let cardsEl=document.getElementById("cards-el")
document.getElementById("newCard")

let player={
     name:"Sasuke",
     chips:150
}

let playerEl= document.getElementById("player-el")
playerEl.textContent=player.name+": $"+player.chips

console.log(cards)

function getRandomCard(){
    let rdmNumber=Math.floor(Math.random()*13)+1
    if (rdmNumber===1){
        return 11
    }else if (rdmNumber>=11){
        return 10
    }else{
        return rdmNumber
    }
    return rdmNumber
}

function startGame(){
    isAlive=true

    let firstCard= getRandomCard()
    let secondCard= getRandomCard()
    cards=[firstCard,secondCard]
    sum= firstCard + secondCard

    renderGame()
}

function renderGame(){
    cardsEl.textContent="Cards: "
    for (i=0; i<cards.length; i++){
      cardsEl.textContent+=cards[i]+" "  
    }

    sumEl.textContent="Sum: "+sum

        //console.log("Start")
        if (sum<=20){
        message="Do you want to draw a new card?"
    }else if (sum===21){
        message="You've got blackjack"
        hasBlackjack=true
    }else {
        message="You're out of the game"
        isAlive=false
    }

    //cash out
    //console.log(message)
    messageEl.textContent=message
}


function newCard(){
    if (isAlive===true && hasBlackjack===false){
        let card=getRandomCard()
    
        sum+=card
        cards.push(card)
        //console.log(cards)

        sumEl.textContent="Sum: "+sum
        renderGame()   
    }
}