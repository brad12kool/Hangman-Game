const Image = document.querySelector(".image")
const Chances = document.querySelector(".chances")
const Word = document.querySelector(".word")
const CorrectMessage = document.querySelector(".correct")

// alphabet
const A = document.querySelector("#a")
const B = document.querySelector("#b")
const C = document.querySelector("#c")
const D = document.querySelector("#d")
const E = document.querySelector("#e")
const F = document.querySelector("#f")
const G = document.querySelector("#g")
const H = document.querySelector("#h")
const I = document.querySelector("#i")
const J = document.querySelector("#j")
const K = document.querySelector("#k")
const L = document.querySelector("#l")
const M = document.querySelector("#m")
const N = document.querySelector("#n")
const O = document.querySelector("#o")
const P = document.querySelector("#p")
const Q = document.querySelector("#q")
const R = document.querySelector("#r")
const S = document.querySelector("#s")
const T = document.querySelector("#t")
const U = document.querySelector("#u")
const V = document.querySelector("#v")
const W = document.querySelector("#w")
const X = document.querySelector("#x")
const Y = document.querySelector("#y")
const Z = document.querySelector("#z")
// alphabet

const Again = document.querySelector(".play-again")
Again.addEventListener("click", () => StartGame())

// variables
let words = ["JURISDICTION", "RECTIFY", "DISCONTINUE", "MYSTERY", "JOURNEY","WHISPER","PHANTOM","GALAXY", "FORTUNE", "LABYRINTH", "ECLIPSE", "RIDDLE", "SHADOW", "THUNDER", "SPARK", "DESTINY", "ORACLE", "FREEDOM", "ENIGMA", "HORIZON", "TEMPEST", "VOYAGER", "INFERNO", "NOMAD", "SPECTRUM", "LEGEND", "CIPHER", "MYTHIC", "ODYSSEY", "EMBER", "NEBULA", "VORTEX", "ASCENT"]
let letters = [A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z]

// start
function StartGame(){
    let chances_left = 6
    let word_string = []
    let rand_word = Math.floor(Math.random() * words.length)
    let guessed_letters = new Set()
    
    for(let i = 0; i < words[rand_word].length; i++){
        word_string.push("_");
    }

    Image.src = "Images/6.png"
    Word.textContent = word_string.join(" ")
    Chances.textContent = chances_left.toString()
    CorrectMessage.textContent = ""

    letters.forEach(letter => {
        letter.id = ""
        letter.className = "alpha"
    })

    letters.forEach((letter, index) => {
        let newLetter = letter.cloneNode(true)
        letter.parentNode.replaceChild(newLetter, letter)
        letters[index] = newLetter
    })

    letters[0].addEventListener("click", () => SetGuess("A", 0))
    letters[1].addEventListener("click", () => SetGuess("B", 1))
    letters[2].addEventListener("click", () => SetGuess("C", 2))
    letters[3].addEventListener("click", () => SetGuess("D", 3))
    letters[4].addEventListener("click", () => SetGuess("E", 4))
    letters[5].addEventListener("click", () => SetGuess("F", 5))
    letters[6].addEventListener("click", () => SetGuess("G", 6))
    letters[7].addEventListener("click", () => SetGuess("H", 7))
    letters[8].addEventListener("click", () => SetGuess("I", 8))
    letters[9].addEventListener("click", () => SetGuess("J", 9))
    letters[10].addEventListener("click", () => SetGuess("K", 10))
    letters[11].addEventListener("click", () => SetGuess("L", 11))
    letters[12].addEventListener("click", () => SetGuess("M", 12))
    letters[13].addEventListener("click", () => SetGuess("N", 13))
    letters[14].addEventListener("click", () => SetGuess("O", 14))
    letters[15].addEventListener("click", () => SetGuess("P", 15))
    letters[16].addEventListener("click", () => SetGuess("Q", 16))
    letters[17].addEventListener("click", () => SetGuess("R", 17))
    letters[18].addEventListener("click", () => SetGuess("S", 18))
    letters[19].addEventListener("click", () => SetGuess("T", 19))
    letters[20].addEventListener("click", () => SetGuess("U", 20))
    letters[21].addEventListener("click", () => SetGuess("V", 21))
    letters[22].addEventListener("click", () => SetGuess("W", 22))
    letters[23].addEventListener("click", () => SetGuess("X", 23))
    letters[24].addEventListener("click", () => SetGuess("Y", 24))
    letters[25].addEventListener("click", () => SetGuess("Z", 25))

    HandleImg()
    
    // functions
    function HandleImg(){
        switch(chances_left){
            case 6:
                Image.src = "Images/6.png"
                break
            case 5:
                Image.src = "Images/5.png"
                break
            case 4:
                Image.src = "Images/4.png"
                break
            case 3:
                Image.src = "Images/3.png"
                break
            case 2:
                Image.src = "Images/2.png"
                break
            case 1:
                Image.src = "Images/1.png"
                break
            case 0:
                Image.src = "Images/0.png"
                CorrectMessage.textContent = `Game Over! The word was: ${words[rand_word]}`
                break
        }
    }
    
    function SetGuess(guess, index){
        if(guessed_letters.has(guess)){
            return
        }
        
        if(chances_left <= 0){
            return
        }

        guessed_letters.add(guess)
        let correct = false

        for(let i = 0; i < words[rand_word].length; i++){
            if(guess === words[rand_word][i]){
                word_string[i] = guess
                correct = true
            }
        }

        Word.textContent = word_string.join(" ")
        
        if(correct){
            letters[index].id = "non-true"
            letters[index].className = "alpha-used"
            
            if(!word_string.includes("_")){
                CorrectMessage.textContent = "Congratulations! You won!"
            }
        } else {
            letters[index].id = "non-false"
            letters[index].className = "alpha-used"
            chances_left--
            Chances.textContent = chances_left.toString()
            HandleImg()
        }
    }
}

StartGame()