import { rebuildWebPages } from "../router/router.js"

import {
    captureTransitions,
    restoreTransitions
} from "../transition/transition.js"

let state = []
let indexState = 0

export const resetStateIndex = () => {
    indexState = 0
}

export const resetStateData = () => {
    state = []
}

export const useState = (initialState) => {
    const index = indexState++

    if (!(index in state)) {
        state[index] = initialState
    }

    const getState = () => state[index]

    const setState = (newState) => {

        // ذخیره موقعیت Scroll
        const pageXOffset = window.scrollX
        const pageYOffset = window.scrollY

        // ذخیره وضعیت تمام Inputها
        const activeElements = Array.from(
            document.querySelectorAll("input, textarea, select")
        ).map((element) => ({
            name: element.name,
            id: element.id,
            type: element.type,
            value: element.value,
            checked: element.checked,
            selectionStart: element.selectionStart,
            selectionEnd: element.selectionEnd,
            wasFocused: element === document.activeElement
        }))

        // ذخیره Transition ها
        const previousElements = captureTransitions()

        // بروزرسانی State
        state[index] = newState

        // فقط یک بار بازسازی DOM
        rebuildWebPages()

        // بازیابی Transition ها
        restoreTransitions(previousElements)

        // بازیابی وضعیت Inputها
        activeElements.forEach((oldElement) => {

            const element = oldElement.id
                ? document.getElementById(oldElement.id)
                : document.querySelector(
                    `[name="${CSS.escape(oldElement.name)}"]`
                )

            if (!element) return

            // بازیابی مقدار
            element.value = oldElement.value

            // بازیابی وضعیت Checkbox و Radio
            if (
                oldElement.type === "checkbox" ||
                oldElement.type === "radio"
            ) {
                element.checked = oldElement.checked
            }

            // بازیابی Focus
            if (oldElement.wasFocused) {
                element.focus({
                    preventScroll: true
                })

                // بازیابی موقعیت Cursor
                if (
                    typeof oldElement.selectionStart === "number" &&
                    typeof oldElement.selectionEnd === "number" &&
                    typeof element.setSelectionRange === "function"
                ) {
                    element.setSelectionRange(
                        oldElement.selectionStart,
                        oldElement.selectionEnd
                    )
                }
            }
        })

        // بازیابی Scroll
        requestAnimationFrame(() => {
            window.scrollTo({
                left: pageXOffset,
                top: pageYOffset,
                behavior: "instant"
            })
        })
    }

    return [
        state[index],
        setState,
        getState
    ]
}
