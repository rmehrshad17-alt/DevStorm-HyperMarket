let toastArray = []
let container = null
let removeTimer = null

const DURATION = 3000
const REMOVE_DURATION = 300

export const toast = () => {

    const creator = ({ className, message }) => {

        if (!container) {
            container = document.createElement("div")
            container.className = "toast-container"
            document.body.appendChild(container)
        }

        const btn = document.createElement("button")
        btn.className = `toast ${className}`

        const text = document.createElement("span")
        text.className = "toast-message"
        text.innerHTML = message

        const progress = document.createElement("div")
        progress.className = "toast-progress"

        const progressBar = document.createElement("div")
        progressBar.className = "toast-progress-bar"

        progress.appendChild(progressBar)
        btn.append(text, progress)

        container.appendChild(btn)

        const item = {
            element: btn,
            progressBar,
            expired: false
        }

        toastArray.push(item)

        requestAnimationFrame(() => {
            btn.classList.add("toast-show")

            progressBar.style.width = "100%"
        })

        // انیمیشن تایم لاین
        progressBar.style.transition = `width ${DURATION}ms linear`

        item.timer = setTimeout(() => {
            item.expired = true
            removeToast()
        }, DURATION)

        if (!removeTimer) {
            removeTimer = setInterval(() => {
                removeToast()
            }, 100)
        }
    }

    const removeToast = () => {

        const lastToast = toastArray[toastArray.length - 1]

        if (!lastToast || !lastToast.expired) return

        toastArray.pop()

        clearTimeout(lastToast.timer)

        lastToast.element.classList.remove("toast-show")
        lastToast.element.classList.add("toast-remove")

        setTimeout(() => {
            lastToast.element.remove()

            if (toastArray.length === 0) {
                clearInterval(removeTimer)
                removeTimer = null

                container?.remove()
                container = null
            }
        }, REMOVE_DURATION)
    }

    const success = (message) => {
        creator({
            className: "toast-success",
            message
        })
    }

    const error = (message) => {
        creator({
            className: "toast-error",
            message
        })
    }

    return { success, error }
}
