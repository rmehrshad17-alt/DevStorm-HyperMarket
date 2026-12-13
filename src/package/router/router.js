import { clearHandlers, initEvents } from "../events/index.js"
import { resetStateData, resetStateIndex } from "../state/index.js"

let initialRoutData = []

const setStartHash = () => {
    const hashState = window.location.hash

    if (hashState == "") {
        window.location.hash = "#/en/"
    }
}

setStartHash()

export const getPathName = () => {
    let pathName = window.location.hash

    pathName = pathName.slice(4, pathName.length)
    const isSearch = pathName.indexOf("?")

    // console.log("pathName ==>", pathName)

    if (isSearch != -1) {
        pathName = pathName.slice(0, isSearch)
    }

    // console.log("pathName ==>", pathName)

    // console.log("isSearch ==>", isSearch)

    return pathName
}


export const createBrowserRouter = (routData) => {
    initialRoutData = routData
    initEvents()
    rebuildWebPages()
    // console.log("initialRoutData ==>", initialRoutData)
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


export const useGetLocale = () => {
    let locale = window.location.hash

    // console.log("locale ==>", locale)

    locale = locale.slice(2, 4)

    // console.log("locale ==>", locale)
    return locale
}


export const useNavigation = () => {

    const locale = useGetLocale()

    const navigation = (routName) => {
        resetStateData()
        window.location.hash = `#/${locale}${routName}`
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
        const hash = window.location.hash;
        const [route, queryString = ""] = hash.split("?");

        // console.log(hash.split("?"))

        // console.log("queryString ==>", queryString)
        
        return {
            route,
            params: new URLSearchParams(queryString)
        };
    };

    const set = (name, value) => {
        const { route, params } = getCurrentParams();

        const getParam = params.get(name);

        if (!getParam) {
            params.set(name, value);
        }
        else if (getParam !== value) {
            params.set(name, value);
        }

        history.replaceState(
            null,
            "",
            `${window.location.pathname}${window.location.search}${route}?${params.toString()}`
        );
    };

    const get = (name) => {
        return getCurrentParams().params.get(name);
    };

    const getAll = (name) => {
        return getCurrentParams().params.getAll(name);
    };

    return { set, get, getAll };
};