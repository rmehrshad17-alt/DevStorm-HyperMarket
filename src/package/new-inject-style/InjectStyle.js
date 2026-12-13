export const InjectStyle = (href) => {
    const newLink = `<link rel="stylesheet" href="${href}">`

    const headTag = document.querySelector("head")

    headTag.innerHTML += newLink
}