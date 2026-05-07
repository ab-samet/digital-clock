const clock = document.getElementById("clock")

function updateClock(){

    const time = new Date()
    const hour = time.getHours()
    const minute = time.getMinutes()
    const second = time.getSeconds()

    const fixedHour = hour < 10 ? "0" + hour : hour
    const fixedMinute = minute < 10 ? "0" + minute : minute
    const fixedSecond = second < 10 ? "0" + second : second
    
    clock.innerText = fixedHour + ":" + fixedMinute + ":" + fixedSecond
}

setInterval(updateClock,1000)