const explosionSound = new Audio('explosion.mp3') 
const burningSound = new Audio('burning.mp3') 

const ropeDiv = document.querySelector('.rope-div')
const fire = document.querySelector('.fire')

const showExplosion = () => document.querySelector('.explosion').classList.add('explosion-start')

const burnTime = 3000 // ms

const start = () => {
  burningSound.loop = true
  burningSound.play()

  ropeDiv.classList.add('active')

  fire.style.transition = `top ${burnTime}ms linear`
  fire.style.top = '25%'
  fire.style.top = '25%'

  setTimeout(() => {
    burningSound.pause()
    burningSound.currentTime = 5

    fire.style.display = 'none'
    ropeDiv.style.display = 'none'

    explosionSound.play()
    showExplosion()
  }, burnTime)
}

start()





 
 
 

