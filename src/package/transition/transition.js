const getTransitionElements = () => {
    return [...document.querySelectorAll("[data-transition]")]
}

export const captureTransitions = () => {
    return getTransitionElements().map(element => ({
        key: element.dataset.transition,
        rect: element.getBoundingClientRect(),
        transition: element.style.transition
    }))
}

export const restoreTransitions = (previousElements) => {

    previousElements.forEach(previous => {

        const element = document.querySelector(
            `[data-transition="${CSS.escape(previous.key)}"]`
        )

        if (!element) return

        const newRect = element.getBoundingClientRect()

        const deltaX = previous.rect.left - newRect.left
        const deltaY = previous.rect.top - newRect.top

        if (Math.abs(deltaX) < 0.5 && Math.abs(deltaY) < 0.5) {
            return
        }

        // مرحله اول: انتقال موقت به موقعیت قبلی
        element.style.transition = "none"

        element.style.translate = `${deltaX}px ${deltaY}px`

        // محاسبه مجدد Layout
        element.getBoundingClientRect()

        // مرحله دوم: اجرای انیمیشن
        requestAnimationFrame(() => {

            element.style.transition = "translate 0.6s ease-in-out"

            element.addEventListener("transitionend", (event) => {

                if (event.propertyName !== "translate") return

                element.style.transition = previous.transition

            }, { once: true })

            element.style.translate = "0px 0px"

        })
    })
}
