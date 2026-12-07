const container = document.querySelector('.fireworks')
const fireworks = new Fireworks.default(container)

// fireworks.start()

const highlightedElement = document.querySelector('.highlighted');
highlightedElement.addEventListener('click', () => {

    fireworks.start();

    setTimeout(() => {

        fireworks.stop();
        
    }, 5000); // Stop fireworks after 5 seconds

});

