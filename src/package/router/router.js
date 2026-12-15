import { clearHandlers, initEvents } from "../events/index.js"
import { resetStateData, resetStateIndex } from "../state/index.js"

let initialRoutData = []

export const getPathName = () => {
    let pathName = window.location.pathname

    if (window.location.hash.startsWith("#/")) {
        pathName = window.location.hash.slice(1).split("?")[0]
    }

    if (pathName === "/" || pathName.endsWith("/index.htm")) {
        return "/"
    }

    if (pathName.length > 1 && pathName.endsWith("/")) {
        pathName = pathName.slice(0, -1)
    }

    return pathName
}


export const createBrowserRouter = (routData) => {
    initialRoutData = routData

    initEvents()
    rebuildWebPages()

    window.addEventListener("popstate", rebuildWebPages)
}


let renderId = 0

export const rebuildWebPages = async () => {

    ///// reset state index
    resetStateIndex()

    ///// clearHandlers
    clearHandlers()

    const pathName = getPathName()

    const rootElement = document.getElementById("root")
    if (!rootElement) return

    const currentRenderId = ++renderId
    rootElement.innerHTML = ""

    const rout = initialRoutData.find((item) => item.path === pathName)
    if (!rout) return

    const pageContent = await rout.element()
    if (currentRenderId === renderId) {
        rootElement.innerHTML = pageContent
        rout.onRender?.()
    }
}


export const useNavigation = () => {

    const navigation = (routName) => {
        resetStateData()

        const route = routName.startsWith("/") ? routName : `/${routName}`
        history.pushState(null, "", `#${route}`)
        rebuildWebPages()
    }

    return navigation
}


export const updateLocale = () => {

}

// export const useSearchParams = () => {
//     const hash = window.location.hash;
//     const queryString = hash.split("?")[1] || "";
//     const newSearch = new URLSearchParams(queryString);

//     const set = (name, value) => {

//         const getParam = newSearch.get(name)
//         if (!getParam) {
//             // alert("!getParam")
//             newSearch.set(name, value)
//             history.replaceState(null, "", `${window.location.hash}?${newSearch.toString()}`)
//         }
//         else if (getParam != value) {
//             // alert("getParam != value")
//             newSearch.set(name, value)
//             history.replaceState(null, "", `${window.location.hash}?${newSearch.toString()}`)
//         }
//     }

//     const get = (name) => {
//         return newSearch.get(name)
//     }

//     const getAll = (name) => {
//         return newSearch.get(name)
//     }

//     return { set, get, getAll }
// }

export const useSearchParams = () => {
    const getCurrentParams = () => {
        return new URLSearchParams(window.location.search)
    }

    const set = (name, value) => {
        const params = getCurrentParams()

        if (params.get(name) !== value) {
            params.set(name, value)

            const search = params.toString()
            const newUrl = `${window.location.pathname}${search ? `?${search}` : ""}`
            history.replaceState(null, "", newUrl)
        }
    }

    const get = (name) => {
        return getCurrentParams().get(name)
    }

    const getAll = (name) => {
        return getCurrentParams().getAll(name)
    }

    return { set, get, getAll }
}