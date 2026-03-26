const qatnashchilar = ["Ali", "Yunus", "Olmaxon", "Soliha", "aziza"];

function golibniAniqlash(ruyxat) {
    const randomIndeks = Math.floor(Math.random() * ruyxat.length);
    return ruyxat[randomIndeks];
}

console.log("Bugungi g'olib: " + golibniAniqlash(qatnashchilar));

