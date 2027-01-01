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


const getRouteParams = (routePath, pathName) => {
    const routeParts = routePath.split("/").filter(Boolean)
    const pathParts = pathName.split("/").filter(Boolean)
    const params = {}
    let pathIndex = 0

    for (const routePart of routeParts) {
        const isParameter = routePart.startsWith(":")
        const isOptional = isParameter && routePart.endsWith("?")

        if (isParameter) {
            const paramName = routePart.slice(1, isOptional ? -1 : undefined)
            const value = pathParts[pathIndex]

            if (value === undefined) {
                if (isOptional) continue
                return null
            }

            params[paramName] = decodeURIComponent(value)
            pathIndex += 1
            continue
        }

        if (routePart !== pathParts[pathIndex]) return null
        pathIndex += 1
    }

    return pathIndex === pathParts.length ? params : null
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
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
    rootElement.classList.remove("route-ready")
    rootElement.classList.add("route-loading")
    rootElement.innerHTML = `
        <div class="route-loader" role="status" aria-live="polite">
            <span class="route-loader-spinner" aria-hidden="true"></span>
            <span>در حال بارگذاری صفحه...</span>
        </div>
    `

    const matchedRoute = initialRoutData
        .map((item) => ({ item, params: getRouteParams(item.path, pathName) }))
        .find((match) => match.params !== null)
    if (!matchedRoute) {
        rootElement.innerHTML = ""
        rootElement.classList.remove("route-loading")
        return
    }

    const { item: rout, params } = matchedRoute
    const pageContent = await rout.element(params)
    if (currentRenderId === renderId) {
        rootElement.innerHTML = pageContent
        rootElement.classList.remove("route-loading")
        rootElement.classList.add("route-ready")
        rout.onRender?.(params)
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