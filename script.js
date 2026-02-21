const ao_data = ["2", "One of his last Grand Slam wins was in 2022, when he came back from 2-0 down against Daniil Medvedev, marking one of his best comebacks ever."]
const rg_data = ["14", "Nadal has never lost in the French Open final; he has a record of 14-0 in championship matches!"]
const wim_data = ["2", "Despite grass being his weakest surface, Nadal's victory against Federer in 2008 is widely considered one of the greatest matches in tennis history."]
const uso_data = ["4", "Nadal has an 80% winning percentage in US Open finals, which is tied for the highest of all time!"]

const ao_button = document.querySelector('#slam-button-ao')
const rg_button = document.querySelector('#slam-button-rg')
const wim_button = document.querySelector('#slam-button-wim')
const uso_button = document.querySelector('#slam-button-uso')

const submit_button = document.querySelector('#submit-button')
const submit_message = document.querySelector('#submission-message')
const form_input = document.querySelector('#message')
const form = document.querySelector('#message_form')

const slam_tournamnet = document.querySelector('#slams-info-title')
const slam_fact = document.querySelector('#slams-info-fact')

/* consulted: https://www.w3schools.com/jsref/prop_node_textcontent.asp */
/* handle clicking on Grand Slam buttons */ 
ao_button.addEventListener('click', () => {
    const [wins, fact] = getSlamDisplayContent(ao_data)
    slam_tournamnet.textContent = wins
    slam_fact.textContent = fact
})

rg_button.addEventListener('click', () => {
    const [wins, fact] = getSlamDisplayContent(rg_data)
    slam_tournamnet.textContent = wins
    slam_fact.textContent = fact
})

wim_button.addEventListener('click', () => {
    const [wins, fact] = getSlamDisplayContent(wim_data)
    slam_tournamnet.textContent = wins
    slam_fact.textContent = fact
})

uso_button.addEventListener('click', () => {
    const [wins, fact] = getSlamDisplayContent(uso_data)
    slam_tournamnet.textContent = wins
    slam_fact.textContent = fact
    console.log(form_input.value.length)
})

/* handle form submission delay to display the message */ 
form.addEventListener('submit', (event) => {
    if(form_input.value.length > 0) {
        event.preventDefault()
        submit_message.textContent = "Thank you for your message!"
        setTimeout(() => {
            form.submit();
        }, 2000);
    }
})

/* helper method to get the wins/facts for each Grand Slam */ 
function getSlamDisplayContent(slam_array) {
    const tournament_wins = "Tournament Wins: " + slam_array[0]
    const tournament_fact = "Fact: " + slam_array[1]
    return [tournament_wins, tournament_fact]
}


