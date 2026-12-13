const tokenCharArray = [
    "q",
    "w",
    "e",
    "r",
    "t",
    "y",
    "u",
    "i",
    "o",
    "p",
    "a",
    "s",
    "d",
    "f",
    "g",
    "h",
    "j",
    "k",
    "l",
    "z",
    "x",
    "c",
    "v",
    "b",
    "n",
    "m",
    "&",
    "%",
]

export const tokeGenerator = () => {
    let token = ""

    for (let i = 0; i <= 200; i++) {
        const randomIndex = Math.round(Math.random() * (tokenCharArray.length - 1))

        // console.log("randomNumber ==>", randomNumber)
        token += tokenCharArray[randomIndex]

    }

    // console.log("token ==>", token)
    return token
}