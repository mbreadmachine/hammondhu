const navs = {
    "home": "/",
    "games": "/games",
    "music": "/music",
    "pics": "/pics"
}

let playing = false

function page(name) {
    // if (playing) return
    // let hammond = new Audio("/Hammond.m4a")
    // hammond.play()
    // playing = true
    // hammond.addEventListener("ended", () => {
    // })
    navigation.navigate(navs[name])
}