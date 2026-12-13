import { useState } from "../state/index.js"

export const AppSliderItem = ({children, cardWidth}) => {
    return (`
        <div class="app-slider-item" style="width: ${cardWidth};">${children}</div>
    `)
}

export const AppSlider = ({
    leftBtnClass,
    rightBtnClass,
    children,
    moveNumber,
    viewGap,
    sliderName,
    posChar,
    itemLength
}) => {
    const [position, setPosition] = useState(0)

    setTimeout(() => {
        const leftBtnElem = document.querySelector(`.${leftBtnClass}`)
        const rightBtnElem = document.querySelector(`.${rightBtnClass}`)

        rightBtnElem.addEventListener("click", () => {
            if (position < (100 * (itemLength - 1)) || position == 0) {
                setPosition(position + (moveNumber + viewGap))
            }
        })
    
        leftBtnElem.addEventListener("click", () => {
            if (position > 0) {
                setPosition(position - (moveNumber + viewGap))
            }
        })
    }, 100)

    return (`
        <div class="app-slider-container">
            <div
                class="app-slider-gallery"
                data-transition="${sliderName}"
                style="transform: translateX(${position}${posChar}); gap: ${viewGap}px;"
            >
                ${children}
            </div>
        </div>
    `)
}