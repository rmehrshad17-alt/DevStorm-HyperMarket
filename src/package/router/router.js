import { clearHandlers, initEvents } from "../events/index.js"
import { resetStateData, resetStateIndex } from "../state/index.js"

let initialRoutData = []

export const getPathName = () => {
    let pathName = window.location.pathname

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

    if (window.location.hash.startsWith("#/")) {
        let route = window.location.hash.slice(2)

        if (route.startsWith("en/")) {
            route = route.slice(3)
        }
        else if (route.startsWith("/")) {
            route = route.slice(1)
        }

        route = route ? `/${route.replace(/^\/?/, "")}` : "/"
        history.replaceState(null, "", route)
    }

    initEvents()
    rebuildWebPages()

    window.addEventListener("popstate", rebuildWebPages)
}


export const rebuildWebPages = () => {

    ///// reset state index
    resetStateIndex()

    ///// clearHandlers
    clearHandlers()

    const pathName = getPathName()

    const rootElement = document.getElementById("root")
    rootElement.innerHTML = ""

    initialRoutData.forEach((rout) => {
        if (rout.path == pathName) {
            rootElement.innerHTML = rout.element()
            // rootElement.innerHTML = renderComponent("", rout.element())
        }
    })
}


export const useNavigation = () => {

    const navigation = (routName) => {
        resetStateData()

        const route = routName.startsWith("/") ? routName : `/${routName}`
        history.pushState(null, "", route)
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